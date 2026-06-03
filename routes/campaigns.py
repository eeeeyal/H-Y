from flask import Blueprint, jsonify, request

campaigns_bp = Blueprint('campaigns', __name__, url_prefix='/api/campaigns')

DEMO_CAMPAIGNS = [
    {
        'id': 1,
        'name': 'מבצע טלוויזיות קיץ 2026',
        'status': 'פעיל',
        'channels': ['whatsapp', 'email'],
        'products_count': 6,
        'customers_count': 450,
        'sent': 420,
        'opened': 310,
        'orders': 58,
        'created_at': '2026-06-01',
    },
    {
        'id': 2,
        'name': 'השקת שואב Dyson V15',
        'status': 'פעיל',
        'channels': ['whatsapp', 'sms', 'email'],
        'products_count': 1,
        'customers_count': 3842,
        'sent': 3500,
        'opened': 2100,
        'orders': 340,
        'created_at': '2026-05-28',
    },
    {
        'id': 3,
        'name': 'חיסול מלאי מזגנים',
        'status': 'טיוטה',
        'channels': ['sms'],
        'products_count': 4,
        'customers_count': 200,
        'sent': 0,
        'opened': 0,
        'orders': 0,
        'created_at': '2026-06-03',
    },
    {
        'id': 4,
        'name': 'מבצע מכונות כביסה ומייבשים',
        'status': 'הושלם',
        'channels': ['whatsapp', 'email'],
        'products_count': 8,
        'customers_count': 1200,
        'sent': 1200,
        'opened': 890,
        'orders': 210,
        'created_at': '2026-05-20',
    },
]


@campaigns_bp.route('/', methods=['GET'])
def get_campaigns():
    return jsonify({'campaigns': DEMO_CAMPAIGNS, 'total': len(DEMO_CAMPAIGNS)})


@campaigns_bp.route('/', methods=['POST'])
def create_campaign():
    return jsonify({'success': True, 'message': 'הקמפיין נוצר בהצלחה (דמו)', 'id': 5})


@campaigns_bp.route('/send', methods=['POST'])
def send_campaign():
    channels = request.json.get('channels', []) if request.json else []
    channel_names = {'whatsapp': 'וואטסאפ', 'sms': 'SMS', 'email': 'אימייל'}
    names = [channel_names.get(c, c) for c in channels]
    return jsonify({
        'success': True,
        'message': f'הקמפיין נשלח בהצלחה דרך: {", ".join(names)} (דמו)',
    })
