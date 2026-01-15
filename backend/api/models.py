from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    wallet_balance = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    xp = models.IntegerField(default=0)
    rank = models.CharField(max_length=50, default="Recruit")
    device_id = models.CharField(max_length=255, null=True, blank=True)

    def __str__(self):
        return self.user.username

class Gym(models.Model):
    TIER_CHOICES = [
        ('I', 'Tier I'),
        ('II', 'Tier II'),
        ('III', 'Tier III'),
    ]
    name = models.CharField(max_length=255)
    latitude = models.FloatField()
    longitude = models.FloatField()
    tier = models.CharField(max_length=3, choices=TIER_CHOICES)
    wholesale_price = models.DecimalField(max_digits=10, decimal_places=2)
    retail_price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return self.name

class Transaction(models.Model):
    TYPE_CHOICES = [
        ('check-in', 'Check-in'),
        ('top-up', 'Top-up'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    gym = models.ForeignKey(Gym, null=True, blank=True, on_delete=models.SET_NULL)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    timestamp = models.DateTimeField(auto_now_add=True)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)

    def __str__(self):
        return f"{self.user.username} - {self.type} - {self.amount}"

class PromoCode(models.Model):
    code = models.CharField(max_length=50, unique=True)
    reward_type = models.CharField(max_length=50) # e.g., 'balance'
    value = models.DecimalField(max_digits=10, decimal_places=2)
    usage_limit = models.IntegerField(default=1)

    def __str__(self):
        return self.code
