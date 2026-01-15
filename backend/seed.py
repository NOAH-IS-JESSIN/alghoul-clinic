import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'iron_atlas.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Profile, Gym

# Create User
if not User.objects.filter(username='operative_1').exists():
    user = User.objects.create_user('operative_1', 'op@ironatlas.com', 'password')
    Profile.objects.create(
        user=user,
        wallet_balance=100.00,
        xp=50,
        rank='Recruit',
        device_id='device_123'
    )
    print("Created user: operative_1")

# Create Gym
if not Gym.objects.filter(name='Iron HQ').exists():
    Gym.objects.create(
        name='Iron HQ',
        latitude=31.9539,
        longitude=35.9106, # Amman
        tier='III',
        wholesale_price=5.00,
        retail_price=10.00
    )
    print("Created gym: Iron HQ")
