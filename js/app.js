/**
 * KUNDALINI YOGA & SELF-BUILDING WEB APP ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initAdSenseToggle();
  initChakraInteractive();
  initBreathworkTimer();
  initCartAndPaymentModal();
  initCommunityFeed();
  initAccordion();
});

/* ==========================================================================
   1. MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      toggleBtn.innerHTML = navMenu.classList.contains('open') ? '✕' : '☰';
    });
  }
}

/* ==========================================================================
   2. ADSENSE LIVE DEMO PREVIEW TOGGLE
   ========================================================================== */
function initAdSenseToggle() {
  const toggleCheckbox = document.getElementById('adsense-toggle-input');
  const adSlots = document.querySelectorAll('.adsense-slot');

  if (!toggleCheckbox) return;

  const demoAdsContent = [
    {
      title: "Natural Organic Yoga Mats & Bolsters",
      desc: "Eco-friendly cork & natural rubber mats. 20% Off Spiritual Practice Set.",
      img: "images/hero.jpg"
    },
    {
      title: "432Hz Healing Sound Frequency App",
      desc: "Download Kundalini Meditation & Gong Soundscape Tracks Today.",
      img: "images/course.jpg"
    },
    {
      title: "Ayurvedic Sattvic Herbal Teas",
      desc: "Pure Organic Ashwagandha & Turmeric Blends for Energy Alignment.",
      img: "images/nutrition.jpg"
    }
  ];

  function updateAdSenseState() {
    const isLiveDemo = toggleCheckbox.checked;
    adSlots.forEach((slot, index) => {
      const placeholder = slot.querySelector('.adsense-placeholder');
      const demoCard = slot.querySelector('.ads-demo-card');

      if (isLiveDemo) {
        const adData = demoAdsContent[index % demoAdsContent.length];
        if (!demoCard) {
          const cardHtml = `
            <div class="ads-demo-card">
              <img src="${adData.img}" alt="Sponsored Ad">
              <div class="ads-demo-info">
                <h5><span class="ads-demo-badge">Ad</span> ${adData.title}</h5>
                <p>${adData.desc}</p>
              </div>
            </div>
          `;
          placeholder.style.display = 'none';
          slot.insertAdjacentHTML('beforeend', cardHtml);
        }
      } else {
        if (demoCard) demoCard.remove();
        placeholder.style.display = 'flex';
      }
    });
  }

  toggleCheckbox.addEventListener('change', updateAdSenseState);
}

/* ==========================================================================
   3. INTERACTIVE 7 CHAKRA INSPECTOR
   ========================================================================== */
const CHAKRA_DATA = {
  root: {
    name: "Muladhara (Root Chakra)",
    element: "Earth",
    color: "#ff3b30",
    sound: "LAM",
    location: "Base of Spine",
    focus: "Grounding, Survival, Security, Physical Foundation",
    description: "Muladhara anchors your spiritual energy into the Earth. In Kundalini Yoga, awakening the Root Chakra creates a solid foundation for serpent energy to ascend safely without anxiety or ungroundedness."
  },
  sacral: {
    name: "Svadhishthana (Sacral Chakra)",
    element: "Water",
    color: "#ff9500",
    sound: "VAM",
    location: "Lower Abdomen",
    focus: "Creativity, Passion, Emotional Balance, Fluidity",
    description: "Svadhishthana governs creative vital force and emotional resilience. Balancing this center unlocks innate joy and authentic self-expression."
  },
  solar: {
    name: "Manipura (Solar Plexus Chakra)",
    element: "Fire",
    color: "#ffcc00",
    sound: "RAM",
    location: "Navel Center",
    focus: "Willpower, Self-Building, Discipline, Internal Heat",
    description: "Manipura is your inner furnace. Kundalini Pranayama (Breath of Fire) directly activates Manipura, cultivating unwavering confidence, stamina, and personal mastery."
  },
  heart: {
    name: "Anahata (Heart Chakra)",
    element: "Air",
    color: "#34c759",
    sound: "YAM",
    location: "Center of Chest",
    focus: "Unconditional Love, Compassion, Forgiveness, Harmony",
    description: "Anahata bridges the physical chakras with spiritual consciousness. Opening the Heart center transmutes ego into universal compassion and profound peace."
  },
  throat: {
    name: "Vishuddha (Throat Chakra)",
    element: "Ether / Space",
    color: "#5ac8fa",
    sound: "HAM",
    location: "Throat Center",
    focus: "Truth, Conscious Communication, Sound Vibration",
    description: "Vishuddha governs the power of the spoken word and sacred Naad Yoga mantras. Speaking your highest truth aligns your personal reality with divine flow."
  },
  thirdEye: {
    name: "Ajna (Third Eye Chakra)",
    element: "Light",
    color: "#5856d6",
    sound: "OM",
    location: "Between Eyebrows",
    focus: "Intuition, Inner Vision, Clarity, Higher Perception",
    description: "Ajna is the seat of intuition and neutral mind. When Kundalini energy reaches Ajna, dualistic thinking dissolves into wisdom and crystal clarity."
  },
  crown: {
    name: "Sahasrara (Crown Chakra)",
    element: "Cosmic Consciousness",
    color: "#af52de",
    sound: "SILENCE / AUM",
    location: "Top of Head",
    focus: "Unity, Divine Connection, Awakening, Transcendence",
    description: "Sahasrara represents 1,000-petaled lotus flowering at the summit of your being. When Kundalini unites with Sahasrara, oneness with pure consciousness is experienced."
  }
};

