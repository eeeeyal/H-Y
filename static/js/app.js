const App = {
    currentRoute: null,

    init() {
        this.bindNavigation();
        this.bindModal();
        this.bindMenuToggle();
        window.addEventListener('hashchange', () => this.navigate());
        this.navigate();
    },

    navigate() {
        const hash = window.location.hash || '#/dashboard';
        const route = hash.replace('#/', '') || 'dashboard';

        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.route === route);
        });

        const titles = {
            dashboard: 'לוח בקרה',
            products: 'ניהול מוצרים',
            customers: 'ניהול לקוחות',
            campaigns: 'קמפיינים ושליחה',
            bot: 'בוט וואטסאפ',
            reports: 'דוחות וניתוח',
        };
        document.getElementById('pageTitle').textContent = titles[route] || 'לוח בקרה';

        this.currentRoute = route;
        this.loadPage(route);

        const sidebar = document.getElementById('sidebar');
        sidebar.classList.remove('open');
    },

    loadPage(route) {
        const contentArea = document.getElementById('contentArea');
        contentArea.innerHTML = '<div style="text-align:center;padding:60px"><i class="fas fa-spinner fa-spin" style="font-size:32px;color:var(--primary)"></i></div>';

        const pages = { dashboard: DashboardPage, products: ProductsPage, customers: CustomersPage, campaigns: CampaignsPage, bot: BotPage, reports: ReportsPage };
        const page = pages[route];
        if (page) {
            setTimeout(() => {
                contentArea.innerHTML = '';
                contentArea.className = 'content-area fade-in';
                page.render(contentArea);
            }, 300);
        }
    },

    bindNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const route = item.dataset.route;
                if (route) {
                    window.location.hash = `#/${route}`;
                }
            });
        });
    },

    bindModal() {
        const overlay = document.getElementById('modalOverlay');
        const closeBtn = document.getElementById('modalClose');
        const okBtn = document.getElementById('modalOk');
        const close = () => overlay.classList.remove('show');
        closeBtn.addEventListener('click', close);
        okBtn.addEventListener('click', close);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    },

    bindMenuToggle() {
        const toggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    },

    showModal(title, bodyHtml) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = bodyHtml;
        document.getElementById('modalOverlay').classList.add('show');
    },

    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="fas ${type === 'info' ? 'fa-info-circle' : 'fa-check-circle'}"></i><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
    },

    async fetchAPI(url) {
        const res = await fetch(url);
        return res.json();
    },

    formatNumber(num) {
        return num.toLocaleString('he-IL');
    },

    formatCurrency(num) {
        return '₪' + num.toLocaleString('he-IL', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
