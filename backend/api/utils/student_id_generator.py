from django.utils import timezone
from ..models import NumberingControl

def generate_student_id():
    """
    Generate student ID in format: STYYYYMMNNNNNN
    Example: ST202603000001
    """
    current_date = timezone.now()
    year = current_date.year
    month = current_date.month
    
    numbering_control, created = NumberingControl.objects.get_or_create(
        year=year,
        month=month,
        defaults={'last_number': 0}
    )
    
    numbering_control.last_number += 1
    numbering_control.save()
    
    student_id = f"ST{year}{month:02d}{numbering_control.last_number:06d}"
    
    return student_id