function initChakraInteractive() {
  const chakraItems = document.querySelectorAll('.chakra-item');
  const detailsBox = document.getElementById('chakra-detail-box');

  if (!chakraItems.length || !detailsBox) return;

  chakraItems.forEach(item => {
    item.addEventListener('click', () => {
      chakraItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const chakraKey = item.getAttribute('data-chakra');
      const data = CHAKRA_DATA[chakraKey];

      if (data) {
        detailsBox.innerHTML = `
          <div style="border-left: 4px solid ${data.color}; padding-left: 1.25rem;">
            <h3 style="color: ${data.color}; margin-bottom: 0.5rem;">${data.name}</h3>
            <p><strong>Location:</strong> ${data.location} | <strong>Seed Mantra:</strong> <span style="background: rgba(255,255,255,0.15); padding: 0.2rem 0.6rem; border-radius: 4px; color: #ffd700;">${data.sound}</span></p>
            <p><strong>Core Element:</strong> ${data.element} | <strong>Focus:</strong> ${data.focus}</p>
            <p style="margin-top: 1rem; line-height: 1.7; color: rgba(255,255,255,0.9);">${data.description}</p>
          </div>
        `;
      }
    });
  });
}

/* ==========================================================================
   4. PRANAYAMA BREATHWORK TIMER ENGINE
   ========================================================================== */
let breathInterval = null;
let audioCtx = null;

function playTonalTone(freq = 432, duration = 0.5) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.log("Audio not enabled on click yet", e);
  }
}

function initBreathworkTimer() {
  const circle = document.getElementById('breath-circle');
  const phaseText = document.getElementById('breath-phase');
  const timerCount = document.getElementById('breath-count');
  const startBtn = document.getElementById('btn-start-breath');
  const resetBtn = document.getElementById('btn-reset-breath');

  if (!circle || !startBtn) return;

  let isRunning = false;
  let cycleSeconds = 0;
  let phaseIndex = 0; // 0: Inhale (4s), 1: Hold (4s), 2: Exhale (4s), 3: Hold (4s)
  const phases = [
    { name: 'INHALE', class: 'inhale', duration: 4, freq: 528 },
    { name: 'HOLD', class: 'hold', duration: 4, freq: 639 },
    { name: 'EXHALE', class: 'exhale', duration: 4, freq: 432 },
    { name: 'HOLD', class: 'hold', duration: 4, freq: 396 }
  ];

  function runBreathStep() {
    const currentPhase = phases[phaseIndex];
    phaseText.textContent = currentPhase.name;
    circle.className = `breath-circle ${currentPhase.class}`;
    timerCount.textContent = currentPhase.duration - cycleSeconds;

    playTonalTone(currentPhase.freq, 0.4);

    cycleSeconds++;
    if (cycleSeconds >= currentPhase.duration) {
      cycleSeconds = 0;
      phaseIndex = (phaseIndex + 1) % phases.length;
    }
  }

  startBtn.addEventListener('click', () => {
    if (isRunning) {
      clearInterval(breathInterval);
      isRunning = false;
      startBtn.textContent = '▶ START BREATHWORK';
      phaseText.textContent = 'PAUSED';
    } else {
      isRunning = true;
      startBtn.textContent = '⏸ PAUSE';
      runBreathStep();
      breathInterval = setInterval(runBreathStep, 1000);
    }
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(breathInterval);
    isRunning = false;
    cycleSeconds = 0;
    phaseIndex = 0;
    circle.className = 'breath-circle';
    phaseText.textContent = 'READY';
    timerCount.textContent = '4';
    startBtn.textContent = '▶ START BREATHWORK';
  });
}

/* ==========================================================================
   5. SHOPPING CART & INTEGRATED PAYMENT GATEWAY MODAL
   ========================================================================== */
