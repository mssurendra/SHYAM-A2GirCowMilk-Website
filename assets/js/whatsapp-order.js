/**
 * SHYAM A2GirMilk - WhatsApp Ordering & Interactive Contact Module
 * Manages dynamic message generation, modal triggers, and WhatsApp links
 */

// Configuration: Active WhatsApp phone number for order routing
const A2_CONFIG = {
  WHATSAPP_NUMBER: '919886857845',
  WHATSAPP_NUMBER_ALT: '919886857845',
  BRAND_NAME: 'SHYAM A2GirMilk'
};

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppWidget();
  initOrderModal();
  initContactForm();
});

/**
 * Builds standard WhatsApp URL with clean encoding
 */
function getWhatsAppUrl(customMessage) {
  const cleanNumber = A2_CONFIG.WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(customMessage);
  
  if (cleanNumber.length >= 10) {
    return `https://wa.me/${cleanNumber}?text=${encodedText}`;
  } else {
    return `https://api.whatsapp.com/send?text=${encodedText}`;
  }
}

/**
 * 1. Floating WhatsApp Button & Expandable Mini-Menu
 */
function initWhatsAppWidget() {
  const widgetBtn = document.querySelector('.whatsapp-float-btn');
  const popupMenu = document.querySelector('.whatsapp-popup-menu');

  if (!widgetBtn || !popupMenu) return;

  widgetBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    popupMenu.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!popupMenu.contains(e.target) && e.target !== widgetBtn) {
      popupMenu.classList.remove('open');
    }
  });

  // Action clicks inside floating popup
  const actionLinks = popupMenu.querySelectorAll('[data-wa-action]');
  actionLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const action = link.getAttribute('data-wa-action');
      let msg = '';

      switch(action) {
        case 'milk':
          msg = `Namaste ${A2_CONFIG.BRAND_NAME}! I am interested in ordering fresh A2 Gir Cow Milk (₹150/litre). Please share availability and details.`;
          break;
        case 'curd':
          msg = `Namaste ${A2_CONFIG.BRAND_NAME}! I would like to order Fresh Traditional A2 Gir Cow Curd in Earthen Clay Matka. Please confirm today's batch availability and pricing.`;
          break;
        case 'ghee':
          msg = `Namaste ${A2_CONFIG.BRAND_NAME}! I would like to order Pure A2 Gir Cow Ghee. Please share available jar sizes and pricing.`;
          break;
        default:
          msg = `Namaste ${A2_CONFIG.BRAND_NAME}! I would like to inquire about your traditional A2 dairy products.`;
      }

      window.open(getWhatsAppUrl(msg), '_blank');
      popupMenu.classList.remove('open');
    });
  });
}

// Pack size options per product
const PRODUCT_SIZES = {
  'A2 Gir Cow Milk': [
    { value: '1/2 Litre Milk',  label: '1/2 Litre' },
    { value: '1 Litre Milk',    label: '1 Litre' },
    { value: '2 Litre Milk',    label: '2 Litre' }
  ],
  'Fresh Traditional A2 Gir Cow Curd (Clay Matka)': [
    { value: '250ml Matka Curd',  label: '250 ml Matka' },
    { value: '500ml Matka Curd',  label: '500 ml Matka' },
    { value: '1 Litre Matka Curd', label: '1 Litre Matka' }
  ],
  'Pure A2 Gir Cow Ghee': [
    { value: '500ml Ghee Jar',  label: '500 ml Jar' },
    { value: '1 Litre Ghee Jar', label: '1 Litre Jar' },
    { value: '2 Litre Ghee Jar', label: '2 Litre Jar' },
    { value: '3 Litre Ghee Jar', label: '3 Litre Jar' },
    { value: '5 Litre Ghee Jar', label: '5 Litre Jar' }
  ]
};

/**
 * Updates the quantity dropdown options based on the selected product
 */
function updateQuantityOptions(productValue) {
  const quantitySelect = document.querySelector('#orderQuantity');
  if (!quantitySelect) return;

  const sizes = PRODUCT_SIZES[productValue] || PRODUCT_SIZES['A2 Gir Cow Milk'];
  quantitySelect.innerHTML = sizes
    .map((s, i) => `<option value="${s.value}"${i === 0 ? ' selected' : ''}>${s.label}</option>`)
    .join('');
}

/**
 * 2. Quick Order Modal Controller
 */
function initOrderModal() {
  const modal = document.querySelector('.order-modal');
  const openButtons = document.querySelectorAll('.js-open-order-modal');
  const closeBtn = document.querySelector('.order-modal-close');
  const orderForm = document.querySelector('#quickOrderForm');
  const productSelect = document.querySelector('#orderProductSelect');

  if (!modal) return;

  // Initialise quantity options for the default selected product
  if (productSelect) {
    updateQuantityOptions(productSelect.value);

    // Re-populate sizes whenever the user changes the product
    productSelect.addEventListener('change', () => {
      updateQuantityOptions(productSelect.value);
    });
  }

  const openModal = (preselectedProduct) => {
    if (productSelect && preselectedProduct) {
      productSelect.value = preselectedProduct;
      updateQuantityOptions(preselectedProduct);
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const product = btn.getAttribute('data-product-preset') || 'A2 Gir Cow Milk';
      openModal(product);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Handle Quick Order Submission
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
const product = document.querySelector('#orderProductSelect').value || 'A2 Gir Cow Milk';
const quantity = document.querySelector('#orderQuantity').value || 'Not selected';
const name = document.querySelector('#orderCustomerName').value.trim();
const mobile = document.querySelector('#orderMobile').value.trim();
const deliveryDate = document.querySelector('#orderDeliveryDate').value;
const locality = document.querySelector('#orderLocality').value.trim();

const message = `Namaste ${A2_CONFIG.BRAND_NAME}!

*NEW ORDER REQUEST*

*Customer Name:* ${name}
*Mobile Number:* ${mobile}
*Product:* ${product}
*Quantity/Size:* ${quantity}
*Preferred Delivery Date:* ${deliveryDate}
*Delivery Location:* ${locality}

Please confirm product availability and order details.

Thank you!`;

     window.open(getWhatsAppUrl(message), '_blank');
      closeModal();
    });
  }
}

/**
 * 3. Interactive Contact Form
 */
function initContactForm() {
  const contactForm = document.querySelector('#mainContactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('#contactName')?.value || '';
    const phone = document.querySelector('#contactPhone')?.value || '';
    const area = document.querySelector('#contactArea')?.value || '';
    const products = Array.from(document.querySelectorAll('input[name="product_interest"]:checked'))
                         .map(cb => cb.value)
                         .join(', ') || 'General Inquiry';
    const notes = document.querySelector('#contactMessage')?.value || 'None';

    const message = `Namaste ${A2_CONFIG.BRAND_NAME}!%0A%0A*Website Inquiry:*%0A• *Name:* ${name}%0A• *Phone:* ${phone}%0A• *Locality/Area:* ${area}%0A• *Interested In:* ${products}%0A• *Message:* ${notes}%0A%0APlease get in touch with me.`;

    window.open(getWhatsAppUrl(decodeURIComponent(message)), '_blank');
  });
}
