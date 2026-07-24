from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404

from core.models import (
    Initiative, InternshipRole, OpenTask, ContactSubmission, NewsletterSubscriber,
    WorkshopEvent, WorkshopRegistration, FAQ, Speaker
)
from .serializers import (
    InitiativeSerializer,
    InternshipRoleSerializer,
    OpenTaskSerializer,
    ContactSubmissionSerializer,
    NewsletterSubscriberSerializer,
    WorkshopEventSerializer,
    WorkshopRegistrationSerializer,
    FAQSerializer,
    SpeakerSerializer
)


# ─────────────────────────────────────────────────────────────────────────────
# GET /api/initiatives/
# ─────────────────────────────────────────────────────────────────────────────
class InitiativeListView(generics.ListAPIView):
    """
    Returns a paginated list of all active initiatives (workshops, wings, events).
    Optional query param: ?category=Workshop | Research Wing | Event
    """
    serializer_class = InitiativeSerializer

    def get_queryset(self):
        qs = Initiative.objects.filter(is_active=True)
        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(category=category)
        return qs


# ─────────────────────────────────────────────────────────────────────────────
# GET /api/initiatives/<slug>/
# ─────────────────────────────────────────────────────────────────────────────
class InitiativeDetailView(generics.RetrieveAPIView):
    """Returns a single initiative by its slug."""
    serializer_class = InitiativeSerializer
    lookup_field     = 'slug'

    def get_queryset(self):
        return Initiative.objects.filter(is_active=True)


# ─────────────────────────────────────────────────────────────────────────────
# GET /api/internships/
# ─────────────────────────────────────────────────────────────────────────────
class InternshipRoleListView(generics.ListAPIView):
    """
    Returns a list of all currently open internship roles.
    Optional query param: ?department=Technology | Legal | Analytics | ...
    """
    serializer_class = InternshipRoleSerializer

    def get_queryset(self):
        qs = InternshipRole.objects.filter(is_open=True)
        department = self.request.query_params.get('department')
        if department:
            qs = qs.filter(department=department)
        return qs


# ─────────────────────────────────────────────────────────────────────────────
# GET /api/open-tasks/
# ─────────────────────────────────────────────────────────────────────────────
class OpenTaskListView(generics.ListAPIView):
    """
    Returns all open collaboration tasks.
    Optional query params: ?status=Open | In Progress  and  ?domain=React
    """
    serializer_class = OpenTaskSerializer

    def get_queryset(self):
        qs = OpenTask.objects.exclude(status='Completed')
        task_status = self.request.query_params.get('status')
        domain      = self.request.query_params.get('domain')
        difficulty  = self.request.query_params.get('difficulty')
        if task_status:
            qs = qs.filter(status=task_status)
        if domain:
            qs = qs.filter(domain__icontains=domain)
        if difficulty:
            qs = qs.filter(difficulty_level=difficulty)
        return qs


# ─────────────────────────────────────────────────────────────────────────────
# POST /api/contact/
# ─────────────────────────────────────────────────────────────────────────────
class ContactSubmissionView(APIView):
    """
    Accepts POST requests from the React Action Drawer contact form.
    Returns 201 Created with the submission details on success,
    or 400 Bad Request with field-level validation errors.
    """

    def post(self, request, *args, **kwargs):
        serializer = ContactSubmissionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    'success': True,
                    'message': 'Thank you for reaching out! We will respond within 48 hours.',
                    'data':    serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {
                'success': False,
                'errors':  serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


# ─────────────────────────────────────────────────────────────────────────────
# POST /api/newsletter/
# ─────────────────────────────────────────────────────────────────────────────
class NewsletterSubscribeView(APIView):
    """
    Accepts POST requests with an email address.
    Handles duplicate detection and silent re-activation of lapsed subscribers.
    """

    def post(self, request, *args, **kwargs):
        serializer = NewsletterSubscriberSerializer(data=request.data)
        if serializer.is_valid():
            instance = serializer.save()
            return Response(
                {
                    'success': True,
                    'message': "You're subscribed! Expect updates on new workshops and cohorts.",
                    'email':   instance.email,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {
                'success': False,
                'errors':  serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


# ─────────────────────────────────────────────────────────────────────────────
# CAiSMD Workshop Hub
# ─────────────────────────────────────────────────────────────────────────────
class ScheduleListView(generics.ListAPIView):
    """
    Returns all workshop events ordered chronologically.
    Frontend can group these by day.
    """
    queryset         = WorkshopEvent.objects.all()
    serializer_class = WorkshopEventSerializer


class RegisterCAiSMDView(APIView):
    """
    Accepts POST requests with registration data including optional abstract upload.
    Django REST Framework handles multipart/form-data out of the box.
    """
    def post(self, request, *args, **kwargs):
        serializer = WorkshopRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            instance = serializer.save()
            return Response(
                {
                    'success': True,
                    'message': 'Registration successful! See you at CAiSMD 2024.',
                    'id': instance.id,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {
                'success': False,
                'errors':  serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


# ─────────────────────────────────────────────────────────────────────────────
# General Content Views
# ─────────────────────────────────────────────────────────────────────────────
class FAQListView(generics.ListAPIView):
    queryset = FAQ.objects.all()
    serializer_class = FAQSerializer


class SpeakerListView(generics.ListAPIView):
    """
    Returns a list of speakers.
    Optional query params: ?year=2024
    """
    serializer_class = SpeakerSerializer

    def get_queryset(self):
        qs = Speaker.objects.all()
        year = self.request.query_params.get('year')
        if year:
            qs = qs.filter(year=year)
        return qs
