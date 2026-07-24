from django.urls import path
from . import views

app_name = 'api'

urlpatterns = [
    # ── Initiatives ────────────────────────────────────────────────────────────
    # GET  /api/initiatives/          →  list all active initiatives
    # GET  /api/initiatives/<slug>/   →  single initiative detail
    path('initiatives/',         views.InitiativeListView.as_view(),   name='initiative-list'),
    path('initiatives/<slug:slug>/', views.InitiativeDetailView.as_view(), name='initiative-detail'),

    # ── Internships ────────────────────────────────────────────────────────────
    # GET  /api/internships/          →  list all open roles
    path('internships/',         views.InternshipRoleListView.as_view(), name='internship-list'),

    # ── Open Tasks ─────────────────────────────────────────────────────────────
    # GET  /api/open-tasks/           →  list open collaboration tasks
    path('open-tasks/',          views.OpenTaskListView.as_view(),     name='open-task-list'),

    # ── Submissions (POST only) ────────────────────────────────────────────────
    # POST /api/contact/              →  contact form submission
    path('contact/',             views.ContactSubmissionView.as_view(), name='contact'),

    # POST /api/newsletter/           →  newsletter signup
    path('newsletter/',          views.NewsletterSubscribeView.as_view(), name='newsletter'),

    # ── CAiSMD Workshop ────────────────────────────────────────────────────────
    # GET  /api/caismd/schedule/      →  list all schedule events
    path('caismd/schedule/',     views.ScheduleListView.as_view(), name='caismd-schedule'),
    
    # POST /api/caismd/register/      →  workshop registration logic
    path('caismd/register/',     views.RegisterCAiSMDView.as_view(), name='caismd-register'),

    # GET /api/speakers/
    path('speakers/',            views.SpeakerListView.as_view(), name='speaker-list'),

    # GET /api/faqs/
    path('faqs/',                views.FAQListView.as_view(), name='faq-list'),
]
