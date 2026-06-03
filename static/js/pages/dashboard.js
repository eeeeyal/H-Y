const DashboardPage = {
    async render(container) {
        const data = await App.fetchAPI('/api/dashboard/stats');

        container.innerHTML = `
            <div class="kpi-grid">
                <div class="kpi-card" onclick="DashboardPage.explain('sent')">
                    <div class="kpi-icon blue"><i class="fas fa-paper-plane"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${App.formatNumber(data.messages_sent)}</div>
                        <div class="kpi-label">הודעות נשלחו</div>
                        <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> 12% מאתמול</div>
                    </div>
                </div>
                <div class="kpi-card" onclick="DashboardPage.explain('opened')">
                    <div class="kpi-icon green"><i class="fas fa-envelope-open"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${App.formatNumber(data.messages_opened)}</div>
                        <div class="kpi-label">הודעות נפתחו</div>
                        <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> 8% מאתמול</div>
                    </div>
                </div>
                <div class="kpi-card" onclick="DashboardPage.explain('orders')">
                    <div class="kpi-icon orange"><i class="fas fa-shopping-cart"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${App.formatNumber(data.orders_placed)}</div>
                        <div class="kpi-label">הזמנות חדשות</div>
                        <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> 15% מאתמול</div>
                    </div>
                </div>
                <div class="kpi-card" onclick="DashboardPage.explain('revenue')">
                    <div class="kpi-icon purple"><i class="fas fa-shekel-sign"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${App.formatCurrency(data.revenue_today)}</div>
                        <div class="kpi-label">הכנסות היום</div>
                        <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> 22% מאתמול</div>
                    </div>
                </div>
            </div>

            <div class="grid-2">
                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-chart-line" style="color:var(--primary);margin-left:8px"></i>מגמת שליחות - 7 ימים</h3>
                        <button class="btn-icon" onclick="DashboardPage.explain('chart')"><i class="fas fa-info-circle"></i></button>
                    </div>
                    <div class="card-body">
                        <div class="chart-container"><canvas id="dailyChart"></canvas></div>
                    </div>
                </div>
                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-broadcast-tower" style="color:var(--primary);margin-left:8px"></i>ביצועים לפי ערוץ</h3>
                        <button class="btn-icon" onclick="DashboardPage.explain('channels')"><i class="fas fa-info-circle"></i></button>
                    </div>
                    <div class="card-body">
                        ${this.renderChannelBreakdown(data.channel_breakdown)}
                    </div>
                </div>
            </div>

            <div class="grid-3">
                <div class="card" style="cursor:pointer" onclick="DashboardPage.explain('campaigns')">
                    <div class="card-body" style="text-align:center;padding:28px">
                        <div style="font-size:36px;font-weight:800;color:var(--primary)">${data.active_campaigns}</div>
                        <div style="color:var(--text-secondary);margin-top:4px;font-size:14px">קמפיינים פעילים</div>
                    </div>
                </div>
                <div class="card" style="cursor:pointer" onclick="DashboardPage.explain('totalCustomers')">
                    <div class="card-body" style="text-align:center;padding:28px">
                        <div style="font-size:36px;font-weight:800;color:var(--success)">${App.formatNumber(data.total_customers)}</div>
                        <div style="color:var(--text-secondary);margin-top:4px;font-size:14px">סה"כ לקוחות</div>
                    </div>
                </div>
                <div class="card" style="cursor:pointer" onclick="DashboardPage.explain('totalProducts')">
                    <div class="card-body" style="text-align:center;padding:28px">
                        <div style="font-size:36px;font-weight:800;color:var(--purple)">${App.formatNumber(data.total_products)}</div>
                        <div style="color:var(--text-secondary);margin-top:4px;font-size:14px">סה"כ מוצרים</div>
                    </div>
                </div>
            </div>
        `;

        this.initDailyChart(data.daily_data);
    },

    renderChannelBreakdown(channels) {
        const items = [
            { key: 'whatsapp', label: 'וואטסאפ', icon: 'fab fa-whatsapp', color: 'var(--whatsapp)', data: channels.whatsapp },
            { key: 'sms', label: 'SMS', icon: 'fas fa-sms', color: 'var(--sms)', data: channels.sms },
            { key: 'email', label: 'אימייל', icon: 'fas fa-envelope', color: 'var(--email)', data: channels.email },
        ];

        return items.map(ch => {
            const openRate = ((ch.data.opened / ch.data.sent) * 100).toFixed(0);
            return `
                <div style="margin-bottom:20px">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                        <div style="display:flex;align-items:center;gap:8px">
                            <i class="${ch.icon}" style="color:${ch.color};font-size:18px"></i>
                            <span style="font-weight:600;font-size:14px">${ch.label}</span>
                        </div>
                        <span style="font-size:13px;color:var(--text-secondary)">${openRate}% פתיחה</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width:${openRate}%;background:${ch.color}"></div>
                    </div>
                    <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:12px;color:var(--text-secondary)">
                        <span>נשלחו: ${ch.data.sent}</span>
                        <span>נפתחו: ${ch.data.opened}</span>
                        <span>הזמנות: ${ch.data.orders}</span>
                    </div>
                </div>
            `;
        }).join('');
    },

    initDailyChart(dailyData) {
        const ctx = document.getElementById('dailyChart');
        if (!ctx) return;
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: dailyData.map(d => d.date.slice(5)),
                datasets: [
                    { label: 'נשלחו', data: dailyData.map(d => d.sent), borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.1)', fill: true, tension: .4 },
                    { label: 'נפתחו', data: dailyData.map(d => d.opened), borderColor: '#16a34a', backgroundColor: 'rgba(22,163,74,.1)', fill: true, tension: .4 },
                    { label: 'הזמנות', data: dailyData.map(d => d.orders), borderColor: '#ea580c', backgroundColor: 'rgba(234,88,12,.1)', fill: true, tension: .4 },
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top', labels: { usePointStyle: true, padding: 16, font: { family: 'Segoe UI' } } } },
                scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } }
            }
        });
    },

    explain(type) {
        const explanations = {
            sent: {
                title: 'הודעות נשלחו',
                body: `<p>מספר ההודעות הכולל שנשלחו היום בכל הערוצים (וואטסאפ, SMS, אימייל).</p>
                <div class="feature-highlight">
                    <strong>במערכת המלאה:</strong> המערכת שולחת אוטומטית קידומי מכירות ללקוחות שנבחרו, עם מעקב בזמן אמת אחר כל הודעה.
                </div>
                <ul>
                    <li>שליחה מרובת ערוצים בו-זמנית</li>
                    <li>תזמון שליחות לפי שעה אופטימלית</li>
                    <li>התאמה אישית של תוכן לכל לקוח</li>
                </ul>`
            },
            opened: {
                title: 'הודעות נפתחו',
                body: `<p>מספר ההודעות שנפתחו ונקראו על ידי הלקוחות.</p>
                <div class="feature-highlight">
                    <strong>מעקב חכם:</strong> המערכת עוקבת אחר פתיחת הודעות בכל ערוץ ומאפשרת שליחה חוזרת אוטומטית למי שלא פתח.
                </div>
                <ul>
                    <li>tracking בזמן אמת</li>
                    <li>התראות כשלקוח VIP פותח הודעה</li>
                    <li>ניתוח זמני פתיחה אופטימליים</li>
                </ul>`
            },
            orders: {
                title: 'הזמנות חדשות',
                body: `<p>מספר ההזמנות שנוצרו ישירות מקמפיינים שנשלחו.</p>
                <div class="feature-highlight">
                    <strong>מעקב המרות:</strong> כל הזמנה מקושרת לקמפיין ולערוץ ממנו הגיעה, ומאפשרת מדידת ROI מדויקת.
                </div>
                <ul>
                    <li>הזמנה ישירה דרך בוט וואטסאפ</li>
                    <li>לינק הזמנה ב-SMS ואימייל</li>
                    <li>סנכרון אוטומטי עם מערכות ERP</li>
                </ul>`
            },
            revenue: {
                title: 'הכנסות היום',
                body: `<p>סך ההכנסות מהזמנות שנוצרו דרך קמפיינים של המערכת היום.</p>
                <div class="feature-highlight">
                    <strong>ניתוח רווחיות:</strong> ניתן לראות ROI לכל קמפיין, לכל ערוץ שליחה ולכל סוכן.
                </div>`
            },
            chart: {
                title: 'גרף מגמות',
                body: `<p>הגרף מציג את המגמה של שליחות, פתיחות והזמנות ב-7 הימים האחרונים.</p>
                <div class="feature-highlight">
                    <strong>ניתוח טרנדים:</strong> המערכת מזהה אוטומטית מגמות ומתריעה על שינויים חריגים.
                </div>`
            },
            channels: {
                title: 'ביצועים לפי ערוץ',
                body: `<p>השוואה בין ערוצי השליחה השונים - וואטסאפ, SMS ואימייל.</p>
                <div class="feature-highlight">
                    <strong>אופטימיזציה:</strong> המערכת ממליצה באיזה ערוץ לשלוח לכל לקוח על בסיס היסטוריית תגובות.
                </div>
                <ul>
                    <li>וואטסאפ: אחוזי פתיחה גבוהים, אינטראקציה עם בוט</li>
                    <li>SMS: הגעה מהירה, אחוזי קריאה גבוהים</li>
                    <li>אימייל: תוכן עשיר, קטלוגים מלאים</li>
                </ul>`
            },
            campaigns: {
                title: 'קמפיינים פעילים',
                body: `<p>מספר הקמפיינים שפעילים כרגע ושולחים הודעות ללקוחות.</p>
                <div class="feature-highlight">
                    <strong>ניהול קמפיינים:</strong> ניתן ליצור, לתזמן ולנהל מספר קמפיינים במקביל עם מעקב ביצועים בזמן אמת.
                </div>`
            },
            totalCustomers: {
                title: 'סה"כ לקוחות',
                body: `<p>מספר הלקוחות הכולל במאגר המערכת.</p>
                <div class="feature-highlight">
                    <strong>ייבוא חכם:</strong> ניתן לייבא לקוחות מ-Priority, SAP, Excel או להוסיף ידנית. המערכת מזהה כפילויות אוטומטית.
                </div>`
            },
            totalProducts: {
                title: 'סה"כ מוצרים',
                body: `<p>מספר המוצרים הכולל הזמינים לקידום מכירות.</p>
                <div class="feature-highlight">
                    <strong>סנכרון:</strong> המוצרים מסונכרנים אוטומטית עם מערכת ה-ERP שלכם ומתעדכנים בזמן אמת.
                </div>`
            },
        };
        const e = explanations[type];
        if (e) App.showModal(e.title, e.body);
    }
};
