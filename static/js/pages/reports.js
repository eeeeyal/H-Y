const ReportsPage = {
    async render(container) {
        const data = await App.fetchAPI('/api/reports/summary');

        container.innerHTML = `
            <div class="action-bar" style="margin-bottom:24px">
                <button class="btn btn-outline" onclick="ReportsPage.explain('dateRange')">
                    <i class="fas fa-calendar"></i> ${data.period}
                </button>
                <button class="btn btn-outline" onclick="ReportsPage.explain('export')">
                    <i class="fas fa-download"></i> ייצוא דוח
                </button>
                <button class="btn btn-outline" onclick="ReportsPage.explain('autoReport')">
                    <i class="fas fa-envelope"></i> דוח יומי אוטומטי
                </button>
            </div>

            <div class="grid-2">
                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-trophy" style="color:var(--warning);margin-left:8px"></i>מוצרים מובילים</h3>
                        <button class="btn-icon" onclick="ReportsPage.explain('topProducts')"><i class="fas fa-info-circle"></i></button>
                    </div>
                    <div class="card-body">
                        <ul class="rank-list">
                            ${data.top_products.map((p, i) => `
                                <li class="rank-item">
                                    <span class="rank-num">${i + 1}</span>
                                    <span class="rank-name">${p.name}</span>
                                    <span class="rank-value">${p.orders} הזמנות</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-star" style="color:var(--warning);margin-left:8px"></i>לקוחות מובילים</h3>
                        <button class="btn-icon" onclick="ReportsPage.explain('topCustomers')"><i class="fas fa-info-circle"></i></button>
                    </div>
                    <div class="card-body">
                        <ul class="rank-list">
                            ${data.top_customers.map((c, i) => `
                                <li class="rank-item">
                                    <span class="rank-num">${i + 1}</span>
                                    <span class="rank-name">${c.name}</span>
                                    <span class="rank-value">${App.formatCurrency(c.total)}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>

            <div class="grid-2" style="margin-top:24px">
                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-user-tie" style="color:var(--primary);margin-left:8px"></i>ביצועי סוכנים</h3>
                        <button class="btn-icon" onclick="ReportsPage.explain('agents')"><i class="fas fa-info-circle"></i></button>
                    </div>
                    <div class="card-body">
                        <div class="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>סוכן</th>
                                        <th>נשלחו</th>
                                        <th>הזמנות</th>
                                        <th>הכנסות</th>
                                        <th>המרה</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${data.agent_performance.map(a => `
                                        <tr>
                                            <td style="font-weight:600">${a.name}</td>
                                            <td>${App.formatNumber(a.sent)}</td>
                                            <td>${a.orders}</td>
                                            <td>${App.formatCurrency(a.revenue)}</td>
                                            <td>
                                                <span class="badge badge-success">${((a.orders / a.sent) * 100).toFixed(1)}%</span>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <h3><i class="fas fa-clock" style="color:var(--primary);margin-left:8px"></i>התפלגות שליחות לפי שעה</h3>
                        <button class="btn-icon" onclick="ReportsPage.explain('hourly')"><i class="fas fa-info-circle"></i></button>
                    </div>
                    <div class="card-body">
                        <div class="chart-container"><canvas id="hourlyChart"></canvas></div>
                    </div>
                </div>
            </div>
        `;

        this.initHourlyChart(data.hourly_distribution);
    },

    initHourlyChart(hourlyData) {
        const ctx = document.getElementById('hourlyChart');
        if (!ctx) return;
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: hourlyData.map(h => h.hour),
                datasets: [{
                    label: 'הודעות שנשלחו',
                    data: hourlyData.map(h => h.sent),
                    backgroundColor: 'rgba(37,99,235,.7)',
                    borderColor: '#2563eb',
                    borderWidth: 1,
                    borderRadius: 6,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                    x: { grid: { display: false } }
                }
            }
        });
    },

    explain(type) {
        const info = {
            dateRange: {
                title: 'בחירת תקופה',
                body: `<p>ניתן לבחור את תקופת הדוח:</p>
                <ul>
                    <li>היום</li>
                    <li>השבוע</li>
                    <li>החודש</li>
                    <li>טווח תאריכים מותאם</li>
                </ul>
                <div class="feature-highlight">כל הנתונים בדוח מתעדכנים בזמן אמת בהתאם לתקופה שנבחרה.</div>`
            },
            export: {
                title: 'ייצוא דוח',
                body: `<p>ייצוא הדוח המלא:</p>
                <ul>
                    <li>PDF - דוח מעוצב להדפסה</li>
                    <li>Excel - נתונים גולמיים לעיבוד</li>
                    <li>Google Sheets - סנכרון אוטומטי</li>
                </ul>
                <div class="feature-highlight">ניתן לתזמן ייצוא אוטומטי יומי/שבועי לאימייל.</div>`
            },
            autoReport: {
                title: 'דוח יומי אוטומטי',
                body: `<p>המערכת שולחת דוח מסכם יומי אוטומטית:</p>
                <div class="feature-highlight">
                    <strong>כל בוקר ב-08:00</strong> מתקבל דוח למייל/וואטסאפ הכולל:
                    <ul>
                        <li>סיכום הודעות שנשלחו ונפתחו</li>
                        <li>הזמנות והכנסות</li>
                        <li>ביצועי סוכנים</li>
                        <li>מוצרים ולקוחות מובילים</li>
                    </ul>
                </div>`
            },
            topProducts: {
                title: 'מוצרים מובילים',
                body: '<p>המוצרים שהניבו הכי הרבה הזמנות בתקופה שנבחרה.</p><div class="feature-highlight">המערכת מנתחת אילו מוצרים עובדים הכי טוב בכל ערוץ ובכל קבוצת לקוחות.</div>'
            },
            topCustomers: {
                title: 'לקוחות מובילים',
                body: '<p>הלקוחות עם הכי הרבה הזמנות ומחזור בתקופה.</p><div class="feature-highlight">ניתן לזהות לקוחות VIP חדשים ולהעביר אותם לקבוצה מתאימה.</div>'
            },
            agents: {
                title: 'ביצועי סוכנים',
                body: `<p>מעקב אחר ביצועי כל סוכן מכירות:</p>
                <ul>
                    <li>כמה הודעות שלח</li>
                    <li>כמה הזמנות נוצרו</li>
                    <li>אחוז המרה</li>
                    <li>סך הכנסות</li>
                </ul>
                <div class="feature-highlight">הנהלה יכולה לראות ביצועים בזמן אמת ולזהות סוכנים שצריכים תמיכה.</div>`
            },
            hourly: {
                title: 'התפלגות לפי שעה',
                body: '<p>מתי נשלחו הכי הרבה הודעות במהלך היום.</p><div class="feature-highlight"><strong>אופטימיזציה:</strong> המערכת ממליצה על השעות האופטימליות לשליחה בהתבסס על נתוני פתיחה היסטוריים.</div>'
            },
        };
        const i = info[type];
        if (i) App.showModal(i.title, i.body);
    },
};
