from django.urls import path
from . import views

urlpatterns = [
    path('auth/register-student/', views.register_student, name='register-student'),
    path('auth/login/', views.login, name='login'),
    path('auth/change-password/', views.change_password, name='change-password'),
    path('profile/', views.get_profile, name='get-profile'),
    path('profile/update/', views.update_profile, name='update-profile'),
    path('dashboard/stats/', views.get_dashboard_stats, name='dashboard-stats'),
    path('users/', views.get_all_users, name='get-all-users'),
]