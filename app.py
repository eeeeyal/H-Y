from flask import Flask, send_from_directory

from routes.dashboard import dashboard_bp
from routes.products import products_bp
from routes.customers import customers_bp
from routes.campaigns import campaigns_bp
from routes.bot import bot_bp
from routes.reports import reports_bp

app = Flask(__name__, static_folder='static', template_folder='templates')

app.register_blueprint(dashboard_bp)
app.register_blueprint(products_bp)
app.register_blueprint(customers_bp)
app.register_blueprint(campaigns_bp)
app.register_blueprint(bot_bp)
app.register_blueprint(reports_bp)


@app.route('/')
def index():
    return send_from_directory('templates', 'index.html')


if __name__ == '__main__':
    app.run(debug=True, port=5000)
