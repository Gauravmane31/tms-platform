from django.db import models
from django.utils.text import slugify


# ─────────────────────────────────────────────────────────────────────────────
# Initiative  (Workshops, Research Wings, Events)
# ─────────────────────────────────────────────────────────────────────────────
class Initiative(models.Model):
    CATEGORY_CHOICES = [
        ('Workshop',      'Workshop'),
        ('Research Wing', 'Research Wing'),
        ('Event',         'Event'),
    ]

    title        = models.CharField(max_length=200)
    slug         = models.SlugField(max_length=220, unique=True, blank=True)
    description  = models.TextField()
    category     = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default='Workshop')
    date_held    = models.DateField(null=True, blank=True, help_text='Date the initiative was/will be held.')
    youtube_link = models.URLField(blank=True, null=True, help_text='YouTube live or archived stream URL.')
    is_active    = models.BooleanField(default=True, help_text='Uncheck to hide this from the public API.')
    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)

    class Meta:
        ordering        = ['-date_held', '-created_at']
        verbose_name    = 'Initiative'
        verbose_name_plural = 'Initiatives'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return f'[{self.category}] {self.title}'


# ─────────────────────────────────────────────────────────────────────────────
# InternshipRole  (Powers the /internships page card grid)
# ─────────────────────────────────────────────────────────────────────────────
class InternshipRole(models.Model):
    DEPARTMENT_CHOICES = [
        ('Technology',  'Technology (Web Dev / Full Stack)'),
        ('Legal',       'Legal Research'),
        ('Analytics',   'Business Research & Analytics'),
        ('Operations',  'Human Resources / Operations'),
        ('Life Sciences', 'Life Sciences / Bioinformatics'),
        ('Media',       'Media & Communications'),
        ('Other',       'Other'),
    ]

    title        = models.CharField(max_length=200)
    department   = models.CharField(max_length=30, choices=DEPARTMENT_CHOICES)
    description  = models.TextField()
    requirements = models.TextField(
        help_text='Comma-separated list of skill prerequisites. e.g. React.js, Django, REST APIs'
    )
    duration_months = models.PositiveSmallIntegerField(default=6)
    aicte_link   = models.URLField(
        blank=True, default='https://internship.aicte-india.org',
        help_text='Direct URL to the AICTE internship listing for this role.'
    )
    internshala_link = models.URLField(
        blank=True, default='https://internshala.com',
        help_text='Direct URL to the Internshala listing.'
    )
    is_open      = models.BooleanField(default=True, help_text='Marks the role as currently accepting applications.')
    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)

    class Meta:
        ordering        = ['department', 'title']
        verbose_name    = 'Internship Role'
        verbose_name_plural = 'Internship Roles'

    @property
    def requirements_list(self):
        """Return requirements as a clean Python list (used by the serializer)."""
        return [r.strip() for r in self.requirements.split(',') if r.strip()]

    def __str__(self):
        status = 'Open' if self.is_open else 'Closed'
        return f'[{self.department} · {status}] {self.title}'


# ─────────────────────────────────────────────────────────────────────────────
# OpenTask  (Open collaboration tasks visible in Mega Menu / Mission page)
# ─────────────────────────────────────────────────────────────────────────────
class OpenTask(models.Model):
    DIFFICULTY_CHOICES = [
        ('Beginner',     'Beginner'),
        ('Intermediate', 'Intermediate'),
        ('Advanced',     'Advanced'),
    ]
    STATUS_CHOICES = [
        ('Open',        'Open'),
        ('In Progress', 'In Progress'),
        ('Completed',   'Completed'),
    ]

    title             = models.CharField(max_length=200)
    domain            = models.CharField(
        max_length=100,
        help_text='e.g. React, Python, Data Entry, Legal Writing, Life Sciences'
    )
    difficulty_level  = models.CharField(max_length=15, choices=DIFFICULTY_CHOICES, default='Beginner')
    description       = models.TextField()
    github_issue_link = models.URLField(
        blank=True, null=True,
        help_text='GitHub issue or Google Doc link for this task (optional).'
    )
    status            = models.CharField(max_length=15, choices=STATUS_CHOICES, default='Open')
    created_at        = models.DateTimeField(auto_now_add=True)
    updated_at        = models.DateTimeField(auto_now=True)

    class Meta:
        ordering        = ['status', 'difficulty_level', '-created_at']
        verbose_name    = 'Open Task'
        verbose_name_plural = 'Open Tasks'

    def __str__(self):
        return f'[{self.status} · {self.difficulty_level}] {self.title}'


# ─────────────────────────────────────────────────────────────────────────────
# ContactSubmission  (From the Action Drawer contact form)
# ─────────────────────────────────────────────────────────────────────────────
class ContactSubmission(models.Model):
    name         = models.CharField(max_length=150)
    email        = models.EmailField()
    message      = models.TextField()
    submitted_at = models.DateTimeField(auto_now_add=True)
    is_resolved  = models.BooleanField(
        default=False,
        help_text='Mark as resolved after the team responds to this inquiry.'
    )

    class Meta:
        ordering        = ['-submitted_at']
        verbose_name    = 'Contact Submission'
        verbose_name_plural = 'Contact Submissions'

    def __str__(self):
        resolved = '✓' if self.is_resolved else '⏳'
        return f'{resolved} {self.name} <{self.email}> — {self.submitted_at.strftime("%d %b %Y")}'


