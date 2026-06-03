const ProductsPage = {
    async render(container) {
        const data = await App.fetchAPI('/api/products/');

        container.innerHTML = `
            <div class="source-cards">
                <div class="source-card" onclick="ProductsPage.explainImport('manual')">
                    <i class="fas fa-keyboard"></i>
                    <span>הוספה ידנית</span>
                </div>
                <div class="source-card" onclick="ProductsPage.explainImport('excel')">
                    <i class="fas fa-file-excel"></i>
                    <span>ייבוא מ-Excel</span>
                </div>
                <div class="source-card" onclick="ProductsPage.explainImport('priority')">
                    <i class="fas fa-plug"></i>
                    <span>Priority API</span>
                </div>
                <div class="source-card" onclick="ProductsPage.explainImport('sap')">
                    <i class="fas fa-database"></i>
                    <span>SAP API</span>
                </div>
                <div class="source-card" onclick="ProductsPage.explainImport('other')">
                    <i class="fas fa-code"></i>
                    <span>API מותאם</span>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-box-open" style="color:var(--primary);margin-left:8px"></i>רשימת מוצרים (${data.total})</h3>
                    <div style="display:flex;gap:8px">
                        <button class="btn btn-outline btn-sm" onclick="ProductsPage.explainImport('excel')">
                            <i class="fas fa-file-import"></i> ייבוא
                        </button>
                        <button class="btn btn-primary btn-sm" onclick="ProductsPage.explainImport('manual')">
                            <i class="fas fa-plus"></i> הוסף מוצר
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="action-bar">
                        <div class="search-box">
                            <i class="fas fa-search"></i>
                            <input type="text" placeholder="חיפוש מוצר..." oninput="ProductsPage.filterTable(this.value)">
                        </div>
                        <button class="btn-icon" onclick="ProductsPage.explain('filter')"><i class="fas fa-filter"></i></button>
                        <button class="btn-icon" onclick="ProductsPage.explain('sort')"><i class="fas fa-sort"></i></button>
                    </div>
                    <div class="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>מק"ט</th>
                                    <th>שם מוצר</th>
                                    <th>קטגוריה</th>
                                    <th>מחיר</th>
                                    <th>מלאי</th>
                                    <th>מקור</th>
                                    <th>פעולות</th>
                                </tr>
                            </thead>
                            <tbody id="productsTableBody">
                                ${data.products.map(p => `
                                    <tr class="product-row" data-name="${p.name}">
                                        <td><span class="badge badge-info">${p.sku}</span></td>
                                        <td style="font-weight:600">${p.name}</td>
                                        <td>${p.category}</td>
                                        <td>₪${p.price.toFixed(2)}</td>
                                        <td>
                                            <span class="badge ${p.stock > 500 ? 'badge-success' : p.stock > 100 ? 'badge-warning' : 'badge-danger'}">
                                                ${App.formatNumber(p.stock)}
                                            </span>
                                        </td>
                                        <td><span class="badge badge-purple">${p.source}</span></td>
                                        <td>
                                            <div style="display:flex;gap:6px">
                                                <button class="btn-icon" onclick="ProductsPage.explainAction('edit')"><i class="fas fa-edit"></i></button>
                                                <button class="btn-icon" onclick="ProductsPage.explainAction('promote')"><i class="fas fa-paper-plane"></i></button>
                                                <button class="btn-icon" onclick="ProductsPage.explainAction('delete')"><i class="fas fa-trash"></i></button>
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
        const rows = document.querySelectorAll('.product-row');
        rows.forEach(row => {
            const name = row.dataset.name || '';
            row.style.display = name.includes(query) ? '' : 'none';
        });
    },

    explainImport(type) {
        const info = {
            manual: {
                title: 'הוספת מוצר ידנית',
                body: `<p>הוספת מוצר חדש ישירות למערכת עם כל הפרטים:</p>
                <ul>
                    <li>שם המוצר ומק"ט</li>
                    <li>מחיר ומלאי</li>
                    <li>קטגוריה ותיאור</li>
                    <li>תמונת מוצר</li>
                </ul>
                <div class="feature-highlight">
                    <strong>שימוש:</strong> מתאים להוספת מוצרים בודדים או מוצרים מיוחדים שלא קיימים במערכת ה-ERP.
                </div>`
            },
            excel: {
                title: 'ייבוא מוצרים מ-Excel',
                body: `<p>העלאת קובץ Excel עם רשימת מוצרים - המערכת מזהה אוטומטית את העמודות.</p>
                <div class="feature-highlight">
                    <strong>תבנית חכמה:</strong> ניתן להוריד תבנית Excel מוכנה, למלא את הנתונים ולייבא. המערכת מזהה כפילויות ומעדכנת מוצרים קיימים.
                </div>
                <ul>
                    <li>תמיכה בפורמטים: XLS, XLSX, CSV</li>
                    <li>זיהוי אוטומטי של עמודות</li>
                    <li>דוח שגיאות מפורט</li>
                    <li>ייבוא עד 10,000 מוצרים בפעם</li>
                </ul>`
            },
            priority: {
                title: 'חיבור ל-Priority',
                body: `<p>סנכרון אוטומטי של מוצרים ממערכת Priority.</p>
                <div class="feature-highlight">
                    <strong>סנכרון דו-כיווני:</strong> המוצרים מתעדכנים אוטומטית כל שעה. שינויים במחירים ובמלאי ב-Priority משתקפים מיד במערכת.
                </div>
                <ul>
                    <li>חיבור מאובטח דרך Priority API</li>
                    <li>סנכרון מחירים ומלאי בזמן אמת</li>
                    <li>מיפוי שדות מותאם אישית</li>
                    <li>לוג שינויים ועדכונים</li>
                </ul>`
            },
            sap: {
                title: 'חיבור ל-SAP',
                body: `<p>אינטגרציה מלאה עם מערכת SAP Business One / SAP B1.</p>
                <div class="feature-highlight">
                    <strong>ממשק מאובטח:</strong> חיבור ישיר דרך SAP Service Layer API עם אימות מלא.
                </div>
                <ul>
                    <li>סנכרון קטלוג מוצרים</li>
                    <li>עדכון מלאי ומחירים</li>
                    <li>ניהול הזמנות הדדי</li>
                </ul>`
            },
            other: {
                title: 'API מותאם אישית',
                body: `<p>חיבור לכל מערכת באמצעות API מותאם:</p>
                <div class="feature-highlight">
                    <strong>גמישות מלאה:</strong> המערכת תומכת בחיבור לכל מערכת שחושפת REST API - Hashavshevet, Rivhit, ועוד.
                </div>
                <ul>
                    <li>REST API עם תיעוד מלא</li>
                    <li>Webhooks לעדכונים בזמן אמת</li>
                    <li>SDK זמין ב-Python, Node.js, PHP</li>
                    <li>תמיכה טכנית מלאה באינטגרציה</li>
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
            edit: { title: 'עריכת מוצר', body: '<p>עריכת פרטי המוצר - שם, מחיר, מלאי, תיאור ותמונה.</p><div class="feature-highlight">שינויים נשמרים מיד ומסונכרנים עם מערכת ה-ERP.</div>' },
            promote: { title: 'שליחה לקידום', body: '<p>שליחת המוצר ללקוחות נבחרים דרך קמפיין חדש.</p><div class="feature-highlight">ניתן לבחור קבוצת לקוחות, ערוץ שליחה ותזמון.</div>' },
            delete: { title: 'מחיקת מוצר', body: '<p>הסרת המוצר מרשימת המוצרים הזמינים לקידום.</p><div class="feature-highlight">המוצר לא יימחק ממערכת ה-ERP, רק מהמערכת שלנו.</div>' },
        };
        const i = info[action];
        if (i) App.showModal(i.title, i.body);
    },

    explain(type) {
        const info = {
            filter: { title: 'סינון מוצרים', body: '<p>סינון לפי קטגוריה, טווח מחירים, מלאי ומקור ייבוא.</p><div class="feature-highlight">ניתן לשמור פילטרים מותאמים אישית לשימוש חוזר.</div>' },
            sort: { title: 'מיון מוצרים', body: '<p>מיון לפי שם, מחיר, מלאי, תאריך הוספה או ביצועי מכירות.</p>' },
        };
        const i = info[type];
        if (i) App.showModal(i.title, i.body);
    },
};
