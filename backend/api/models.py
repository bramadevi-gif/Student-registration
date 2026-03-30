from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.utils import timezone

class NumberingControl(models.Model):
    year = models.IntegerField()
    month = models.IntegerField()
    last_number = models.IntegerField(default=0)

    class Meta:
        unique_together = ('year', 'month')
        db_table = 'numbering_control'

    def __str__(self):
        return f"{self.year}-{self.month}: {self.last_number}"


class UserManager(BaseUserManager):
    def create_user(self, user_id, email_id, password=None, **extra_fields):
        if not email_id:
            raise ValueError("Users must have an email address")
        email_id = self.normalize_email(email_id)
        user = self.model(user_id=user_id, email_id=email_id, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, user_id, email_id, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(user_id, email_id, password, **extra_fields)


class Users(AbstractBaseUser, PermissionsMixin):
    USER_STATUS_CHOICES = [
        ('ACTIVE', 'Active'),
        ('INACTIVE', 'Inactive'),
        ('LOCKED', 'Locked'),
    ]

    institution_id = models.CharField(max_length=50)
    user_id = models.CharField(max_length=50, primary_key=True)
    user_name = models.CharField(max_length=255)
    user_designation = models.CharField(max_length=100, null=True, blank=True)
    branch_id = models.CharField(max_length=50, null=True, blank=True)
    branch_name = models.CharField(max_length=255, null=True, blank=True)
    department_id = models.CharField(max_length=50, null=True, blank=True)
    department_name = models.CharField(max_length=255, null=True, blank=True)
    user_type = models.BooleanField(default=False)
    mobile_number = models.CharField(max_length=15, null=True, blank=True)
    email_id = models.EmailField(max_length=255, unique=True)
    password_reset_flag = models.BooleanField(default=True)
    password_cr_date = models.DateTimeField(default=timezone.now)
    password_expiry_date = models.DateTimeField(null=True, blank=True)
    cr_by = models.CharField(max_length=50)
    cr_date_time = models.DateTimeField(default=timezone.now)
    mod_by = models.CharField(max_length=50, null=True, blank=True)
    mod_date_time = models.DateTimeField(null=True, blank=True)
    user_status = models.CharField(max_length=20, default='ACTIVE', choices=USER_STATUS_CHOICES)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    objects = UserManager()

    # Required by Django
    USERNAME_FIELD = 'user_id'
    REQUIRED_FIELDS = ['email_id', 'user_name']

    class Meta:
        db_table = 'users'
        unique_together = ('institution_id', 'user_id')

    def __str__(self):
        return f"{self.user_name} ({self.user_id})"

