from flask import Blueprint, jsonify

dashboard_bp = Blueprint('dashboard', __name__, url_prefix='/api/dashboard')


@dashboard_bp.route('/stats', methods=['GET'])
def get_stats():
    return jsonify({
        'messages_sent': 1247,
        'messages_opened': 893,
        'orders_placed': 156,
        'conversion_rate': 12.5,
        'active_campaigns': 4,
        'total_customers': 3842,
        'total_products': 567,
        'revenue_today': 487500,
        'daily_data': [
            {'date': '2026-05-28', 'sent': 180, 'opened': 132, 'orders': 21},
            {'date': '2026-05-29', 'sent': 210, 'opened': 155, 'orders': 28},
            {'date': '2026-05-30', 'sent': 195, 'opened': 140, 'orders': 19},
            {'date': '2026-05-31', 'sent': 230, 'opened': 168, 'orders': 32},
            {'date': '2026-06-01', 'sent': 205, 'opened': 150, 'orders': 25},
            {'date': '2026-06-02', 'sent': 190, 'opened': 138, 'orders': 22},
            {'date': '2026-06-03', 'sent': 37, 'opened': 10, 'orders': 9},
        ],
        'channel_breakdown': {
            'whatsapp': {'sent': 520, 'opened': 410, 'orders': 78},
            'sms': {'sent': 380, 'opened': 285, 'orders': 42},
            'email': {'sent': 347, 'opened': 198, 'orders': 36},
        }
    })
