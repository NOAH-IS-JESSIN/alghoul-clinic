import math
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.db import transaction
from .models import Profile, Gym, Transaction
from .serializers import ProfileSerializer, TransactionSerializer
from .authentication import MockAuthentication

# Haversine formula to calculate distance between two points in meters
def haversine(lat1, lon1, lat2, lon2):
    R = 6371e3 # Earth radius in meters
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)

    a = math.sin(delta_phi / 2) * math.sin(delta_phi / 2) + \
        math.cos(phi1) * math.cos(phi2) * \
        math.sin(delta_lambda / 2) * math.sin(delta_lambda / 2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return R * c

@api_view(['POST'])
@authentication_classes([MockAuthentication])
@permission_classes([IsAuthenticated])
def verify_device(request):
    """
    Input: device_id
    Logic: If no device bound -> bind it. If mismatch -> invalidate/error.
    """
    user = request.user
    device_id = request.data.get('device_id')

    if not device_id:
        return Response({'error': 'Missing device_id'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        profile = Profile.objects.get(user=user)
    except Profile.DoesNotExist:
         return Response({'error': 'Profile not found'}, status=status.HTTP_404_NOT_FOUND)

    if not profile.device_id:
        profile.device_id = device_id
        profile.save()
        return Response({'status': 'DEVICE_BOUND'}, status=status.HTTP_200_OK)

    if profile.device_id != device_id:
        return Response({'status': 'DEVICE_MISMATCH'}, status=status.HTTP_403_FORBIDDEN)

    return Response({'status': 'DEVICE_VERIFIED'}, status=status.HTTP_200_OK)

@api_view(['POST'])
@authentication_classes([MockAuthentication])
@permission_classes([IsAuthenticated])
def check_in(request):
    """
    Input: gym_id, latitude, longitude, device_id
    Atomic transaction:
    - Validate device
    - Compute distance (< 100m)
    - Check balance >= retail_price
    - Deduct JOD, Add XP
    - Insert transaction
    """
    user = request.user
    gym_id = request.data.get('gym_id')
    lat = float(request.data.get('latitude', 0))
    lon = float(request.data.get('longitude', 0))
    device_id = request.data.get('device_id')

    if not all([gym_id, lat, lon, device_id]):
         return Response({'status': 'INVALID_INPUT'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        profile = Profile.objects.select_related('user').get(user=user)
        gym = Gym.objects.get(id=gym_id)
    except (Profile.DoesNotExist, Gym.DoesNotExist):
        return Response({'status': 'NOT_FOUND'}, status=status.HTTP_404_NOT_FOUND)

    # Device check
    if profile.device_id != device_id:
        return Response({'status': 'DEVICE_MISMATCH'}, status=status.HTTP_403_FORBIDDEN)

    # Distance check
    distance = haversine(lat, lon, gym.latitude, gym.longitude)
    if distance > 100:
        return Response({'status': 'OUT_OF_RANGE', 'distance': distance}, status=status.HTTP_400_BAD_REQUEST)

    with transaction.atomic():
        # Refresh profile to ensure locking if needed, but here simple check
        if profile.wallet_balance < gym.retail_price:
            return Response({'status': 'INSUFFICIENT_BALANCE'}, status=status.HTTP_400_BAD_REQUEST)

        profile.wallet_balance -= gym.retail_price
        profile.xp += 10 # Configurable XP

        # Rank logic (simplified)
        if profile.xp > 1000:
            profile.rank = "Warlord"
        elif profile.xp > 100:
            profile.rank = "Soldier"

        profile.save()

        Transaction.objects.create(
            user=profile.user,
            gym=gym,
            amount=gym.retail_price,
            type='check-in'
        )

    return Response({'status': 'ACCESS_GRANTED'}, status=status.HTTP_200_OK)

@api_view(['POST'])
@authentication_classes([MockAuthentication])
@permission_classes([IsAuthenticated])
def top_up(request):
    """
    Mock top-up endpoint.
    """
    amount = request.data.get('amount')
    return Response({'status': 'PENDING_APPROVAL'}, status=status.HTTP_200_OK)

@api_view(['GET'])
@authentication_classes([MockAuthentication])
@permission_classes([IsAuthenticated])
def get_profile(request):
    try:
        profile = Profile.objects.get(user=request.user)
        serializer = ProfileSerializer(profile)
        return Response(serializer.data)
    except Profile.DoesNotExist:
        return Response({'error': 'Profile not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def list_gyms(request):
    gyms = Gym.objects.all()
    # Serialize manually or create serializer
    from .serializers import GymSerializer
    serializer = GymSerializer(gyms, many=True)
    return Response(serializer.data)
