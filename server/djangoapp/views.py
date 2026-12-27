import json
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import JsonResponse
from django.views.decorators.http import require_GET, require_POST
from .models import CarModel
from .restapis import get_request, post_review, analyze_review


def identity(request):
    return JsonResponse({'userName': request.user.get_username()})


@require_POST
def login_user(request):
    # Accept the JSON format required by the assignment, while retaining
    # form-encoded compatibility with the existing React application.
    if request.content_type == 'application/json':
        try:
            data = json.loads(request.body or '{}')
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON body'}, status=400)
        username = data.get('userName') or data.get('username')
        password = data.get('password')
    else:
        username = request.POST.get('username') or request.POST.get('userName')
        password = request.POST.get('password')

    user = authenticate(request, username=username, password=password)
    if not user:
        return JsonResponse({'error': 'Invalid credentials'}, status=401)
    login(request, user)
    return JsonResponse({'userName': user.get_username(), 'status': 'Authenticated'})


@require_GET
def logout_user(request):
    logout(request)
    return JsonResponse({'userName': '', 'status': 'Logged out'})


@require_POST
def register(request):
    data = request.POST
    fields = {k: data.get(k, '').strip() for k in ('username', 'first_name', 'last_name', 'email')}
    password = data.get('password', '')
    user = User(**fields)
    try:
        if not all(fields.values()):
            raise ValidationError('Complete all fields.')
        validate_email(user.email)
        validate_password(password, user)
        user.set_password(password)
        user.full_clean()
        user.save()
    except ValidationError as e:
        return JsonResponse({'error': ' '.join(e.messages)}, status=400)
    login(request, user)
    return identity(request)


def get_dealerships(request, state=None):
    return JsonResponse({'dealers': get_request('fetchDealers', state)})


def get_dealer_details(request, dealer_id):
    return JsonResponse({'dealer': get_request('fetchDealer', dealer_id)})


def get_dealer_reviews(request, dealer_id):
    reviews = get_request('fetchReviews/dealer', dealer_id)
    for review in reviews:
        review['sentiment'] = analyze_review(review['review'])
    return JsonResponse({'reviews': reviews})


@require_POST
def add_review(request):
    if not request.user.is_authenticated:
        return JsonResponse({'error': 'Sign in first'}, status=403)
    data = request.POST.dict()
    data['name'] = request.user.get_username()
    if not data.get('dealership', '').isdigit() or not data.get('review', '').strip():
        return JsonResponse({'error': 'Select a dealer and enter a review'}, status=400)
    data['dealership'] = int(data['dealership'])
    return JsonResponse(post_review(data), status=201)


def get_cars(request):
    cars = CarModel.objects.select_related('car_make').order_by('car_make__name', 'name')
    return JsonResponse({'CarModels': [{'make': m.car_make.name, 'model': m.name, 'year': m.year} for m in cars]})


def sentiment(request, text):
    return JsonResponse({'review': text, 'sentiment': analyze_review(text)})
