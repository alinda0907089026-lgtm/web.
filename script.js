document.addEventListener('DOMContentLoaded', () => {

    // 1. 手機版漢堡選單
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
        document.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('open'));
        });
    }

    // 2. 價格與關鍵字篩選器
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const searchInput = document.getElementById('searchInput');

    let currentFilter = 'all';
    let currentSearchTerm = '';

    const updateProductFilter = () => {
        productCards.forEach(card => {
            const price = parseInt(card.getAttribute('data-price'), 10);
            const title = card.querySelector('.product-title')?.textContent.toLowerCase() || '';

            let matchPrice = false;
            if (currentFilter === 'all') matchPrice = true;
            else if (currentFilter === 'under100' && price < 100) matchPrice = true;
            else if (currentFilter === '100to300' && price >= 100 && price <= 300) matchPrice = true;
            else if (currentFilter === 'above300' && price > 300) matchPrice = true;

            const matchSearch = title.includes(currentSearchTerm);

            if (matchPrice && matchSearch) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            updateProductFilter();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchTerm = e.target.value.toLowerCase().trim();
            updateProductFilter();
        });
    }

    // 3. Modal 表單控制
    const exchangeModal = document.getElementById('exchangeModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const openBtns = [
        document.getElementById('openModalNavBtn'),
        document.getElementById('openModalHeroBtn'),
        document.getElementById('mobileCtaBtn')
    ];

    const openModal = () => exchangeModal?.classList.add('active');
    const closeModal = () => exchangeModal?.classList.remove('active');

    openBtns.forEach(btn => {
        if (btn) btn.addEventListener('click', openModal);
    });

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (exchangeModal) {
        exchangeModal.addEventListener('click', (e) => {
            if (e.target === exchangeModal) closeModal();
        });
    }

    // 4. Toast 通知與表單提交
    const toast = document.getElementById('toastNotification');
    window.showToast = (msg) => {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    };

    const exchangeForm = document.getElementById('exchangeForm');
    if (exchangeForm) {
        exchangeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeModal();
            showToast('✨ 登記成功！店員將於 24 小時內聯絡您對接交換！');
            exchangeForm.reset();
        });
    }

    // 5. 複製門市地址
    const copyAddressBtn = document.getElementById('copyAddressBtn');
    if (copyAddressBtn) {
        copyAddressBtn.addEventListener('click', () => {
            navigator.clipboard.writeText('台中市西區星光街88號').then(() => {
                showToast('📋 已將門市地址（台中市西區星光街88號）複製到剪貼簿！');
            });
        });
    }

    // 6. 手風琴展折疊 (Accordion)
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // 7. ScrollSpy 導覽高亮
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPos = window.scrollY + 180;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

});
