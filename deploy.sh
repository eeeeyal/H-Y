#!/bin/bash
set -e

DOMAIN="hy.eyaldev.com"
APP_DIR="/var/www/hy"
REPO="https://github.com/eeeeyal/H-Y.git"
SERVICE_NAME="hy"

echo "=== H&Y Deploy Script ==="
echo "Domain: $DOMAIN"
echo ""

# 1. Install dependencies
echo "[1/7] Installing system packages..."
apt update -y
apt install -y python3 python3-pip python3-venv nginx certbot python3-certbot-nginx git

# 2. Clone repo
echo "[2/7] Cloning repository..."
if [ -d "$APP_DIR" ]; then
    cd "$APP_DIR"
    git pull origin main
else
    git clone "$REPO" "$APP_DIR"
    cd "$APP_DIR"
fi

# 3. Setup venv
echo "[3/7] Setting up Python venv..."
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install flask gunicorn

# 4. Create systemd service
echo "[4/7] Creating systemd service..."
cat > /etc/systemd/system/${SERVICE_NAME}.service <<SVCEOF
[Unit]
Description=H&Y Sales Promotion Demo
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=${APP_DIR}
ExecStart=${APP_DIR}/venv/bin/gunicorn --workers 3 --bind 127.0.0.1:5050 app:app
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
SVCEOF

systemctl daemon-reload
systemctl enable ${SERVICE_NAME}
systemctl restart ${SERVICE_NAME}

# 5. Configure Nginx
echo "[5/7] Configuring Nginx..."
cat > /etc/nginx/sites-available/${DOMAIN} <<NGXEOF
server {
    listen 80;
    server_name ${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:5050;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    location /static/ {
        alias ${APP_DIR}/static/;
        expires 7d;
        add_header Cache-Control "public, immutable";
    }
}
NGXEOF

ln -sf /etc/nginx/sites-available/${DOMAIN} /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx

# 6. SSL with Let's Encrypt
echo "[6/7] Setting up SSL..."
certbot --nginx -d ${DOMAIN} --non-interactive --agree-tos --email admin@eyaldev.com --redirect

# 7. Verify
echo "[7/7] Verifying..."
systemctl status ${SERVICE_NAME} --no-pager
echo ""
echo "=== DONE ==="
echo "Site is live at: https://${DOMAIN}"
echo ""
echo "Useful commands:"
echo "  systemctl status ${SERVICE_NAME}"
echo "  systemctl restart ${SERVICE_NAME}"
echo "  journalctl -u ${SERVICE_NAME} -f"
