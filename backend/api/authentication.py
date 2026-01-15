
from rest_framework import authentication
from rest_framework import exceptions
from django.contrib.auth.models import User

class MockAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        # In production, this would validate a Supabase JWT or Django Token.
        # For this MVP, we will accept a header "X-Mock-User-ID" to simulate an authenticated user.
        # This allows us to remove "user_id" from the body and rely on request.user.

        user_id = request.headers.get('X-Mock-User-ID')
        if not user_id:
            return None # No authentication provided

        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            raise exceptions.AuthenticationFailed('No such user')

        return (user, None)
