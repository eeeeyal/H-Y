const CustomersPage = {
    async render(container) {
        const data = await App.fetchAPI('/api/customers/');

        container.innerHTML = `
            <div class="source-cards">
                <div class="source-card" onclick="CustomersPage.explainImport('manual')">
                    <i class="fas fa-user-plus"></i>
                    <span>הוספה ידנית</span>
                </div>
                <div class="source-card" onclick="CustomersPage.explainImport('excel')">
                    <i class="fas fa-file-excel"></i>
                    <span>ייבוא מ-Excel</span>
                </div>
                <div class="source-card" onclick="CustomersPage.explainImport('priority')">
                    <i class="fas fa-plug"></i>
                    <span>Priority</span>
                </div>
                <div class="source-card" onclick="CustomersPage.explainImport('crm')">
                    <i class="fas fa-address-book"></i>
                    <span>CRM חיצוני</span>
                </div>
                <div class="source-card" onclick="CustomersPage.explainImport('api')">
                    <i class="fas fa-code"></i>
                    <span>API מותאם</span>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-users" style="color:var(--primary);margin-left:8px"></i>רשימת לקוחות (${data.total})</h3>
                    <div style="display:flex;gap:8px">
                        <button class="btn btn-outline btn-sm" onclick="CustomersPage.explainImport('excel')">
                            <i class="fas fa-file-import"></i> ייבוא
                        </button>
                        <button class="btn btn-primary btn-sm" onclick="CustomersPage.explainImport('manual')">
                            <i class="fas fa-plus"></i> הוסף לקוח
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="action-bar">
                        <div class="search-box">
                            <i class="fas fa-search"></i>
                            <input type="text" placeholder="חיפוש לקוח..." oninput="CustomersPage.filterTable(this.value)">
                        </div>
                        <button class="btn-icon" onclick="CustomersPage.explain('groups')"><i class="fas fa-layer-group"></i></button>
                        <button class="btn-icon" onclick="CustomersPage.explain('filter')"><i class="fas fa-filter"></i></button>
                        <button class="btn-icon" onclick="CustomersPage.explain('export')"><i class="fas fa-download"></i></button>
                    </div>
                    <div class="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>שם עסק</th>
                                    <th>איש קשר</th>
                                    <th>טלפון</th>
                                    <th>אימייל</th>
                                    <th>עיר</th>
                                    <th>קבוצה</th>
                                    <th>מקור</th>
                                    <th>פעולות</th>
                                </tr>
                            </thead>
                            <tbody id="customersTableBody">
                                ${data.customers.map(c => `
                                    <tr class="customer-row" data-name="${c.name} ${c.contact}">
                                        <td style="font-weight:600">${c.name}</td>
                                        <td>${c.contact}</td>
                                        <td dir="ltr" style="text-align:right">${c.phone}</td>
                                        <td><span style="font-size:12px;color:var(--text-secondary)">${c.email}</span></td>
                                        <td>${c.city}</td>
                                        <td><span class="badge ${c.group === 'VIP' ? 'badge-warning' : c.group === 'חדש' ? 'badge-success' : 'badge-info'}">${c.group}</span></td>
                                        <td><span class="badge badge-purple">${c.source}</span></td>
                                        <td>
                                            <div style="display:flex;gap:6px">
                                                <button class="btn-icon" onclick="CustomersPage.explainAction('view')"><i class="fas fa-eye"></i></button>
                                                <button class="btn-icon" onclick="CustomersPage.explainAction('send')"><i class="fas fa-paper-plane"></i></button>
                                                <button class="btn-icon" onclick="CustomersPage.explainAction('edit')"><i class="fas fa-edit"></i></button>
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

    filterTable(query) {
        const rows = document.querySelectorAll('.customer-row');
        rows.forEach(row => {
            const name = row.dataset.name || '';
            row.style.display = name.includes(query) ? '' : 'none';
        });
    },

    explainImport(type) {
        const info = {
            manual: {
                title: 'הוספת לקוח ידנית',
                body: `<p>הוספת לקוח חדש למאגר עם כל הפרטים:</p>
                <ul>
                    <li>שם עסק ואיש קשר</li>
                    <li>טלפון ואימייל</li>
                    <li>כתובת ועיר</li>
                    <li>שיוך לקבוצת לקוחות</li>
                </ul>
                <div class="feature-highlight">
                    <strong>חכם:</strong> המערכת מזהה אוטומטית כפילויות לפי טלפון או אימייל.
                </div>`
            },
            excel: {
                title: 'ייבוא לקוחות מ-Excel',
                body: `<p>ייבוא רשימת לקוחות מקובץ Excel:</p>
                <div class="feature-highlight">
                    <strong>זיהוי חכם:</strong> המערכת מזהה אוטומטית את מבנה הקובץ ומתאימה את העמודות. כפילויות מזוהות ומוצגות לבחירה.
                </div>
                <ul>
                    <li>תבנית Excel להורדה</li>
                    <li>תמיכה ב-XLS, XLSX, CSV</li>
                    <li>ייבוא עד 50,000 לקוחות</li>
                    <li>שיוך אוטומטי לקבוצות</li>
                </ul>`
            },
            priority: {
                title: 'שאיבת לקוחות מ-Priority',
                body: `<p>סנכרון אוטומטי של מאגר הלקוחות מ-Priority:</p>
                <div class="feature-highlight">
                    <strong>סנכרון שוטף:</strong> לקוחות חדשים שנוספים ב-Priority מתווספים אוטומטית למערכת. ניתן להגדיר תדירות סנכרון.
                </div>
                <ul>
                    <li>חיבור מאובטח ל-Priority API</li>
                    <li>מיפוי שדות מותאם</li>
                    <li>סנכרון יומי/שעתי</li>
                    <li>לוג שינויים מלא</li>
                </ul>`
            },
            crm: {
                title: 'ייבוא מ-CRM חיצוני',
                body: `<p>חיבור למערכות CRM פופולריות:</p>
                <div class="feature-highlight">
                    <strong>תמיכה רחבה:</strong> Salesforce, HubSpot, Monday CRM, Zoho ועוד.
                </div>
                <ul>
                    <li>סנכרון דו-כיווני</li>
                    <li>מיפוי סטטוסים ושדות</li>
                    <li>עדכון אוטומטי של פעילות</li>
                </ul>`
            },
            api: {
                title: 'API מותאם אישית',
                body: `<p>חיבור לכל מערכת באמצעות REST API:</p>
                <div class="feature-highlight">
                    <strong>פתוח ומותאם:</strong> API מתועד במלואו לסנכרון לקוחות מכל מערכת.
                </div>
                <ul>
                    <li>Webhooks לעדכונים</li>
                    <li>אימות OAuth 2.0</li>
                    <li>Rate limiting חכם</li>
                    <li>Sandbox לבדיקות</li>
                </ul>`
            },
        };
        const i = info[type];
        if (i) {
            App.showModal(i.title, i.body);
            App.showToast('זהו דמו - במערכת האמיתית הפעולה תתבצע בפועל', 'info');
        }
    },

    explainAction(action) {
        const info = {
            view: { title: 'צפייה בלקוח', body: '<p>כרטיס לקוח מלא הכולל:</p><ul><li>היסטוריית הזמנות</li><li>קמפיינים שנשלחו</li><li>העדפות ערוץ תקשורת</li><li>ציון נאמנות</li></ul><div class="feature-highlight">כל המידע על הלקוח במקום אחד לסוכן המכירות.</div>' },
            send: { title: 'שליחה ללקוח', body: '<p>שליחת מוצרים ומבצעים ישירות ללקוח:</p><div class="feature-highlight">בחירת מוצרים, ערוץ שליחה (וואטסאפ/SMS/אימייל) ותזמון.</div>' },
            edit: { title: 'עריכת לקוח', body: '<p>עדכון פרטי הלקוח - שם, טלפון, אימייל, קבוצה.</p><div class="feature-highlight">שינויים מסונכרנים עם מערכות חיצוניות בזמן אמת.</div>' },
        };
        const i = info[action];
        if (i) App.showModal(i.title, i.body);
    },

    explain(type) {
        const info = {
            groups: { title: 'ניהול קבוצות', body: '<p>חלוקת לקוחות לקבוצות לקידום ממוקד:</p><ul><li>VIP - לקוחות מועדפים</li><li>רגיל - לקוחות קבועים</li><li>חדש - לקוחות חדשים</li><li>קבוצות מותאמות אישית</li></ul><div class="feature-highlight">ניתן לשלוח קמפיינים ייעודיים לכל קבוצה.</div>' },
            filter: { title: 'סינון לקוחות', body: '<p>סינון לפי עיר, קבוצה, מקור, תאריך הוספה ונפח הזמנות.</p>' },
            export: { title: 'ייצוא לקוחות', body: '<p>ייצוא רשימת לקוחות לקובץ Excel או CSV.</p><div class="feature-highlight">ניתן לייצא לפי הסינון הנוכחי.</div>' },
        };
        const i = info[type];
        if (i) App.showModal(i.title, i.body);
    },
};
