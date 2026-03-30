from django.db.models import Q

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.utils import timezone
from .models import Users
from .serializers import (
    StudentRegistrationSerializer, LoginSerializer, 
    ChangePasswordSerializer, UserProfileSerializer
)
from .utils.student_id_generator import generate_student_id

@api_view(['POST'])
@permission_classes([AllowAny])
def register_student(request):
    """
    Register a new student
    """
    serializer = StudentRegistrationSerializer(data=request.data)
    
    if serializer.is_valid():
        student_id = generate_student_id()
        
        user = Users(
            institution_id="SAMCOMM001",  # This should come from config/settings
            user_id=student_id,
            user_name=serializer.validated_data['student_name'],
            user_designation="STUDENT",
            user_type=True,  # True for STUDENT, False for SUPERADMIN
            mobile_number=serializer.validated_data['mobile_number'],
            email_id=serializer.validated_data['email_id'],
            cr_by="SYSTEM",
            user_status="ACTIVE",
            password_reset_flag=True
        )
        
        user.set_password(serializer.validated_data['password'])
        user.save()
        
        return Response({
            'message': 'Student registered successfully',
            'student_id': student_id
        }, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    """
    Login user and return JWT token
    """
    serializer = LoginSerializer(data=request.data)
    
    if serializer.is_valid():
        username = serializer.validated_data['username']
        password = serializer.validated_data['password']
        
        try:
            # Try to find user by user_id or email
            user = Users.objects.get(
                Q(user_id=username) | Q(email_id=username),
                user_status='ACTIVE'
            )
        except Users.DoesNotExist:
            return Response({
                'error': 'Invalid credentials or account inactive'
            }, status=status.HTTP_401_UNAUTHORIZED)
        
        if user.check_password(password):
            refresh = RefreshToken.for_user(user)
            
            return Response({
                'access': str(refresh.access_token),
                'refresh': str(refresh),
                'user': {
                    'user_id': user.user_id,
                    'name': user.user_name,
                    'email': user.email_id,
                    'role': 'STUDENT' if user.user_type else 'SUPERADMIN',
                    'password_reset_required': user.password_reset_flag
                }
            })
        
        return Response({
            'error': 'Invalid credentials'
        }, status=status.HTTP_401_UNAUTHORIZED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    """
    Change user password
    """
    user = request.user
    serializer = ChangePasswordSerializer(data=request.data)
    
    if serializer.is_valid():
        if not user.check_password(serializer.validated_data['old_password']):
            return Response({
                'error': 'Old password is incorrect'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        user.set_password(serializer.validated_data['new_password'])
        user.password_reset_flag = False
        user.save()
        
        return Response({
            'message': 'Password changed successfully'
        })
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_profile(request):
    """
    Get user profile
    """
    serializer = UserProfileSerializer(request.user)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_profile(request):
    """
    Update user profile
    """
    user = request.user
    data = request.data
    
    # Update allowed fields
    if 'user_name' in data:
        user.user_name = data['user_name']
    if 'mobile_number' in data:
        user.mobile_number = data['mobile_number']
    
    user.mod_by = user.user_id
    user.mod_date_time = timezone.now()
    user.save()
    
    serializer = UserProfileSerializer(user)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_dashboard_stats(request):
    """
    Get dashboard statistics based on user role
    """
    user = request.user
    
    if user.user_type:  # STUDENT
        return Response({
            'total_enrollments': 0,  # Implement based on your enrollment model
            'active_courses': 0,
            'completed_courses': 0
        })
    else:  # SUPERADMIN
        return Response({
            'total_students': Users.objects.filter(user_type=True).count(),
            'total_admins': Users.objects.filter(user_type=False).count(),
            'active_users': Users.objects.filter(user_status='ACTIVE').count()
        })
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_users(request):
    """
    Get all users (only for admin)
    """
    users = Users.objects.all()
    serializer = UserProfileSerializer(users, many=True)
    return Response(serializer.data)
