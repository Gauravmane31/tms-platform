from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse


def api_root(request):
    """Health-check / discovery endpoint for the BharatYuva API."""
    return JsonResponse({
        'status':  'online',
        'version': 'v1',
        'org':     'TMS Foundation — BharatYuva',
        'endpoints': {
            'initiatives':  '/api/initiatives/',
            'internships':  '/api/internships/',
            'open_tasks':   '/api/open-tasks/',
            'contact':      '/api/contact/',
            'newsletter':   '/api/newsletter/',
        },
    })


urlpatterns = [
    # Django admin — the foundation team's CMS
    path('admin/',   admin.site.urls),

    # API v1
    path('api/',     include('api.urls')),

    # Health check / root discovery
    path('',         api_root, name='api-root'),
]

# ─── Admin site branding ───────────────────────────────────────────────────────
admin.site.site_header  = 'BharatYuva Foundation — Admin'
admin.site.site_title   = 'TMS Foundation Admin'
admin.site.index_title  = 'Content Management Dashboard'
