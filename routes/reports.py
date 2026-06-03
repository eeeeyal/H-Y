from flask import Blueprint, jsonify

reports_bp = Blueprint('reports', __name__, url_prefix='/api/reports')


@reports_bp.route('/summary', methods=['GET'])
def get_summary():
    return jsonify({
        'period': '01/06/2026 - 03/06/2026',
        'top_products': [
            {'name': 'טלוויזיה Samsung 55" QLED 4K', 'orders': 45, 'revenue': 157050.00},
            {'name': 'שואב אבק רובוטי iRobot Roomba', 'orders': 38, 'revenue': 71820.00},
            {'name': 'מזגן עילי Electra 1.5 כ"ס', 'orders': 32, 'revenue': 105280.00},
            {'name': 'מכונת כביסה LG 9 ק"ג', 'orders': 28, 'revenue': 75320.00},
            {'name': 'מיקרוגל Samsung 28 ליטר', 'orders': 22, 'revenue': 19580.00},
        ],
        'top_customers': [
            {'name': 'מחסני חשמל', 'orders': 12, 'total': 245000.00},
            {'name': 'אלקטרה מוצרי חשמל', 'orders': 9, 'total': 187000.00},
            {'name': 'איילון אלקטרוניקס', 'orders': 8, 'total': 165000.00},
            {'name': 'שקם אלקטריק', 'orders': 7, 'total': 142000.00},
            {'name': 'KSP מחשבים', 'orders': 5, 'total': 98000.00},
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
