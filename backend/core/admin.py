from django.contrib import admin
from .models import (
    Initiative, InternshipRole, OpenTask, ContactSubmission, NewsletterSubscriber,
    WorkshopEvent, WorkshopRegistration, FAQ, Speaker
)


# ─────────────────────────────────────────────────────────────────────────────
# Initiative
# ─────────────────────────────────────────────────────────────────────────────
@admin.register(Initiative)
class InitiativeAdmin(admin.ModelAdmin):
    list_display   = ('title', 'category', 'date_held', 'is_active', 'updated_at')
    list_filter    = ('category', 'is_active')
    search_fields  = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    list_editable  = ('is_active',)
    ordering       = ('-date_held',)
    fieldsets = (
        ('Content', {
            'fields': ('title', 'slug', 'category', 'description', 'date_held')
        }),
        ('Media & Visibility', {
            'fields': ('youtube_link', 'is_active')
        }),
    )
    readonly_fields = ('created_at', 'updated_at')


# ─────────────────────────────────────────────────────────────────────────────
# InternshipRole
# ─────────────────────────────────────────────────────────────────────────────
@admin.register(InternshipRole)
class InternshipRoleAdmin(admin.ModelAdmin):
    list_display   = ('title', 'department', 'duration_months', 'is_open', 'updated_at')
    list_filter    = ('department', 'is_open')
    search_fields  = ('title', 'description', 'requirements')
    list_editable  = ('is_open',)
    ordering       = ('department', 'title')
    fieldsets = (
        ('Role Details', {
            'fields': ('title', 'department', 'description', 'requirements', 'duration_months')
        }),
        ('Application Links', {
            'fields': ('aicte_link', 'internshala_link', 'is_open')
        }),
    )
    readonly_fields = ('created_at', 'updated_at')


# ─────────────────────────────────────────────────────────────────────────────
# OpenTask
# ─────────────────────────────────────────────────────────────────────────────
@admin.register(OpenTask)
class OpenTaskAdmin(admin.ModelAdmin):
    list_display   = ('title', 'domain', 'difficulty_level', 'status', 'updated_at')
    list_filter    = ('status', 'difficulty_level', 'domain')
    search_fields  = ('title', 'description', 'domain')
    list_editable  = ('status',)
    ordering       = ('status', 'difficulty_level')
    fieldsets = (
        ('Task Info', {
            'fields': ('title', 'domain', 'difficulty_level', 'description')
        }),
        ('Tracking', {
            'fields': ('github_issue_link', 'status')
        }),
    )
    readonly_fields = ('created_at', 'updated_at')


# ─────────────────────────────────────────────────────────────────────────────
# ContactSubmission
# ─────────────────────────────────────────────────────────────────────────────
@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display   = ('name', 'email', 'submitted_at', 'is_resolved')
    list_filter    = ('is_resolved',)
    search_fields  = ('name', 'email', 'message')
    list_editable  = ('is_resolved',)
    ordering       = ('-submitted_at',)
    readonly_fields = ('name', 'email', 'message', 'submitted_at')

    def has_add_permission(self, request):
        # Submissions come only from the API — prevent manual admin adds
        return False


# ─────────────────────────────────────────────────────────────────────────────
# NewsletterSubscriber
# ─────────────────────────────────────────────────────────────────────────────
@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display   = ('email', 'subscribed_at', 'is_active')
    list_filter    = ('is_active',)
    search_fields  = ('email',)
    list_editable  = ('is_active',)
    ordering       = ('-subscribed_at',)
    readonly_fields = ('subscribed_at',)

    def has_add_permission(self, request):
        # Subscriptions come only from the API
        return False


# ─────────────────────────────────────────────────────────────────────────────
# CAiSMD Workshop Hub
# ─────────────────────────────────────────────────────────────────────────────
@admin.register(WorkshopEvent)
class WorkshopEventAdmin(admin.ModelAdmin):
    list_display  = ('title', 'event_type', 'start_time', 'end_time', 'speaker')
    list_filter   = ('event_type',)
    search_fields = ('title', 'speaker')
    ordering      = ('start_time',)


@admin.register(WorkshopRegistration)
class WorkshopRegistrationAdmin(admin.ModelAdmin):
    list_display  = ('first_name', 'last_name', 'email', 'attendance', 'country', 'registered_at')
    list_filter   = ('attendance', 'gender', 'country')
    search_fields = ('first_name', 'last_name', 'email')
    ordering      = ('-registered_at',)
    readonly_fields = ('registered_at',)


# ─────────────────────────────────────────────────────────────────────────────
# FAQ & Speakers
# ─────────────────────────────────────────────────────────────────────────────
@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ('question', 'order')
    list_editable = ('order',)
    ordering = ('order',)


@admin.register(Speaker)
class SpeakerAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'year')
    list_filter = ('category', 'year')
    search_fields = ('name', 'role')
