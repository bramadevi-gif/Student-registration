from rest_framework import serializers
from .models import Users
import re

class StudentRegistrationSerializer(serializers.Serializer):
    student_name = serializers.CharField(max_length=255)
    email_id = serializers.EmailField(max_length=255)
    mobile_number = serializers.CharField(max_length=15)
    password = serializers.CharField(min_length=8, write_only=True)
    confirm_password = serializers.CharField(write_only=True)
    
    def validate_email_id(self, value):
        if Users.objects.filter(email_id=value).exists():
            raise serializers.ValidationError("Email already exists")
        return value
    
    def validate_mobile_number(self, value):
        if not re.match(r'^\d{10,15}$', value):
            raise serializers.ValidationError("Mobile number must be 10-15 digits")
        return value
    
    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords do not match")
        return data

class LoginSerializer(serializers.Serializer):
    username= serializers.CharField()
    password = serializers.CharField()

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField()
    new_password = serializers.CharField(min_length=8)
    confirm_password = serializers.CharField()
    
    def validate(self, data):
        if data['new_password'] != data['confirm_password']:
            raise serializers.ValidationError("New passwords do not match")
        return data

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Users
        fields = ['user_id', 'user_name', 'email_id', 'mobile_number', 
                  'user_designation', 'user_type', 'user_status']