from django.urls import path
from .views import verify_device, check_in, top_up, get_profile, list_gyms

urlpatterns = [
    path('auth/verify-device', verify_device),
    path('check-in', check_in),
    path('wallet/top-up', top_up),
    path('profile', get_profile),
    path('gyms', list_gyms),
]
