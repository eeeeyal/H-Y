const CampaignsPage = {
    async render(container) {
        const data = await App.fetchAPI('/api/campaigns/');

        container.innerHTML = `
            <div class="action-bar" style="margin-bottom:24px">
                <button class="btn btn-primary" onclick="CampaignsPage.showCreate()">
                    <i class="fas fa-plus"></i> קמפיין חדש
                </button>
                <button class="btn btn-outline" onclick="CampaignsPage.explain('templates')">
                    <i class="fas fa-copy"></i> תבניות מוכנות
                </button>
                <button class="btn btn-outline" onclick="CampaignsPage.explain('schedule')">
                    <i class="fas fa-clock"></i> תזמון
                </button>
            </div>

            <div class="kpi-grid" style="margin-bottom:28px">
                <div class="kpi-card" onclick="CampaignsPage.explain('activeStat')">
                    <div class="kpi-icon blue"><i class="fas fa-play-circle"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${data.campaigns.filter(c => c.status === 'פעיל').length}</div>
                        <div class="kpi-label">קמפיינים פעילים</div>
                    </div>
                </div>
                <div class="kpi-card" onclick="CampaignsPage.explain('totalSent')">
                    <div class="kpi-icon green"><i class="fas fa-check-circle"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${App.formatNumber(data.campaigns.reduce((s,c) => s + c.sent, 0))}</div>
                        <div class="kpi-label">סה"כ הודעות שנשלחו</div>
                    </div>
                </div>
                <div class="kpi-card" onclick="CampaignsPage.explain('totalOrders')">
                    <div class="kpi-icon orange"><i class="fas fa-shopping-bag"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${App.formatNumber(data.campaigns.reduce((s,c) => s + c.orders, 0))}</div>
                        <div class="kpi-label">סה"כ הזמנות</div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-paper-plane" style="color:var(--primary);margin-left:8px"></i>קמפיינים</h3>
                </div>
                <div class="card-body">
                    <div class="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>שם קמפיין</th>
                                    <th>סטטוס</th>
                                    <th>ערוצים</th>
                                    <th>מוצרים</th>
                                    <th>לקוחות</th>
                                    <th>נשלחו</th>
                                    <th>נפתחו</th>
                                    <th>הזמנות</th>
                                    <th>פעולות</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${data.campaigns.map(c => `
                                    <tr>
                                        <td style="font-weight:600">${c.name}</td>
                                        <td>
                                            <span class="status-dot ${c.status === 'פעיל' ? 'active' : c.status === 'טיוטה' ? 'draft' : 'completed'}"></span>
                                            <span class="badge ${c.status === 'פעיל' ? 'badge-success' : c.status === 'טיוטה' ? 'badge-warning' : 'badge-info'}">${c.status}</span>
                                        </td>
                                        <td>
                                            <div style="display:flex;gap:4px">
                                                ${c.channels.map(ch => `<span class="channel-icon channel-${ch}"><i class="${ch === 'whatsapp' ? 'fab fa-whatsapp' : ch === 'sms' ? 'fas fa-sms' : 'fas fa-envelope'}"></i></span>`).join('')}
                                            </div>
                                        </td>
                                        <td>${c.products_count}</td>
                                        <td>${App.formatNumber(c.customers_count)}</td>
                                        <td>${App.formatNumber(c.sent)}</td>
                                        <td>${App.formatNumber(c.opened)}</td>
                                        <td><strong>${App.formatNumber(c.orders)}</strong></td>
                                        <td>
                                            <div style="display:flex;gap:6px">
                                                <button class="btn-icon" onclick="CampaignsPage.explainAction('view')"><i class="fas fa-eye"></i></button>
                                                <button class="btn-icon" onclick="CampaignsPage.explainAction('duplicate')"><i class="fas fa-copy"></i></button>
                                                ${c.status === 'טיוטה' ? `<button class="btn-icon" onclick="CampaignsPage.explainAction('send')"><i class="fas fa-play"></i></button>` : ''}
                                            </div>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },

    showCreate() {
        App.showModal('יצירת קמפיין חדש', `
            <p>יצירת קמפיין חדש כוללת 4 שלבים:</p>
            <div style="margin:16px 0">
                <div class="flow-item">
                    <div class="flow-number">1</div>
                    <div class="flow-info">
                        <div class="flow-name">בחירת מוצרים</div>
                        <div class="flow-trigger">בחירת המוצרים לקידום מתוך הקטלוג</div>
                    </div>
                </div>
                <div class="flow-item">
                    <div class="flow-number">2</div>
                    <div class="flow-info">
                        <div class="flow-name">בחירת לקוחות</div>
                        <div class="flow-trigger">בחירת קבוצות לקוחות או לקוחות ספציפיים</div>
                    </div>
                </div>
                <div class="flow-item">
                    <div class="flow-number">3</div>
                    <div class="flow-info">
                        <div class="flow-name">בחירת ערוצים והגדרות</div>
                        <div class="flow-trigger">וואטסאפ, SMS, אימייל - או שילוב</div>
                    </div>
                </div>
                <div class="flow-item">
                    <div class="flow-number">4</div>
                    <div class="flow-info">
                        <div class="flow-name">תזמון ושליחה</div>
                        <div class="flow-trigger">שליחה מיידית או תזמון לזמן מסוים</div>
                    </div>
                </div>
            </div>
            <div class="feature-highlight">
                <strong>ערוצי שליחה:</strong>
                <br>🟢 <strong>וואטסאפ</strong> - אחוזי פתיחה גבוהים, תמיכה בתמונות וכפתורי הזמנה
                <br>📱 <strong>SMS</strong> - הגעה מהירה לכל טלפון, גם ללא אינטרנט
                <br>📧 <strong>אימייל</strong> - קטלוגים מלאים, תוכן עשיר ומפורט
            </div>
        `);
    },

    explain(type) {
        const info = {
            templates: { title: 'תבניות מוכנות', body: '<p>מאגר תבניות מוכנות לקמפיינים:</p><ul><li>מבצע חג</li><li>השקת מוצר</li><li>מבצע סוף שבוע</li><li>ניקוי מלאי</li><li>קידום ללקוחות VIP</li></ul><div class="feature-highlight">כל תבנית כוללת טקסט, עיצוב ולוגיקת שליחה מותאמים.</div>' },
            schedule: { title: 'תזמון קמפיינים', body: '<p>ניתן לתזמן קמפיינים מראש:</p><div class="feature-highlight"><strong>תזמון חכם:</strong> המערכת ממליצה על הזמנים האופטימליים לשליחה על בסיס נתוני פתיחה היסטוריים של הלקוחות.</div><ul><li>תזמון חד-פעמי</li><li>שליחה חוזרת (יומי/שבועי/חודשי)</li><li>שליחה לפי אזור זמן של הלקוח</li></ul>' },
            activeStat: { title: 'קמפיינים פעילים', body: '<p>קמפיינים שכרגע בתהליך שליחה או שהשליחה שלהם הושלמה לאחרונה ועדיין מייצרים הזמנות.</p>' },
            totalSent: { title: 'סה"כ הודעות', body: '<p>סך כל ההודעות שנשלחו בכל הקמפיינים בכל הערוצים.</p>' },
            totalOrders: { title: 'סה"כ הזמנות', body: '<p>סך ההזמנות שנוצרו מכל הקמפיינים - המדד המרכזי להצלחה.</p>' },
        };
        const i = info[type];
        if (i) App.showModal(i.title, i.body);
    },

    explainAction(action) {
        const info = {
            view: { title: 'צפייה בקמפיין', body: '<p>דוח מפורט של הקמפיין הכולל:</p><ul><li>סטטיסטיקות שליחה ופתיחה</li><li>רשימת הזמנות שנוצרו</li><li>ביצועים לפי ערוץ</li><li>זמני פתיחה</li></ul>' },
            duplicate: { title: 'שכפול קמפיין', body: '<p>יצירת קמפיין חדש על בסיס קמפיין קיים - עם אפשרות לשנות מוצרים, לקוחות וערוצים.</p>' },
            send: { title: 'שליחת קמפיין', body: '<p>הפעלת הקמפיין ושליחתו לכל הלקוחות שנבחרו.</p><div class="feature-highlight">לאחר הלחיצה, ההודעות נשלחות בהדרגה למניעת חסימה.</div>' },
        };
        const i = info[action];
        if (i) App.showModal(i.title, i.body);
    },
};