# ─────────────────────────────────────────────────────────────────────────────
# NewsletterSubscriber  (From the Footer + Action Drawer newsletter field)
# ─────────────────────────────────────────────────────────────────────────────
class NewsletterSubscriber(models.Model):
    email         = models.EmailField(unique=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    is_active     = models.BooleanField(
        default=True,
        help_text='Uncheck to unsubscribe without deleting the record.'
    )

    class Meta:
        ordering        = ['-subscribed_at']
        verbose_name    = 'Newsletter Subscriber'
        verbose_name_plural = 'Newsletter Subscribers'

    def __str__(self):
        status = 'Active' if self.is_active else 'Unsubscribed'
        return f'{self.email} ({status})'


# ─────────────────────────────────────────────────────────────────────────────
# CAiSMD Workshop Hub Models
# ─────────────────────────────────────────────────────────────────────────────
class WorkshopEvent(models.Model):
    EVENT_TYPE_CHOICES = [
        ('Keynote',     'Keynote (30-60 min)'),
        ('Hands-on',    'Hands-on Session (90 min)'),
        ('Oral',        'Oral Presentation (15 min)'),
        ('Flash',       'Flash / Poster (5 min)'),
        ('Round Table', 'Round Table'),
    ]
    
    title       = models.CharField(max_length=200)
    speaker     = models.CharField(max_length=150, blank=True, help_text='Name of the presenter or instructor.')
    start_time  = models.DateTimeField()
    end_time    = models.DateTimeField()
    event_type  = models.CharField(max_length=20, choices=EVENT_TYPE_CHOICES, default='Oral')
    description = models.TextField(blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['start_time']
        verbose_name = 'Workshop Event'
        verbose_name_plural = 'Workshop Events'
        
    def __str__(self):
        return f'[{self.start_time.strftime("%d %b %H:%M")}] {self.title}'


class WorkshopRegistration(models.Model):
    GENDER_CHOICES = [
        ('Female', 'Female'),
        ('Male', 'Male'),
        ('Non-Binary', 'Non-Binary'),
        ('Prefer Not to Say', 'Prefer Not to Say'),
    ]
    ATTENDANCE_CHOICES = [
        ('Online', 'Online'),
        ('In-person', 'In-person'),
    ]
    
    first_name      = models.CharField(max_length=100)
    last_name       = models.CharField(max_length=100)
    email           = models.EmailField()
    position        = models.CharField(max_length=150, blank=True, null=True)
    affiliation     = models.CharField(max_length=200, blank=True, null=True)
    country         = models.CharField(max_length=100, blank=True, null=True)
    gender          = models.CharField(max_length=30, choices=GENDER_CHOICES, default='Prefer Not to Say')
    attendance      = models.CharField(max_length=20, choices=ATTENDANCE_CHOICES, default='Online')
    comments        = models.TextField(blank=True, null=True)
    abstract_upload = models.FileField(
        upload_to='abstracts/', 
        blank=True, null=True,
        help_text='Only required if applying for an Oral or Poster presentation.'
    )
    registered_at   = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-registered_at']
        verbose_name = 'Workshop Registration'
        verbose_name_plural = 'Workshop Registrations'
        
    def __str__(self):
        return f'{self.first_name} {self.last_name} ({self.email})'


# ─────────────────────────────────────────────────────────────────────────────
# Speakers
# ─────────────────────────────────────────────────────────────────────────────
class Speaker(models.Model):
    CATEGORY_CHOICES = [
        ('Keynote Lectures', 'Keynote Lectures'),
        ('Oral Presentation', 'Oral Presentation'),
        ('Young Investigator', 'Young Investigator'),
        ('Round Table Discussion', 'Round Table Discussion'),
        ('Hands-On Presenter', 'Hands-On Presenter'),
    ]
    
    name        = models.CharField(max_length=200)
    role        = models.CharField(max_length=150, blank=True)
    bio         = models.TextField(blank=True, default='Profile will be out soon')
    category    = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='Oral Presentation')
    image       = models.ImageField(upload_to='speakers/', blank=True, null=True)
    year        = models.IntegerField(default=2024)
    created_at  = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['category', 'name']
        verbose_name = 'Speaker'
        verbose_name_plural = 'Speakers'
        
    def __str__(self):
        return f'{self.name} - {self.category}'


# ─────────────────────────────────────────────────────────────────────────────
# FAQs
# ─────────────────────────────────────────────────────────────────────────────
class FAQ(models.Model):
    question = models.CharField(max_length=255)
    answer   = models.TextField()
    order    = models.IntegerField(default=0, help_text='Priority/Order of display')
    
    class Meta:
        ordering = ['order', 'question']
        verbose_name = 'FAQ'
        verbose_name_plural = 'FAQs'
        
    def __str__(self):
        return self.question
