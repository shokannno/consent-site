// ===== モバイルナビゲーション =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.classList.remove('is-active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== ヘッダーのスクロール時スタイル =====
const header = document.getElementById('header');
if (header) {
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ===== メニュータブ切り替え =====
const menuTabs = document.querySelectorAll('.menu-tab');
const menuLists = document.querySelectorAll('.menu-list');

menuTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const targetId = tab.dataset.target;

    menuTabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');

    menuLists.forEach((list) => {
      if (list.id === targetId) {
        list.classList.add('is-active');
        list.hidden = false;
      } else {
        list.classList.remove('is-active');
        list.hidden = true;
      }
    });
  });
});

// ===== 完了モーダル（予約・お問い合わせ共通） =====
const reserveModal = document.getElementById('reserveModal');
const modalClose = document.getElementById('modalClose');
const modalOk = document.getElementById('modalOk');
const reserveButtons = document.querySelectorAll('.js-reserve-btn');

let closeReserveModal = () => {};

if (reserveModal && modalClose && modalOk) {
  const openReserveModal = (e) => {
    if (e) e.preventDefault();
    reserveModal.classList.add('is-open');
    reserveModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  closeReserveModal = () => {
    reserveModal.classList.remove('is-open');
    reserveModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  reserveButtons.forEach((btn) => btn.addEventListener('click', openReserveModal));
  modalClose.addEventListener('click', closeReserveModal);
  modalOk.addEventListener('click', closeReserveModal);

  reserveModal.addEventListener('click', (e) => {
    if (e.target === reserveModal) closeReserveModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reserveModal.classList.contains('is-open')) {
      closeReserveModal();
    }
  });

  // ===== お問い合わせフォーム送信 =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const formError = document.getElementById('formError');

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      if (formError) formError.hidden = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = '送信中…';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(contactForm),
        });

        if (!response.ok) throw new Error('submit failed');

        openReserveModal();
        contactForm.reset();
      } catch (err) {
        if (formError) formError.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }
}

// ===== よくある質問（FAQ）アコーディオン =====
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  if (!question) return;
  question.addEventListener('click', () => {
    const isOpen = item.classList.toggle('is-open');
    question.setAttribute('aria-expanded', String(isOpen));
  });
});

// ===== 加盟店サロン エリア絞り込み =====
const filterTabs = document.querySelectorAll('.filter-tab');
const salonCards = document.querySelectorAll('.salon-card');

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.area;

    filterTabs.forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    salonCards.forEach((card) => {
      const show = target === 'all' || card.dataset.area === target;
      card.hidden = !show;
    });
  });
});
