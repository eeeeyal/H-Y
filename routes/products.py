from flask import Blueprint, jsonify, request

products_bp = Blueprint('products', __name__, url_prefix='/api/products')

DEMO_PRODUCTS = [
    {'id': 1, 'sku': 'TV-001', 'name': 'טלוויזיה Samsung 55" QLED 4K', 'category': 'טלוויזיות', 'price': 3490.00, 'stock': 45, 'source': 'Priority'},
    {'id': 2, 'sku': 'TV-002', 'name': 'טלוויזיה LG 65" OLED', 'category': 'טלוויזיות', 'price': 5990.00, 'stock': 22, 'source': 'Priority'},
    {'id': 3, 'sku': 'VC-001', 'name': 'שואב אבק רובוטי iRobot Roomba', 'category': 'שואבי אבק', 'price': 1890.00, 'stock': 78, 'source': 'Excel'},
    {'id': 4, 'sku': 'VC-002', 'name': 'שואב אבק אלחוטי Dyson V15', 'category': 'שואבי אבק', 'price': 2790.00, 'stock': 35, 'source': 'API'},
    {'id': 5, 'sku': 'FR-001', 'name': 'מקרר Samsung דלת צרפתית 700 ליטר', 'category': 'מקררים', 'price': 7490.00, 'stock': 18, 'source': 'Priority'},
    {'id': 6, 'sku': 'WM-001', 'name': 'מכונת כביסה LG 9 ק"ג אינוורטר', 'category': 'מכונות כביסה', 'price': 2690.00, 'stock': 52, 'source': 'ידני'},
    {'id': 7, 'sku': 'AC-001', 'name': 'מזגן עילי Electra 1.5 כ"ס אינוורטר', 'category': 'מזגנים', 'price': 3290.00, 'stock': 120, 'source': 'Excel'},
    {'id': 8, 'sku': 'MW-001', 'name': 'מיקרוגל Samsung 28 ליטר דיגיטלי', 'category': 'מוצרי מטבח', 'price': 890.00, 'stock': 95, 'source': 'Priority'},
    {'id': 9, 'sku': 'DW-001', 'name': 'מדיח כלים Bosch 14 מערכות כלים', 'category': 'מוצרי מטבח', 'price': 3190.00, 'stock': 30, 'source': 'ידני'},
    {'id': 10, 'sku': 'DR-001', 'name': 'מייבש כביסה Beko 8 ק"ג', 'category': 'מכונות כביסה', 'price': 2290.00, 'stock': 40, 'source': 'API'},
]


@products_bp.route('/', methods=['GET'])
def get_products():
    return jsonify({'products': DEMO_PRODUCTS, 'total': len(DEMO_PRODUCTS)})


@products_bp.route('/', methods=['POST'])
def add_product():
    return jsonify({'success': True, 'message': 'המוצר נוסף בהצלחה (דמו)'})


@products_bp.route('/import/excel', methods=['POST'])
def import_excel():
    return jsonify({'success': True, 'message': 'יובאו 25 מוצרים מקובץ Excel (דמו)', 'count': 25})


@products_bp.route('/import/api', methods=['POST'])
def import_api():
    source = request.json.get('source', 'Priority') if request.json else 'Priority'
    return jsonify({'success': True, 'message': f'סנכרון עם {source} הושלם בהצלחה (דמו)', 'count': 142})
