const CONTACT_NUMBER = '201215082339';

// بطاقة اليوم التفاعلية
const dailyCards = [
  { symbol: '✦', name: 'النجم الهادئ', message: 'الوضوح بيجي لما تهدي وتسمع لصوتك الداخلي من غير استعجال.' },
  { symbol: '☕', name: 'إشارة الفنجان', message: 'في خطوة صغيرة وموفقة قريبة.. ركّز على اللي في إيدك دلوقتي.' },
  { symbol: '🃏', name: 'مفتاح القرار', message: 'الإجابة اللي بتدور عليها أوضح مما تتخيل، بس محتاجة صراحة مع النفس.' },
  { symbol: '🌙', name: 'سكينة الليل', message: 'مش كل حاجة محتاجة حل النهاردة؛ راحة بالك أولوية حقيقية.' },
  { symbol: '♠️', name: 'بداية جديدة', message: 'صفحة بتتفتح بهدوء وبتاخدك لمساحة أنسب لطاقتك الحالية.' }
];

let cardIndex = 0;
const tarotCard = document.getElementById('tarotCard');
const drawAnotherBtn = document.getElementById('drawAnotherBtn');
const cardSymbol = document.getElementById('cardSymbol');
const cardName = document.getElementById('cardName');
const cardMessage = document.getElementById('cardMessage');

function applyCard(index) {
  const item = dailyCards[index % dailyCards.length];
  if (cardSymbol) cardSymbol.textContent = item.symbol;
  if (cardName) cardName.textContent = item.name;
  if (cardMessage) cardMessage.textContent = item.message;
}

if (tarotCard) {
  tarotCard.addEventListener('click', () => {
    if (!tarotCard.classList.contains('flipped')) {
      applyCard(cardIndex);
      tarotCard.classList.add('flipped');
    } else {
      cardIndex = (cardIndex + 1) % dailyCards.length;
      tarotCard.classList.remove('flipped');
      setTimeout(() => {
        applyCard(cardIndex);
        tarotCard.classList.add('flipped');
      }, 240);
    }
  });

  tarotCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      tarotCard.click();
    }
  });
}

if (drawAnotherBtn && tarotCard) {
  drawAnotherBtn.addEventListener('click', () => {
    cardIndex = (cardIndex + 1) % dailyCards.length;
    tarotCard.classList.remove('flipped');
    setTimeout(() => {
      applyCard(cardIndex);
      tarotCard.classList.add('flipped');
    }, 220);
  });
}

// اختيار نوع القراءة والانتقال للحجز
const readingSelect = document.getElementById('readingType');
document.querySelectorAll('.card-select').forEach((btn) => {
  btn.addEventListener('click', () => {
    const chosen = btn.getAttribute('data-reading');
    if (chosen && readingSelect) {
      readingSelect.value = chosen;
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// الأسئلة الشائعة التفاعلية
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    if (!item) return;
    const isOpen = item.classList.contains('open');
    item.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
});

// نموذج الحجز والتسجيل وواتساب ونسخ النص
const bookingForm = document.getElementById('bookingForm');
const copyMsgBtn = document.getElementById('copyMsgBtn');
const resetFormBtn = document.getElementById('resetFormBtn');
const feedbackText = document.getElementById('feedbackText');

function showFeedback(text) {
  if (!feedbackText) return;
  feedbackText.textContent = text;
  feedbackText.classList.add('show');
}

function buildBookingMessage() {
  const name = document.getElementById('clientName')?.value.trim() || '—';
  const phone = document.getElementById('clientPhone')?.value.trim() || 'غير مضاف';
  const age = document.getElementById('clientAge')?.value || '—';
  const city = document.getElementById('cityArea')?.value.trim() || 'غير محددة';
  const reading = document.getElementById('readingType')?.value || '—';
  const focus = document.getElementById('sessionFocus')?.value || '—';
  const mode = document.getElementById('sessionMode')?.value || '—';
  const day = document.getElementById('preferredDay')?.value || '—';
  const time = document.getElementById('preferredTime')?.value.trim() || 'حسب المتاح';
  const contactPref = document.getElementById('contactPreference')?.value || 'واتساب (01215082339)';
  const mainQuestion = document.getElementById('mainQuestion')?.value.trim() || 'لا يوجد سؤال محدد';
  const notes = document.getElementById('notes')?.value.trim() || 'لا توجد ملاحظات إضافية';

  return (
    `مرحبًا سارة، حابب أحجز جلسة:\n` +
    `• الاسم: ${name}\n` +
    `• رقم الهاتف: ${phone}\n` +
    `• الفئة العمرية: ${age}\n` +
    `• المحافظة / المنطقة: ${city}\n` +
    `• نوع القراءة / الباقة: ${reading}\n` +
    `• محور الجلسة: ${focus}\n` +
    `• طريقة الجلسة: ${mode}\n` +
    `• اليوم المفضل: ${day}\n` +
    `• الوقت المفضل: ${time}\n` +
    `• وسيلة التأكيد: ${contactPref}\n` +
    `• السؤال الرئيسي: ${mainQuestion}\n` +
    `• ملاحظات إضافية: ${notes}`
  );
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = buildBookingMessage();
    const waUrl = `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;
    showFeedback(`تم تسجيل بيانات الحجز بنجاح! جارٍ فتح واتساب على 01215082339...\n\n${message}`);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

if (copyMsgBtn) {
  copyMsgBtn.addEventListener('click', async () => {
    const message = buildBookingMessage();
    try {
      await navigator.clipboard.writeText(message);
      showFeedback('تم نسخ ملخص الحجز الكامل بنجاح.');
    } catch {
      showFeedback(`يمكنك نسخ النص التالي يدويًا:\n\n${message}`);
    }
  });
}

if (resetFormBtn && feedbackText) {
  resetFormBtn.addEventListener('click', () => {
    feedbackText.textContent = '';
    feedbackText.classList.remove('show');
  });
}
