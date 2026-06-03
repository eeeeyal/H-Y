const BotPage = {
    async render(container) {
        const data = await App.fetchAPI('/api/bot/config');

        container.innerHTML = `
            <div class="kpi-grid">
                <div class="kpi-card" onclick="BotPage.explain('conversations')">
                    <div class="kpi-icon green"><i class="fab fa-whatsapp"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${data.stats.conversations_today}</div>
                        <div class="kpi-label">שיחות היום</div>
                    </div>
                </div>
                <div class="kpi-card" onclick="BotPage.explain('autoReplies')">
                    <div class="kpi-icon blue"><i class="fas fa-robot"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${data.stats.auto_replies_today}</div>
                        <div class="kpi-label">תגובות אוטומטיות</div>
                    </div>
                </div>
                <div class="kpi-card" onclick="BotPage.explain('botOrders')">
                    <div class="kpi-icon orange"><i class="fas fa-shopping-cart"></i></div>
                    <div class="kpi-content">
                        <div class="kpi-value">${data.stats.orders_via_bot}</div>
                        <div class="kpi-label">הזמנות דרך הבוט</div>
                    </div>
                </div>
            </div>

            <div class="grid-2">
                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-cog" style="color:var(--primary);margin-left:8px"></i>הגדרות בוט</h3>
                        <span class="badge badge-success"><i class="fas fa-circle" style="font-size:8px;margin-left:4px"></i> ${data.status}</span>
                    </div>
                    <div class="card-body">
                        <div class="form-group">
                            <label class="form-label">שם העסק</label>
                            <input class="form-input" value="${data.business_name}" onclick="BotPage.explain('config')" readonly>
                        </div>
                        <div class="form-group">
                            <label class="form-label">מספר טלפון</label>
                            <input class="form-input" value="${data.phone}" dir="ltr" style="text-align:right" onclick="BotPage.explain('config')" readonly>
                        </div>
                        <div class="form-group">
                            <label class="form-label">הודעת פתיחה</label>
                            <textarea class="form-textarea" onclick="BotPage.explain('welcome')" readonly>${data.welcome_message}</textarea>
                        </div>
                        <div class="form-group" style="display:flex;align-items:center;justify-content:space-between">
                            <label class="form-label" style="margin-bottom:0">תגובה אוטומטית</label>
                            <label class="toggle-switch" onclick="BotPage.explain('autoReply')">
                                <input type="checkbox" ${data.auto_reply ? 'checked' : ''}>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <button class="btn btn-primary" style="width:100%" onclick="BotPage.explain('saveConfig')">
                            <i class="fas fa-save"></i> שמור הגדרות
                        </button>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-project-diagram" style="color:var(--primary);margin-left:8px"></i>תהליכי בוט (Flows)</h3>
                        <button class="btn btn-primary btn-sm" onclick="BotPage.explain('addFlow')">
                            <i class="fas fa-plus"></i> הוסף Flow
                        </button>
                    </div>
                    <div class="card-body">
                        ${data.flows.map((flow, i) => `
                            <div class="flow-item" onclick="BotPage.explainFlow('${flow.name}')" style="cursor:pointer">
                                <div class="flow-number">${i + 1}</div>
                                <div class="flow-info">
                                    <div class="flow-name">${flow.name}</div>
                                    <div class="flow-trigger">טריגר: ${flow.trigger}</div>
                                </div>
                                <label class="toggle-switch" onclick="event.stopPropagation(); BotPage.explain('toggleFlow')">
                                    <input type="checkbox" ${flow.active ? 'checked' : ''}>
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="card" style="margin-top:24px">
                <div class="card-header">
                    <h3><i class="fas fa-comments" style="color:var(--primary);margin-left:8px"></i>תצוגה מקדימה של שיחה</h3>
                    <button class="btn btn-outline btn-sm" onclick="BotPage.explain('preview')">
                        <i class="fas fa-info-circle"></i> מידע
                    </button>
                </div>
                <div class="card-body">
                    <div style="max-width:380px;margin:0 auto;background:#e5ddd5;border-radius:16px;padding:20px;min-height:360px">
                        <div style="display:flex;flex-direction:column;gap:10px">
                            ${this.renderChatBubble('received', data.welcome_message)}
                            ${this.renderChatBubble('sent', 'מוצרים')}
                            ${this.renderChatBubble('received', '📺 הנה המוצרים החמים שלנו:\n\n1. טלוויזיה Samsung 55" QLED - ₪3,490\n2. שואב רובוטי iRobot - ₪1,890\n3. מזגן Electra 1.5 כ"ס - ₪3,290\n\nשלח מספר לפרטים!')}
                            ${this.renderChatBubble('sent', '1')}
                            ${this.renderChatBubble('received', '✅ בחירה מעולה! טלוויזיה Samsung 55" QLED 4K\n💰 מחיר: ₪3,490\n📦 במלאי: 45 יחידות\n\nכמה יחידות להזמין? (שלח מספר)')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderChatBubble(type, text) {
        const isReceived = type === 'received';
        const bg = isReceived ? '#fff' : '#dcf8c6';
        const align = isReceived ? 'flex-start' : 'flex-end';
        return `
            <div style="display:flex;justify-content:${align}">
                <div style="background:${bg};padding:10px 14px;border-radius:12px;max-width:85%;font-size:13px;line-height:1.6;white-space:pre-line;box-shadow:0 1px 1px rgba(0,0,0,.08)">
                    ${text}
                </div>
            </div>
        `;
    },

    explain(type) {
        const info = {
            conversations: { title: 'שיחות היום', body: '<p>מספר השיחות שהבוט ניהל היום עם לקוחות.</p><div class="feature-highlight">כל שיחה כוללת את כל ההודעות בין הלקוח לבוט מרגע הפתיחה ועד הסגירה.</div>' },
            autoReplies: { title: 'תגובות אוטומטיות', body: '<p>מספר ההודעות שהבוט שלח אוטומטית בתגובה ללקוחות.</p><div class="feature-highlight">הבוט מגיב באופן אוטומטי לפי ה-Flows שהוגדרו - מציג מוצרים, מקבל הזמנות ועונה על שאלות.</div>' },
            botOrders: { title: 'הזמנות דרך הבוט', body: '<p>הזמנות שנוצרו ישירות דרך שיחת וואטסאפ עם הבוט.</p><div class="feature-highlight">הלקוח יכול להזמין מוצרים ישירות דרך הצ\'אט - ללא צורך באתר או טלפון.</div>' },
            config: { title: 'הגדרות בוט', body: '<p>הגדרות בסיסיות של הבוט:</p><ul><li>שם העסק שמוצג ללקוחות</li><li>מספר הטלפון של הוואטסאפ העסקי</li><li>חיבור ל-WhatsApp Business API</li></ul>' },
            welcome: { title: 'הודעת פתיחה', body: '<p>ההודעה שנשלחת אוטומטית ללקוח חדש שפונה לראשונה.</p><div class="feature-highlight">ניתן להתאים אישית עם שם הלקוח, אימוג\'ים וכפתורי פעולה.</div>' },
            autoReply: { title: 'תגובה אוטומטית', body: '<p>כאשר מופעל, הבוט מגיב אוטומטית לכל הודעה נכנסת לפי הכללים שהוגדרו ב-Flows.</p><div class="feature-highlight">ניתן לכבות זמנית - למשל בשעות שסוכן אנושי זמין.</div>' },
            saveConfig: { title: 'שמירת הגדרות', body: '<p>שמירת כל ההגדרות שעודכנו.</p><div class="feature-highlight">זהו דמו - במערכת האמיתית ההגדרות נשמרות ומשפיעות מיד על הבוט.</div>' },
            addFlow: { title: 'הוספת Flow חדש', body: '<p>יצירת תהליך אוטומטי חדש לבוט:</p><div class="feature-highlight"><strong>Flow Builder:</strong> ממשק גרפי לבניית תהליכים - הגדרת טריגר, תגובות, תנאים ופעולות.</div><ul><li>טריגר: מילה, ביטוי או פעולה</li><li>תגובה: טקסט, תמונה, כפתורים</li><li>פעולה: הזמנה, העברה לסוכן, שמירת נתון</li></ul>' },
            toggleFlow: { title: 'הפעלה/כיבוי Flow', body: '<p>ניתן להפעיל ולכבות כל Flow בנפרד.</p><div class="feature-highlight">שימושי לקמפיינים זמניים או בדיקות.</div>' },
            preview: { title: 'תצוגה מקדימה', body: '<p>כאן ניתן לראות איך השיחה נראית מצד הלקוח.</p><div class="feature-highlight"><strong>סימולציה מלאה:</strong> במערכת האמיתית ניתן לבדוק את כל ה-Flows בסביבת בדיקה לפני שמפעילים.</div>' },
        };
        const i = info[type];
        if (i) App.showModal(i.title, i.body);
    },

    explainFlow(name) {
        const flows = {
            'ברכת פתיחה': 'הודעת ברוכים הבאים שנשלחת ללקוח בפעם הראשונה שהוא פונה. כוללת הצגת העסק ותפריט אפשרויות.',
            'קטלוג מוצרים': 'כשהלקוח שולח את המילה "מוצרים", הבוט מציג את המוצרים החמים/רלוונטיים עם מחירים ותמונות.',
            'ביצוע הזמנה': 'תהליך הזמנה אינטראקטיבי - הלקוח בוחר מוצר, כמות, ומאשר. ההזמנה נשמרת אוטומטית במערכת.',
            'מעקב הזמנה': 'הלקוח יכול לבדוק סטטוס הזמנה קיימת. הבוט מחפש לפי מספר הזמנה או טלפון.',
            'שירות לקוחות': 'תגובה לשאלות נפוצות. אם הבוט לא מצליח לענות - מעביר אוטומטית לסוכן אנושי.',
        };
        App.showModal(`Flow: ${name}`, `<p>${flows[name] || 'Flow מותאם אישית.'}</p><div class="feature-highlight"><strong>Flow Builder:</strong> ניתן לערוך את התהליך בממשק גרפי אינטואיטיבי עם drag & drop.</div>`);
    },
};
