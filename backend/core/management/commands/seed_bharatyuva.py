"""
Django Custom Management Command — BharatYuva Database Seeder
=============================================================
Run with:   python manage.py seed_bharatyuva
Run fresh:  python manage.py seed_bharatyuva --reset

This command populates the database with production-ready seed data so the
APIs immediately return content. Uses get_or_create throughout, so it is
fully idempotent — safe to run multiple times without duplicating data.
"""
import datetime
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from core.models import Initiative, InternshipRole, OpenTask, NewsletterSubscriber

User = get_user_model()


class Command(BaseCommand):
    help = 'Seed the BharatYuva database with real foundation data.'

    def add_arguments(self, parser):
        parser.add_argument(
            '--reset',
            action='store_true',
            help='Delete all existing core data before seeding (WARNING: destructive).',
        )

    def handle(self, *args, **options):
        self.stdout.write('\n' + '═' * 60)
        self.stdout.write(self.style.MIGRATE_HEADING(
            '  BharatYuva — Database Seed Script'
        ))
        self.stdout.write('═' * 60 + '\n')

        if options['reset']:
            self.stdout.write(self.style.WARNING('  ⚠  --reset flag detected. Clearing existing data...'))
            Initiative.objects.all().delete()
            InternshipRole.objects.all().delete()
            OpenTask.objects.all().delete()
            self.stdout.write(self.style.WARNING('  ✓  Existing data cleared.\n'))

        # ─── 1. SUPERUSER ────────────────────────────────────────────────────
        self.stdout.write(self.style.MIGRATE_HEADING('  [1/4] Superuser'))
        user, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email':      'admin@bharatyuva.org',
                'is_staff':   True,
                'is_superuser': True,
            }
        )
        if created:
            user.set_password('ChangeThisImmediately123!')
            user.save()
            self.stdout.write(self.style.SUCCESS(
                '  ✓  Superuser created  →  admin / ChangeThisImmediately123!'
            ))
            self.stdout.write(self.style.WARNING(
                '  ⚠  CHANGE THE PASSWORD immediately after first login!\n'
            ))
        else:
            self.stdout.write('  →  Superuser "admin" already exists. Skipping.\n')

        # ─── 2. INITIATIVES ──────────────────────────────────────────────────
        self.stdout.write(self.style.MIGRATE_HEADING('  [2/4] Initiatives'))

        initiatives_data = [
            {
                'title':       'CAiSMD 2024 Workshop',
                'category':    'Workshop',
                'description': (
                    'The Computational Applications in Secondary Metabolite Discovery (CAiSMD) '
                    'workshop is a flagship 8-week free program for M.Sc., Ph.D., and postdoctoral '
                    'researchers. Participants gain hands-on experience with PubChem, ChEMBL, '
                    'molecular docking (AutoDock Vina), ADMET prediction, and machine learning '
                    'for natural compound bioactivity. All materials and recordings are freely '
                    'available as open national educational resources.'
                ),
                'date_held':    datetime.date(2024, 11, 15),
                'youtube_link': 'https://www.youtube.com/@tmsfoundation',
                'is_active':    True,
            },
            {
                'title':       'Life Sciences Wing',
                'category':    'Research Wing',
                'description': (
                    'TMS Foundation\'s dedicated hub for advanced scientific research encompassing '
                    'biological sciences, computational chemistry, and medical data sciences. We '
                    'unite M.Sc., Ph.D., and postdoctoral researchers with cutting-edge tools to '
                    'produce open research outputs for Bharat\'s biotech sector. Research '
                    'collaborates with CSIR and DBT-affiliated institutions.'
                ),
                'date_held':    datetime.date(2024, 1, 1),
                'youtube_link': '',
                'is_active':    True,
            },
            {
                'title':       'Open Bharat Open Source Summit',
                'category':    'Event',
                'description': (
                    'An annual virtual summit connecting open-source contributors, civil society '
                    'organisations, legal researchers, and developers to collaborate on national '
                    'development challenges. Tasks produced during the summit are published to '
                    'the BharatYuva open repository for ongoing community contribution.'
                ),
                'date_held':    datetime.date(2025, 3, 21),
                'youtube_link': 'https://www.youtube.com/@tmsfoundation',
                'is_active':    True,
            },
        ]

        for item in initiatives_data:
            slug = slugify(item['title'])
            obj, created = Initiative.objects.get_or_create(
                slug=slug,
                defaults=item,
            )
            status = 'CREATED' if created else 'EXISTS '
            self.stdout.write(
                f'  [{self.style.SUCCESS(status)}]  {item["category"]:<15} → {item["title"]}'
            )

        self.stdout.write('')

        # ─── 3. INTERNSHIP ROLES ─────────────────────────────────────────────
        self.stdout.write(self.style.MIGRATE_HEADING('  [3/4] Internship Roles'))

        roles_data = [
            {
                'title':             'Web Development',
                'department':        'Technology',
                'description':       (
                    'Build and maintain BharatYuva\'s open-source platforms and data portals. '
                    'Work with React.js on the frontend and Django REST Framework on the backend. '
                    'Contribute to real production systems serving national development.'
                ),
                'requirements':      'React.js, Django, REST APIs, PostgreSQL, Tailwind CSS, Git',
                'duration_months':   6,
                'aicte_link':        'https://internship.aicte-india.org',
                'internshala_link':  'https://internshala.com/internship/detail/web-development-internship-at-tms-foundation',
                'is_open':           True,
            },
            {
                'title':             'Legal Research',
                'department':        'Legal',
                'description':       (
                    'Research Indian NGO regulatory frameworks — 80G, 12A, FCRA regulations, '
                    'and governance best practices. Produce open legal briefs accessible to civil '
                    'society organisations across India. No prior NGO law experience required.'
                ),
                'requirements':      'NGO Laws, 80G/12A, FCRA, Contract Review, Legal Writing, CSR Policy',
                'duration_months':   6,
                'aicte_link':        'https://internship.aicte-india.org',
                'internshala_link':  'https://internshala.com',
                'is_open':           True,
            },
            {
                'title':             'Business Research & Analytics',
                'department':        'Analytics',
                'description':       (
                    'Conduct quantitative research on India\'s development indicators. Build BI '
                    'dashboards and open datasets for policymakers and welfare organisations. '
                    'Produce reports that drive evidence-based national development decisions.'
                ),
                'requirements':      'Data Analysis, Power BI, Python / Pandas, Market Research, Excel, Statistics',
                'duration_months':   6,
                'aicte_link':        'https://internship.aicte-india.org',
                'internshala_link':  'https://internshala.com',
                'is_open':           True,
            },
            {
                'title':             'Human Resources & Operations',
                'department':        'Operations',
                'description':       (
                    'Streamline intern onboarding, automate HR workflows using Notion and Google '
                    'Workspace, and manage the operational backbone that enables BharatYuva to '
                    'scale across India. Write and maintain open HR policy documentation.'
                ),
                'requirements':      'HR Automation, Notion, Google Workspace, Recruitment, Policy Writing, Data Mgmt',
                'duration_months':   6,
                'aicte_link':        'https://internship.aicte-india.org',
                'internshala_link':  'https://internshala.com',
                'is_open':           True,
            },
        ]

        for role in roles_data:
            obj, created = InternshipRole.objects.get_or_create(
                title=role['title'],
                department=role['department'],
                defaults=role,
            )
            status = 'CREATED' if created else 'EXISTS '
            self.stdout.write(
                f'  [{self.style.SUCCESS(status)}]  {role["department"]:<12} → {role["title"]}'
            )

        self.stdout.write('')

        # ─── 4. OPEN TASKS ───────────────────────────────────────────────────
        self.stdout.write(self.style.MIGRATE_HEADING('  [4/4] Open Tasks'))

        tasks_data = [
            {
                'title':            'Build React UI Component Library',
                'domain':           'React, Frontend, Tailwind CSS',
                'difficulty_level': 'Intermediate',
                'description':      (
                    'Design and implement a reusable component library for BharatYuva\'s open data '
                    'portals. Components should follow the existing Tailwind design system and include '
                    'Storybook documentation published as an open resource.'
                ),
                'github_issue_link': 'https://github.com/tmsfoundation/bharatyuva/issues/1',
                'status':           'Open',
            },
            {
                'title':            'Draft NGO 80G/12A Compliance Guide',
                'domain':           'Legal Writing, NGO Law',
                'difficulty_level': 'Beginner',
                'description':      (
                    'Create a plain-language, step-by-step guide for NGOs navigating 80G and 12A '
                    'registration in India. The guide will be published as a free open resource on '
                    'the BharatYuva portal for civil society organisations.'
                ),
                'github_issue_link': None,
                'status':           'Open',
            },
            {
                'title':            'Life Sciences Data Scraping Pipeline',
                'domain':           'Python, Data Scraping, Bioinformatics',
                'difficulty_level': 'Advanced',
                'description':      (
                    'Build a Python pipeline to scrape and normalise secondary metabolite data from '
                    'PubChem and ChEMBL into a structured open dataset. Output should be a clean '
                    'CSV/SQLite file published to the BharatYuva open data repository.'
                ),
                'github_issue_link': 'https://github.com/tmsfoundation/bharatyuva/issues/3',
                'status':           'Open',
            },
        ]

        for task in tasks_data:
            obj, created = OpenTask.objects.get_or_create(
                title=task['title'],
                defaults=task,
            )
            status = 'CREATED' if created else 'EXISTS '
            self.stdout.write(
                f'  [{self.style.SUCCESS(status)}]  {task["difficulty_level"]:<15} → {task["title"]}'
            )

        self.stdout.write('')

        # ─── SUMMARY ─────────────────────────────────────────────────────────
        self.stdout.write('═' * 60)
        self.stdout.write(self.style.SUCCESS(
            '  ✅  Seed complete!\n'
        ))
        self.stdout.write(f'  Initiatives:       {Initiative.objects.count()}')
        self.stdout.write(f'  Internship Roles:  {InternshipRole.objects.count()}')
        self.stdout.write(f'  Open Tasks:        {OpenTask.objects.count()}')
        self.stdout.write(f'  Subscribers:       {NewsletterSubscriber.objects.count()}')
        self.stdout.write('═' * 60)
        self.stdout.write(self.style.MIGRATE_HEADING(
            '\n  Admin Panel → http://127.0.0.1:8000/admin/'
        ))
        self.stdout.write(
            '  Login: admin / ChangeThisImmediately123!\n'
        )
