from flask import Blueprint, jsonify, request

products_bp = Blueprint('products', __name__, url_prefix='/api/products')

DEMO_PRODUCTS = [
    {'id': 1, 'sku': 'PRD-001', 'name': 'קפה טורקי 200 גרם', 'category': 'משקאות', 'price': 24.90, 'stock': 340, 'source': 'Priority'},
    {'id': 2, 'sku': 'PRD-002', 'name': 'שמן זית כתית 750 מ"ל', 'category': 'שמנים', 'price': 42.00, 'stock': 180, 'source': 'ידני'},
    {'id': 3, 'sku': 'PRD-003', 'name': 'אורז בסמטי 1 ק"ג', 'category': 'דגנים', 'price': 18.50, 'stock': 520, 'source': 'Excel'},
    {'id': 4, 'sku': 'PRD-004', 'name': 'רסק עגבניות 400 גרם', 'category': 'שימורים', 'price': 8.90, 'stock': 750, 'source': 'Priority'},
    {'id': 5, 'sku': 'PRD-005', 'name': 'חטיף אנרגיה 50 גרם', 'category': 'חטיפים', 'price': 6.50, 'stock': 1200, 'source': 'API'},
    {'id': 6, 'sku': 'PRD-006', 'name': 'מים מינרליים 1.5 ליטר', 'category': 'משקאות', 'price': 4.90, 'stock': 2000, 'source': 'Priority'},
    {'id': 7, 'sku': 'PRD-007', 'name': 'שוקולד מריר 100 גרם', 'category': 'ממתקים', 'price': 12.90, 'stock': 430, 'source': 'Excel'},
    {'id': 8, 'sku': 'PRD-008', 'name': 'קמח תופח 1 ק"ג', 'category': 'אפיה', 'price': 9.90, 'stock': 310, 'source': 'ידני'},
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