let cartItems = [
  { id: 'c1', name: 'Kundalini Energy Awakening Masterclass', price: 97.00, qty: 1 }
];

function initCartAndPaymentModal() {
  const modalOverlay = document.getElementById('checkout-modal');
  const btnCloseModal = document.querySelector('.btn-close-modal');
  const btnCartTriggers = document.querySelectorAll('.btn-open-cart');
  const cartBadge = document.querySelector('.cart-badge');
  const checkoutForm = document.getElementById('checkout-payment-form');
  const paymentTabs = document.querySelectorAll('.payment-tab');
  const paymentTabContents = document.querySelectorAll('.payment-tab-content');

  // Add to cart buttons
  const addToCartBtns = document.querySelectorAll('.btn-add-to-cart');
  addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price'));

      const existing = cartItems.find(item => item.id === id);
      if (existing) {
        existing.qty++;
      } else {
        cartItems.push({ id, name, price, qty: 1 });
      }

      updateCartUI();
      openModal();
    });
  });

  function updateCartUI() {
    const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) cartBadge.textContent = totalQty;

    const summaryBox = document.getElementById('cart-summary-items');
    const totalEl = document.getElementById('checkout-total-price');

    if (summaryBox) {
      let subtotal = 0;
      summaryBox.innerHTML = cartItems.map(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        return `
          <div class="summary-row">
            <span>${item.name} (x${item.qty})</span>
            <strong>$${itemTotal.toFixed(2)}</strong>
          </div>
        `;
      }).join('');

      if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
    }
  }

  function openModal() {
    updateCartUI();
    if (modalOverlay) modalOverlay.classList.add('active');
  }

  function closeModal() {
    if (modalOverlay) modalOverlay.classList.remove('active');
  }

  btnCartTriggers.forEach(b => b.addEventListener('click', openModal));
  if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);

  // Tab Switching
  paymentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      paymentTabs.forEach(t => t.classList.remove('active'));
      paymentTabContents.forEach(c => c.style.display = 'none');

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.style.display = 'block';
    });
  });

  // Handle Form Submission / Payment Simulation
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = checkoutForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '⚡ Processing Payment...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        const modalBody = document.querySelector('.modal-body');
        modalBody.innerHTML = `
          <div style="text-align: center; padding: 2rem 1rem;">
            <div style="font-size: 4rem; color: #34c759; margin-bottom: 1rem;">✓</div>
            <h2 style="color: var(--color-primary); margin-bottom: 0.5rem;">Payment Successful!</h2>
            <p style="color: var(--color-text-muted);">Thank you for starting your Kundalini Self-Building journey.</p>
            <div style="background: #f8f9fa; border: 1px dashed #ccc; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; text-align: left;">
              <p><strong>Order ID:</strong> #KUN-${Math.floor(100000 + Math.random() * 900000)}</p>
              <p><strong>Payment Method:</strong> Verified Checkout</p>
              <p><strong>Access Link:</strong> Sent to your email address</p>
            </div>
            <button class="btn btn-primary" onclick="location.reload()">Return to Site</button>
          </div>
        `;
      }, 2000);
    });
  }
}

/* ==========================================================================
   6. FANPAGE COMMUNITY FEED
   ========================================================================== */
function initCommunityFeed() {
  const form = document.getElementById('community-post-form');
  const feed = document.getElementById('community-feed');

  if (!form || !feed) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('post-name');
    const msgInput = document.getElementById('post-message');

    if (!nameInput.value || !msgInput.value) return;

    const initial = nameInput.value.charAt(0).toUpperCase();
    const postHtml = `
      <div class="forum-post" style="animation: modalSlideUp 0.3s ease;">
        <div class="forum-author">
          <div class="avatar">${initial}</div>
          <div>
            <strong>${nameInput.value}</strong>
            <div style="font-size: 0.75rem; color: #888;">Just now • Kundalini Practitioner</div>
          </div>
        </div>
        <p style="margin: 0; color: #333;">${msgInput.value}</p>
      </div>
    `;

    feed.insertAdjacentHTML('afterbegin', postHtml);
    nameInput.value = '';
    msgInput.value = '';
  });
}

/* ==========================================================================
   7. ACCORDION FAQ
   ========================================================================== */
function initAccordion() {
  const accHeaders = document.querySelectorAll('.accordion-header');

  accHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const isOpen = body.style.display === 'block';

      document.querySelectorAll('.accordion-body').forEach(b => b.style.display = 'none');
      document.querySelectorAll('.accordion-header span').forEach(s => s.textContent = '+');

      if (!isOpen) {
        body.style.display = 'block';
        header.querySelector('span').textContent = '−';
      }
    });
  });
}
