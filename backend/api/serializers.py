from rest_framework import serializers
from core.models import (
    Initiative, InternshipRole, OpenTask, ContactSubmission, NewsletterSubscriber,
    WorkshopEvent, WorkshopRegistration, Speaker, FAQ
)


# ─────────────────────────────────────────────────────────────────────────────
# Initiative
# ─────────────────────────────────────────────────────────────────────────────
class InitiativeSerializer(serializers.ModelSerializer):
    """
    Full serializer for the Initiative model.
    Exposes all fields the React Initiatives page needs to render cards.
    """
    category_display = serializers.CharField(source='get_category_display', read_only=True)

    class Meta:
        model  = Initiative
        fields = [
            'id',
            'title',
            'slug',
            'description',
            'category',
            'category_display',
            'date_held',
            'youtube_link',
            'is_active',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'slug', 'created_at', 'updated_at']


# ─────────────────────────────────────────────────────────────────────────────
# InternshipRole
# ─────────────────────────────────────────────────────────────────────────────
class InternshipRoleSerializer(serializers.ModelSerializer):
    """
    Serializes InternshipRole — `requirements` is exposed as both raw CSV
    string AND a parsed list for easy frontend mapping.
    """
    department_display  = serializers.CharField(source='get_department_display', read_only=True)
    requirements_list   = serializers.ListField(
        child=serializers.CharField(),
        read_only=True,
        help_text='Parsed list from the requirements CSV field.'
    )

    class Meta:
        model  = InternshipRole
        fields = [
            'id',
            'title',
            'department',
            'department_display',
            'description',
            'requirements',
            'requirements_list',
            'duration_months',
            'aicte_link',
            'internshala_link',
            'is_open',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


# ─────────────────────────────────────────────────────────────────────────────
# OpenTask
# ─────────────────────────────────────────────────────────────────────────────
class OpenTaskSerializer(serializers.ModelSerializer):
    """Serializer for open collaboration tasks. Used by the Mega Menu / Mission page."""
    difficulty_display = serializers.CharField(source='get_difficulty_level_display', read_only=True)
    status_display     = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model  = OpenTask
        fields = [
            'id',
            'title',
            'domain',
            'difficulty_level',
            'difficulty_display',
            'description',
            'github_issue_link',
            'status',
            'status_display',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


# ─────────────────────────────────────────────────────────────────────────────
# ContactSubmission  (write-only — POST from the React Action Drawer)
# ─────────────────────────────────────────────────────────────────────────────
class ContactSubmissionSerializer(serializers.ModelSerializer):
    """
    Used only for POST requests. Never exposes existing submissions to public.
    Validates name, email, and message — all required.
    """
    name    = serializers.CharField(max_length=150, trim_whitespace=True)
    email   = serializers.EmailField()
    message = serializers.CharField(min_length=10, trim_whitespace=True)

    class Meta:
        model  = ContactSubmission
        fields = ['id', 'name', 'email', 'message', 'submitted_at']
        read_only_fields = ['id', 'submitted_at']


# ─────────────────────────────────────────────────────────────────────────────
# NewsletterSubscriber  (write-only — POST from Footer + Action Drawer)
# ─────────────────────────────────────────────────────────────────────────────
class NewsletterSubscriberSerializer(serializers.ModelSerializer):
    """
    Handles newsletter signup.
    Returns a friendly error if an email is already subscribed.
    """
    email = serializers.EmailField()

    class Meta:
        model  = NewsletterSubscriber
        fields = ['id', 'email', 'subscribed_at']
        read_only_fields = ['id', 'subscribed_at']

    def validate_email(self, value):
        """Re-activate if already subscribed but inactive; raise if already active."""
        try:
            sub = NewsletterSubscriber.objects.get(email=value)
            if sub.is_active:
                raise serializers.ValidationError('This email is already subscribed to our newsletter.')
            # Re-activate silently
            sub.is_active = True
            sub.save(update_fields=['is_active'])
            self._reactivated_instance = sub
        except NewsletterSubscriber.DoesNotExist:
            self._reactivated_instance = None
        return value

    def create(self, validated_data):
        # If the subscriber was reactivated, return existing instance
        if getattr(self, '_reactivated_instance', None):
            return self._reactivated_instance
        return super().create(validated_data)


# ─────────────────────────────────────────────────────────────────────────────
# CAiSMD Workshop Hub
# ─────────────────────────────────────────────────────────────────────────────
class WorkshopEventSerializer(serializers.ModelSerializer):
    """Serializer for CAiSMD Workshop Events (Schedule)."""
    event_type_display = serializers.CharField(source='get_event_type_display', read_only=True)
    
    class Meta:
        model  = WorkshopEvent
        fields = [
            'id', 'title', 'speaker', 'start_time', 'end_time', 
            'event_type', 'event_type_display', 'description', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class WorkshopRegistrationSerializer(serializers.ModelSerializer):
    """
    Handles POST requests for Workshop Registrations.
    Supports file uploads for abstracts via multipart/form-data.
    """
    class Meta:
        model  = WorkshopRegistration
        fields = [
            'id', 'first_name', 'last_name', 'email', 'position', 'affiliation', 
            'country', 'gender', 'attendance', 'comments', 'abstract_upload', 'registered_at'
        ]
        read_only_fields = ['id', 'registered_at']


# ─────────────────────────────────────────────────────────────────────────────
# FAQ & Speakers
# ─────────────────────────────────────────────────────────────────────────────
class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = ['id', 'question', 'answer', 'order']


class SpeakerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Speaker
        fields = ['id', 'name', 'role', 'bio', 'category', 'image', 'year']
