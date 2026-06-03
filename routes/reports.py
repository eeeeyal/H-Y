from flask import Blueprint, jsonify

reports_bp = Blueprint('reports', __name__, url_prefix='/api/reports')


@reports_bp.route('/summary', methods=['GET'])
def get_summary():
    return jsonify({
        'period': '01/06/2026 - 03/06/2026',
        'top_products': [
            {'name': 'קפה טורקי 200 גרם', 'orders': 45, 'revenue': 1120.50},
            {'name': 'שמן זית כתית 750 מ"ל', 'orders': 38, 'revenue': 1596.00},
            {'name': 'חטיף אנרגיה 50 גרם', 'orders': 32, 'revenue': 208.00},
            {'name': 'מים מינרליים 1.5 ליטר', 'orders': 28, 'revenue': 137.20},
            {'name': 'שוקולד מריר 100 גרם', 'orders': 22, 'revenue': 283.80},
        ],
        'top_customers': [
            {'name': 'מרכול השכונה', 'orders': 12, 'total': 2450.00},
            {'name': 'סופר פרש', 'orders': 9, 'total': 1870.00},
            {'name': 'פרש מרקט', 'orders': 8, 'total': 1650.00},
            {'name': 'מינימרקט הזהב', 'orders': 7, 'total': 1420.00},
            {'name': 'הכל בכיף', 'orders': 5, 'total': 980.00},
        ],
        'agent_performance': [
            {'name': 'ישראל כהן', 'sent': 320, 'orders': 48, 'revenue': 12400},
            {'name': 'דנה לוי', 'sent': 280, 'orders': 41, 'revenue': 10800},
            {'name': 'אמיר גולן', 'sent': 250, 'orders': 35, 'revenue': 9200},
            {'name': 'מיכל ברק', 'sent': 210, 'orders': 32, 'revenue': 8350},
        ],
        'hourly_distribution': [
            {'hour': '08:00', 'sent': 45}, {'hour': '09:00', 'sent': 120},
            {'hour': '10:00', 'sent': 185}, {'hour': '11:00', 'sent': 210},
            {'hour': '12:00', 'sent': 150}, {'hour': '13:00', 'sent': 95},
            {'hour': '14:00', 'sent': 170}, {'hour': '15:00', 'sent': 195},
            {'hour': '16:00', 'sent': 160}, {'hour': '17:00', 'sent': 80},
        ]
    })
