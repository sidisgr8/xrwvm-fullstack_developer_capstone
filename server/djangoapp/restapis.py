import os
from urllib.parse import quote
import requests
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

BASE = os.getenv('DEALER_API', 'http://127.0.0.1:3030')
analyzer = SentimentIntensityAnalyzer()


def get_request(route, value=None):
    suffix = '/' + quote(str(value), safe='') if value is not None else ''
    response = requests.get(BASE + '/' + route + suffix, timeout=8)
    response.raise_for_status()
    return response.json()


def post_review(data):
    response = requests.post(BASE + '/insert_review', json=data, timeout=8)
    response.raise_for_status()
    return response.json()


def analyze_review(text):
    score = analyzer.polarity_scores(text)['compound']
    return 'positive' if score >= .05 else 'negative' if score <= -.05 else 'neutral'
