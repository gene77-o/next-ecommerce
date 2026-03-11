# Todo App - Django + JavaScript

A full-stack todo application built with Django, Django REST Framework, JavaScript, and SQLite.

## Features
- User authentication (login/logout)
- Create, edit, delete tasks
- Mark tasks as complete/incomplete
- Organize tasks by categories
- Set priorities (low, medium, high)
- Add due dates
- Filter tasks (all, active, completed)

## Tech Stack
- **Backend**: Python 3.14, Django 6.0, Django REST Framework
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Database**: SQLite (SQL)
- **API**: RESTful API with JSON

## Setup Instructions

1. Create a superuser for admin access:
```bash
python manage.py createsuperuser
```

2. Run the development server:
```bash
python manage.py runserver
```

3. Access the application:
- Main app: http://localhost:8000/
- Admin panel: http://localhost:8000/admin/
- Login page: http://localhost:8000/accounts/login/

## Project Structure
```
todo_app/
├── manage.py
├── todo_project/          # Django project settings
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── tasks/                 # Main app
│   ├── models.py         # Database models (Task, Category)
│   ├── views.py          # API endpoints
│   ├── serializers.py    # JSON serialization
│   ├── urls.py           # URL routing
│   ├── admin.py          # Admin interface
│   └── templates/        # HTML templates
└── static/               # CSS and JavaScript
    ├── css/style.css
    └── js/app.js
```

## How It Works

**Python/Django Backend:**
- Handles authentication and authorization
- Provides REST API endpoints for CRUD operations
- Uses Django ORM to interact with SQLite database
- Serializes data to JSON for frontend consumption

**JavaScript Frontend:**
- Makes AJAX calls to Django API
- Dynamically updates UI without page reloads
- Handles user interactions (clicks, form submissions)
- Manages client-side state and filtering

**SQL Database:**
- Stores users, tasks, and categories
- Enforces relationships (foreign keys)
- Managed through Django migrations

## API Endpoints
- `GET /api/tasks/` - List all tasks
- `POST /api/tasks/` - Create new task
- `PATCH /api/tasks/{id}/` - Update task
- `DELETE /api/tasks/{id}/` - Delete task
- `GET /api/categories/` - List categories
- `POST /api/categories/` - Create category
