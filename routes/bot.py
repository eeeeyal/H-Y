from flask import Blueprint, jsonify

bot_bp = Blueprint('bot', __name__, url_prefix='/api/bot')


@bot_bp.route('/config', methods=['GET'])
def get_config():
    return jsonify({
        'status': 'מחובר',
        'phone': '+972-50-1234567',
        'business_name': 'H&Y קידום מכירות',
        'auto_reply': True,
        'welcome_message': 'שלום! 👋 ברוכים הבאים ל-H&Y. איך אוכל לעזור?',
        'flows': [
            {'id': 1, 'name': 'ברכת פתיחה', 'trigger': 'הודעה ראשונה', 'active': True},
            {'id': 2, 'name': 'קטלוג מוצרים', 'trigger': 'המילה "מוצרים"', 'active': True},
            {'id': 3, 'name': 'ביצוע הזמנה', 'trigger': 'המילה "להזמין"', 'active': True},
            {'id': 4, 'name': 'מעקב הזמנה', 'trigger': 'המילה "מעקב"', 'active': False},
            {'id': 5, 'name': 'שירות לקוחות', 'trigger': 'המילה "עזרה"', 'active': True},
        ],
        'stats': {
            'conversations_today': 47,
            'auto_replies_today': 182,
            'orders_via_bot': 23,
        }
    })


@bot_bp.route('/config', methods=['PUT'])
def update_config():
    return jsonify({'success': True, 'message': 'הגדרות הבוט עודכנו (דמו)'})
