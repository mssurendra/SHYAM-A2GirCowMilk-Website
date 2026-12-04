/**
 * SHYAM A2GirMilk — Smart AI Assistant (Custom FAQ Chatbot)
 * Vanilla ES6+ | No external dependencies | Fully offline
 * Brand: Heritage Luxury (Terracotta / Gold / Forest Green)
 */

(function () {
  'use strict';

  // ─── Brand Knowledge Base ────────────────────────────────────────────────────
  const KB = {
    products: {
      keywords: ['product', 'products', 'what do you sell', 'items', 'offer', 'range', 'catalog', 'available'],
      answer: `🌿 We offer <strong>3 pure A2 Gir Cow dairy products</strong>:<br><br>
        🥛 <strong>A2 Gir Cow Milk (Primary)</strong> — Pure, farm-fresh whole milk from indigenous Desi Gir cows (₹150/litre)<br><br>
        <strong>Also Available:</strong><br>
        🏺 <strong>Clay Matka Curd</strong> — Naturally set in traditional earthen clay pots<br>
        ✨ <strong>Pure A2 Bilona Ghee</strong> — Traditional bilona-churned pure ghee<br><br>
        All products are sourced from <em>100% indigenous Desi Gir cows</em> — no cross-breeds, no adulterants.`,
      quickReplies: ['Milk Price', 'Curd Price', 'Ghee Price', 'How to Order']
    },

    curd: {
      keywords: ['curd', 'dahi', 'matka', 'clay pot', 'yogurt', 'matka curd', 'clay matka', 'matka dahi'],
      answer: `🏺 <strong>Fresh Traditional A2 Gir Cow Curd (Clay Matka)</strong><br><br>
        Available under our <em>Also Available</em> traditional range — naturally set overnight in unglazed earthen clay pots using a traditional starter culture.<br><br>
        📦 <strong>Available Pack Sizes:</strong><br>
        • 250ml Matka — <strong>₹200</strong><br>
        • 500ml Matka — Ask us<br>
        • 1 Litre Matka — Ask us<br>
        • 2 Litre Matka — Ask us<br><br>
        🌡️ The porous clay regulates temperature naturally and imparts a beautiful earthy flavour!`,
      quickReplies: ['How to Order', 'Delivery Areas', 'Milk Price', 'What is A2 Milk?']
    },

    milk: {
      keywords: ['milk', 'dudh', 'a2 milk', 'gir cow milk', 'cow milk', 'doodh'],
      answer: `🥛 <strong>A2 Gir Cow Milk (Primary Offering)</strong><br><br>
        Pure, farm-fresh whole milk from our free-grazing indigenous Desi Gir cows.<br><br>
        💰 <strong>Price:</strong> <strong>₹150 / litre</strong> (Available in 1/2 Ltr &amp; 1 Ltr packs)<br><br>
        ✅ Only A2 beta-casein protein (no A1 protein)<br>
        ✅ No hormones, no artificial feed<br>
        ✅ Collected fresh daily in small batches`,
      quickReplies: ['How to Order', 'Delivery Areas', 'Curd Price', 'What is A2 Milk?']
    },

    ghee: {
      keywords: ['ghee', 'ghee price', 'bilona', 'clarified butter', 'a2 ghee'],
      answer: `✨ <strong>Pure A2 Gir Cow Bilona Ghee</strong><br><br>
        Made using the ancient <em>Bilona method</em> — curd is hand-churned, butter extracted, and slowly clarified over a wood fire.<br><br>
        💰 <strong>Price:</strong> Starting from <strong>₹4,000 / litre</strong><br><br>
        ✅ 100% A2 Gir Cow milk ghee<br>
        ✅ No artificial colour, flavour or preservatives<br>
        ✅ Rich in Omega-3, CLA & vitamins A, D, E, K`,
      quickReplies: ['How to Order', 'Milk Price', 'Curd Price', 'What is A2 Milk?']
    },

    price: {
      keywords: ['price', 'cost', 'rate', 'how much', 'pricing', 'charges', 'fee', 'rupee', '₹', 'inr'],
      answer: `💰 <strong>SHYAM A2GirMilk Price List</strong><br><br>
        🥛 A2 Gir Cow Milk — <strong>₹150 / litre</strong><br>
        🏺 Also Available: Clay Matka Curd (250ml) — <strong>₹200</strong><br>
        ✨ Also Available: Pure A2 Bilona Ghee — <strong>from ₹4,000 / litre</strong><br><br>
        📞 For bulk orders or larger pack sizes, please contact us directly on WhatsApp.`,
      quickReplies: ['How to Order', 'Delivery Areas', 'What is A2 Milk?']
    },

    order: {
      keywords: ['order', 'buy', 'purchase', 'how to order', 'booking', 'book', 'get', 'place order', 'where to buy'],
      answer: `📱 <strong>How to Order from SHYAM A2GirMilk</strong><br><br>
        We accept orders directly on <strong>WhatsApp</strong> for maximum freshness:<br><br>
        1️⃣ Click the <em>"Order on WhatsApp"</em> button on our website<br>
        2️⃣ Select your product, pack size & share your location<br>
        3️⃣ We confirm your batch slot and deliver fresh!<br><br>
        📞 WhatsApp: <strong><a href="https://wa.me/917892002267" target="_blank" style="color:var(--color-terracotta);font-weight:700;">+91 78920 02267</a></strong><br>
        📞 WhatsApp: <strong><a href="https://wa.me/919886857845" target="_blank" style="color:var(--color-terracotta);font-weight:700;">+91 98868 57845</a></strong><br>
        📧 Email: <strong>support@A2GirCowCurd.in</strong>`,
      quickReplies: ['Delivery Areas', 'Delivery Timing', 'Milk Price', 'Contact Us']
    },

    delivery: {
      keywords: ['delivery', 'deliver', 'area', 'location', 'zone', 'where', 'available in', 'ship', 'service area', 'bangalore', 'bengaluru', 'vijaynagar', 'peenya', 'dasarahalli', 'isro layout'],
      answer: `📍 <strong>Current Delivery Areas (Bengaluru)</strong><br><br>
        We currently deliver fresh batches in:<br>
        • 🟢 <strong>Vijaynagar</strong><br>
        • 🟢 <strong>8th Mile Peenya</strong><br>
        • 🟢 <strong>Dasarahalli</strong><br>
        • 🟢 <strong>ISRO Layout</strong><br><br>
        🚀 We are expanding! If your area is not listed, WhatsApp us — we'll try our best to accommodate you.`,
      quickReplies: ['How to Order', 'Delivery Timing', 'Contact Us']
    },

    timing: {
      keywords: ['time', 'timing', 'when', 'hours', 'morning', 'evening', 'delivery time', 'batch', 'schedule', 'fresh'],
      answer: `⏰ <strong>Delivery Timing</strong><br><br>
        We prepare fresh <em>small batches daily</em>:<br><br>
        🌅 <strong>Morning Batch:</strong> Orders placed by previous evening<br>
        📦 Products are freshly set overnight and delivered the same morning<br><br>
        ⚡ For same-day orders, please WhatsApp us and we'll check availability.`,
      quickReplies: ['How to Order', 'Delivery Areas', 'Contact Us']
    },

    a2milk: {
      keywords: ['what is a2', 'a2 protein', 'a2 milk', 'a1 a2', 'difference', 'why a2', 'gir cow', 'desi cow', 'indigenous', 'benefit', 'health', 'healthy'],
      answer: `🌿 <strong>What is A2 Gir Cow Milk?</strong><br><br>
        Not all cow milk is the same! The key is the <strong>type of beta-casein protein</strong>:<br><br>
        🐄 <strong>A2 Milk</strong> (Desi Gir Cows) — Contains A2 beta-casein. Easier to digest, closer to human breast milk. Rich in Omega-3, conjugated linoleic acid (CLA).<br><br>
        🐮 <strong>A1 Milk</strong> (HF / Jersey Cows) — Contains A1 beta-casein. Linked to digestive discomfort in some people.<br><br>
        Our Gir cows are <em>100% indigenous Desi breed</em> — naturally producing only A2 milk. 🙏`,
      quickReplies: ['Curd Price', 'Milk Price', 'How to Order']
    },

    contact: {
      keywords: ['contact', 'phone', 'call', 'whatsapp number', 'email', 'reach', 'talk', 'speak', 'support', 'help'],
      answer: `📞 <strong>Contact SHYAM A2GirMilk</strong><br><br>
        💬 <strong>WhatsApp / Phone 1:</strong> <a href="https://wa.me/917892002267" target="_blank" style="color:var(--color-terracotta);font-weight:600;">+91 78920 02267</a><br>
        💬 <strong>WhatsApp / Phone 2:</strong> <a href="https://wa.me/919886857845" target="_blank" style="color:var(--color-terracotta);font-weight:600;">+91 98868 57845</a><br>
        📧 <strong>Email:</strong> <a href="mailto:support@A2GirCowCurd.in" style="color:var(--color-terracotta);font-weight:600;">support@A2GirCowCurd.in</a><br>
        📍 <strong>Location:</strong> ISRO Layout, Bengaluru, Karnataka<br><br>
        Our team is available <strong>Mon – Sat, 7 AM – 9 PM</strong> 🙏`,
      quickReplies: ['How to Order', 'Delivery Areas', 'Our Products']
    },

    about: {
      keywords: ['about', 'story', 'who are you', 'who is', 'brand', 'shyam', 'founder', 'farm', 'history', 'background'],
      answer: `🐄 <strong>About SHYAM A2GirMilk</strong><br><br>
        We are <strong>SHYAM A2 GIR DAIRY (SHYAM A2GirMilk)</strong> — a small family-run dairy in Bengaluru dedicated to pure farm-fresh A2 Gir Cow Milk and authentic Indian dairy traditions.<br><br>
        🌿 Our Gir cows graze freely on natural pasture<br>
        🥛 Pure, farm-fresh A2 Gir Cow Milk delivered daily (₹150/litre)<br>
        🏺 Also available: Curd set in unglazed clay matkas &amp; Bilona ghee<br>
        💚 Zero adulterants, zero shortcuts<br><br>
        <em>"From our farm family to yours — pure, honest dairy the way nature intended."</em>`,
      quickReplies: ['Our Products', 'How to Order', 'What is A2 Milk?']
    },

    default: {
      answer: `🙏 I'm sorry, I didn't quite understand that. Here are some things I can help you with:`,
      quickReplies: ['Our Products', 'Milk Price', 'How to Order', 'Delivery Areas', 'What is A2 Milk?', 'Contact Us']
    }
  };

  // Quick-reply label → KB key mapping
  const QR_MAP = {
    'Our Products': 'products',
    'Curd Price': 'curd',
    'Milk Price': 'milk',
    'Ghee Price': 'ghee',
    'How to Order': 'order',
    'Delivery Areas': 'delivery',
    'Delivery Timing': 'timing',
    'What is A2 Milk?': 'a2milk',
    'Contact Us': 'contact',
    'About Us': 'about'
  };

  // ─── State ───────────────────────────────────────────────────────────────────
  let isOpen = false;
  let hasGreeted = false;

  // ─── DOM Helpers ─────────────────────────────────────────────────────────────
  function el(selector) { return document.querySelector(selector); }
  function createElement(tag, attrs = {}, html = '') {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') e.className = v;
      else e.setAttribute(k, v);
    });
    if (html) e.innerHTML = html;
    return e;
  }

  // ─── Answer Engine ───────────────────────────────────────────────────────────
  function findAnswer(text) {
    const lower = text.toLowerCase().trim();

    // Greetings
    if (/^(hi|hello|hey|namaste|namaskar|jai|hii|helo|good morning|good evening|howdy)/.test(lower)) {
      return {
        answer: `🙏 <strong>Namaste!</strong> Welcome to <strong>SHYAM A2GirMilk</strong>!<br><br>
          I'm your AI assistant, here to help you with our fresh A2 Gir Cow Milk (₹150/litre), clay matka curd, pure ghee, delivery, and orders.<br><br>
          How can I assist you today?`,
        quickReplies: ['Our Products', 'Milk Price', 'How to Order', 'Delivery Areas']
      };
    }

    // Thank you
    if (/(thank|thanks|thx|dhanyavad|shukriya)/.test(lower)) {
      return {
        answer: `🙏 You're most welcome! We're so glad to have you as a customer.<br><br>
          If you have more questions, I'm always here. Happy to serve you fresh A2 dairy! 💛`,
        quickReplies: ['Our Products', 'How to Order', 'Contact Us']
      };
    }

    // Match KB keywords
    for (const [key, entry] of Object.entries(KB)) {
      if (key === 'default') continue;
      if (entry.keywords && entry.keywords.some(kw => lower.includes(kw))) {
        return { answer: entry.answer, quickReplies: entry.quickReplies };
      }
    }

    return { answer: KB.default.answer, quickReplies: KB.default.quickReplies };
  }

  // ─── Chat Rendering ──────────────────────────────────────────────────────────
  function appendMessage(role, html, quickReplies = []) {
    const messagesDiv = el('#a2gc-messages');
    if (!messagesDiv) return;

    const bubble = createElement('div', { class: `a2gc-bubble a2gc-bubble--${role}` });
    if (role === 'bot') {
      const avatar = createElement('div', { class: 'a2gc-avatar' }, '🐄');
      bubble.appendChild(avatar);
    }
    const content = createElement('div', { class: 'a2gc-bubble-content' });
    content.innerHTML = html;
    bubble.appendChild(content);
    messagesDiv.appendChild(bubble);

    if (quickReplies.length) {
      const qrRow = createElement('div', { class: 'a2gc-quick-replies' });
      quickReplies.forEach(label => {
        const btn = createElement('button', { class: 'a2gc-qr-btn', type: 'button' }, label);
        btn.addEventListener('click', (e) => {
          e.stopPropagation(); // ← Prevent outside-click handler from closing chat
          handleQuickReply(label);
        });
        qrRow.appendChild(btn);
      });
      messagesDiv.appendChild(qrRow);
    }

    scrollToBottom();
  }

  function showTyping() {
    const messagesDiv = el('#a2gc-messages');
    const typing = createElement('div', { class: 'a2gc-bubble a2gc-bubble--bot a2gc-typing-bubble', id: 'a2gc-typing' });
    const avatar = createElement('div', { class: 'a2gc-avatar' }, '🐄');
    const dots = createElement('div', { class: 'a2gc-bubble-content a2gc-typing-dots' }, '<span></span><span></span><span></span>');
    typing.appendChild(avatar);
    typing.appendChild(dots);
    if (messagesDiv) messagesDiv.appendChild(typing);
    scrollToBottom();
  }

  function removeTyping() {
    const t = el('#a2gc-typing');
    if (t) t.remove();
  }

  function scrollToBottom() {
    const messagesDiv = el('#a2gc-messages');
    if (messagesDiv) messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  function handleUserMessage(text) {
    if (!text.trim()) return;
    appendMessage('user', text);
    el('#a2gc-input').value = '';
    showTyping();
    setTimeout(() => {
      removeTyping();
      const { answer, quickReplies } = findAnswer(text);
      appendMessage('bot', answer, quickReplies);
    }, 900);
  }

  function handleQuickReply(label) {
    // Remove all existing quick-reply rows first
    document.querySelectorAll('.a2gc-quick-replies').forEach(el => el.remove());
    appendMessage('user', label);
    showTyping();
    setTimeout(() => {
      removeTyping();
      const key = QR_MAP[label];
      if (key && KB[key]) {
        appendMessage('bot', KB[key].answer, KB[key].quickReplies);
      } else {
        const { answer, quickReplies } = findAnswer(label);
        appendMessage('bot', answer, quickReplies);
      }
    }, 700);
  }

  // ─── Open / Close ────────────────────────────────────────────────────────────
  function openChat() {
    isOpen = true;
    const widget = el('#a2gc-widget');
    const fab = el('#a2gc-fab');
    if (widget) widget.classList.add('a2gc-open');
    if (fab) fab.setAttribute('aria-expanded', 'true');

    if (!hasGreeted) {
      hasGreeted = true;
      showTyping();
      setTimeout(() => {
        removeTyping();
        appendMessage('bot',
          `🙏 <strong>Namaste! Welcome to SHYAM A2GirMilk!</strong><br><br>
          I'm your AI assistant — ask me anything about our <strong>pure A2 Gir Cow Milk (₹150/litre)</strong>, secondary products, delivery areas, or how to order.<br><br>
          What can I help you with today?`,
          ['Our Products', 'Milk Price', 'How to Order', 'Delivery Areas']
        );
      }, 800);
    }

    setTimeout(() => el('#a2gc-input')?.focus(), 300);
  }

  function closeChat() {
    isOpen = false;
    const widget = el('#a2gc-widget');
    const fab = el('#a2gc-fab');
    if (widget) widget.classList.remove('a2gc-open');
    if (fab) fab.setAttribute('aria-expanded', 'false');
  }

  // ─── Build DOM ────────────────────────────────────────────────────────────────
  function buildChatbot() {
    // FAB (Floating Action Button)
    const fab = createElement('button', {
      id: 'a2gc-fab',
      class: 'a2gc-fab',
      'aria-label': 'Open AI Assistant',
      'aria-expanded': 'false',
      'aria-controls': 'a2gc-widget'
    });
    fab.innerHTML = `
      <span class="a2gc-fab-icon a2gc-fab-icon--chat">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </span>
      <span class="a2gc-fab-icon a2gc-fab-icon--close">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </span>
      <span class="a2gc-fab-badge" aria-hidden="true">1</span>
    `;

    // Chat Widget
    const widget = createElement('div', {
      id: 'a2gc-widget',
      class: 'a2gc-widget',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': 'SHYAM A2GirMilk AI Assistant'
    });
    widget.innerHTML = `
      <div class="a2gc-header">
        <div class="a2gc-header-left">
          <div class="a2gc-header-avatar">🐄</div>
          <div class="a2gc-header-info">
            <div class="a2gc-header-name">SHYAM A2GirMilk Assistant</div>
            <div class="a2gc-header-status"><span class="a2gc-status-dot"></span> Online</div>
          </div>
        </div>
        <button class="a2gc-close-btn" id="a2gc-close" aria-label="Close chat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="a2gc-messages" id="a2gc-messages" role="log" aria-live="polite" aria-label="Chat messages"></div>

      <div class="a2gc-footer">
        <form class="a2gc-input-row" id="a2gc-form" autocomplete="off">
          <input
            type="text"
            id="a2gc-input"
            class="a2gc-input"
            placeholder="Ask about products, prices, delivery…"
            aria-label="Your message"
            maxlength="200"
          />
          <button type="submit" class="a2gc-send-btn" aria-label="Send message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </form>
        <div class="a2gc-powered">🌿 SHYAM A2GirMilk Smart Assistant</div>
      </div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(widget);

    // ─── Events ──────────────────────────────────────────────────────────────
    fab.addEventListener('click', () => isOpen ? closeChat() : openChat());
    el('#a2gc-close').addEventListener('click', closeChat);

    el('#a2gc-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = el('#a2gc-input');
      handleUserMessage(input.value.trim());
    });

    // Close on outside click — guard against detached nodes (e.g. removed quick-reply buttons)
    document.addEventListener('click', (e) => {
      if (
        isOpen &&
        document.contains(e.target) &&        // ignore clicks on detached nodes
        !widget.contains(e.target) &&
        !fab.contains(e.target)
      ) {
        closeChat();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeChat();
    });

    // Hide FAB badge after first open
    fab.addEventListener('click', () => {
      const badge = el('.a2gc-fab-badge');
      if (badge) badge.style.display = 'none';
    }, { once: true });

    // Auto-open greeting after 4 seconds (only once per session)
    if (!sessionStorage.getItem('a2gc_greeted')) {
      setTimeout(() => {
        if (!isOpen) {
          sessionStorage.setItem('a2gc_greeted', '1');
          // Pulse animation to attract attention
          fab.classList.add('a2gc-fab-pulse');
          setTimeout(() => fab.classList.remove('a2gc-fab-pulse'), 3000);
        }
      }, 4000);
    } else {
      // Badge already seen, hide it
      const badge = el('.a2gc-fab-badge');
      if (badge) badge.style.display = 'none';
    }
  }

  // ─── Init ────────────────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildChatbot);
  } else {
    buildChatbot();
  }
})();
