(() => {
  'use strict';

  const checklist = document.getElementById('lease-checklist');
  if (!checklist) return;

  const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const scoreEl = document.getElementById('lease-score');
  const meterEl = document.getElementById('lease-meter');
  const tipEl = document.getElementById('lease-tip');
  const sendBtn = document.getElementById('lease-send-btn');
  const noteField = document.getElementById('ej-city');

  const updateScore = () => {
    const total = boxes.length;
    const checked = boxes.filter((b) => b.checked);
    const pct = total ? Math.round((checked.length / total) * 100) : 0;

    if (scoreEl) scoreEl.textContent = `${pct}%`;
    if (meterEl) meterEl.value = pct;

    if (tipEl) {
      if (pct === 100) {
        tipEl.textContent = 'ممتاز! عقدك يغطي كل البنود الأساسية لحماية المالك والمستأجر.';
      } else if (pct >= 50) {
        tipEl.textContent = `مستوى جيد (${checked.length} من ${total}). استكمال البنود المتبقية يقلل احتمالية الخلافات.`;
      } else {
        tipEl.textContent = `ينقصك ${total - checked.length} بنود مهمة — منصة إيجاري تساعدك تنظمها وتوثقها بوضوح.`;
      }
    }
  };

  boxes.forEach((b) => b.addEventListener('change', updateScore));

  sendBtn?.addEventListener('click', () => {
    const missing = boxes
      .filter((b) => !b.checked)
      .map((b) => b.dataset.label)
      .filter(Boolean);
    if (noteField) {
      noteField.value = missing.length
        ? `مهتم بتنظيم البنود التالية عبر إيجاري: ${missing.join('، ')}.`
        : 'مراجعة قائمة فحص العقد مكتملة (100%) — مهتم بتجربة منصة إيجاري.';
      noteField.focus();
    }
  });

  updateScore();
})();
