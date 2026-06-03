from flask import Blueprint, jsonify, request

customers_bp = Blueprint('customers', __name__, url_prefix='/api/customers')

DEMO_CUSTOMERS = [
    {'id': 1, 'name': 'מחסני חשמל', 'contact': 'דוד כהן', 'phone': '050-1234567', 'email': 'david@mahsanei.co.il', 'city': 'תל אביב', 'source': 'Priority', 'group': 'VIP'},
    {'id': 2, 'name': 'אלקטרה מוצרי חשמל', 'contact': 'יוסי לוי', 'phone': '052-9876543', 'email': 'yossi@electra-store.co.il', 'city': 'חיפה', 'source': 'Excel', 'group': 'רגיל'},
    {'id': 3, 'name': 'שקם אלקטריק', 'contact': 'שרה אברהם', 'phone': '054-5551234', 'email': 'sara@shekem.co.il', 'city': 'ירושלים', 'source': 'ידני', 'group': 'VIP'},
    {'id': 4, 'name': 'באג מולטיסיסטם', 'contact': 'משה דיין', 'phone': '050-7778899', 'email': 'moshe@bug.co.il', 'city': 'רמת גן', 'source': 'API', 'group': 'חדש'},
    {'id': 5, 'name': 'זאפ השוואת מחירים', 'contact': 'רחל גולן', 'phone': '053-1112233', 'email': 'rachel@zap.co.il', 'city': 'באר שבע', 'source': 'Priority', 'group': 'רגיל'},
    {'id': 6, 'name': 'איילון אלקטרוניקס', 'contact': 'אלי מזרחי', 'phone': '058-4445566', 'email': 'eli@ayalon-e.co.il', 'city': 'נתניה', 'source': 'Excel', 'group': 'VIP'},
    {'id': 7, 'name': 'סלקום TV & מוצרי חשמל', 'contact': 'נועם שלום', 'phone': '050-9998877', 'email': 'noam@cellcom-tv.co.il', 'city': 'אשדוד', 'source': 'ידני', 'group': 'רגיל'},
    {'id': 8, 'name': 'KSP מחשבים', 'contact': 'מיכל ברק', 'phone': '052-3334455', 'email': 'michal@ksp.co.il', 'city': 'פתח תקווה', 'source': 'Priority', 'group': 'חדש'},
]


@customers_bp.route('/', methods=['GET'])
def get_customers():
    return jsonify({'customers': DEMO_CUSTOMERS, 'total': len(DEMO_CUSTOMERS)})


@customers_bp.route('/', methods=['POST'])
def add_customer():
    return jsonify({'success': True, 'message': 'הלקוח נוסף בהצלחה (דמו)'})


@customers_bp.route('/import/excel', methods=['POST'])
def import_excel():
    return jsonify({'success': True, 'message': 'יובאו 85 לקוחות מקובץ Excel (דמו)', 'count': 85})


@customers_bp.route('/import/api', methods=['POST'])
def import_api():
    source = request.json.get('source', 'Priority') if request.json else 'Priority'
    return jsonify({'success': True, 'message': f'סנכרון לקוחות מ-{source} הושלם (דמו)', 'count': 312})
