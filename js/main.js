/* ════════════════════════════════════════
   PT Florida — main.js  (ES5-compatible)
   ════════════════════════════════════════ */

/* ── FAQ accordion ── */
function toggleFaq(el) {
  var ans    = el.nextElementSibling;
  var isOpen = ans.classList.contains('open');
  document.querySelectorAll('.faq-a.open').forEach(function(a) { a.classList.remove('open'); });
  document.querySelectorAll('.faq-q.open').forEach(function(q) { q.classList.remove('open'); });
  if (!isOpen) {
    ans.classList.add('open');
    el.classList.add('open');
  }
}

/* ── Calculator ── */
function calculate() {
  var gradYear  = document.getElementById('gradYear').value;
  var program   = document.getElementById('program').value;
  var gpa       = document.getElementById('gpa').value;
  var toefl     = document.getElementById('toefl').value;
  var city      = document.getElementById('city').value;
  var clinHours = document.getElementById('clinHours').value;
  var visa      = document.getElementById('visaStatus').value;

  if (!gradYear || !program) {
    alert('يرجى تعبئة سنة التخرج والبرنامج على الأقل');
    return;
  }

  var yearsSince = 2025 - parseInt(gradYear);

  /* ── lookup maps ── */
  var programNames = {
    dpt:  'Doctor of Physical Therapy (DPT)',
    ms:   'Master of Science in PT (MSPT)',
    phd:  'Doctor of Philosophy (PhD)',
    trac: 'Transitional DPT (tDPT)'
  };

  var cityUnis = {
    miami:      'Nova Southeastern (NSU) / FIU',
    orlando:    'UCF / AdventHealth / Brooks',
    tampa:      'University of South Florida (USF)',
    gainesville:'University of Florida (UF)',
    fortlaud:   'Nova Southeastern (NSU) — Fort Lauderdale',
    any:        'جميع جامعات فلوريدا'
  };

  var gpaMessages = {
    low:  'GPA أقل من 3.0 ⚠️ — صعوبة في القبول',
    ok:   'GPA 3.0–3.4 ✅ — مقبول في معظم البرامج',
    good: 'GPA 3.5–3.7 ⭐ — فرص ممتازة',
    high: 'GPA 3.8+ 🌟 — مرشّح قوي جداً'
  };

  var toeflMsg = {
    na:   'لم يُجتز بعد — يجب الحصول عليه',
    low:  'أقل من 80 ⚠️ — ارفع الدرجة',
    ok:   '80-99 ✅ — مقبول',
    high: '100+ 🌟 — ممتاز'
  };

  /* ── tips ── */
  var tips = [];
  if (yearsSince > 5)       tips.push('⚠️ مضى أكثر من 5 سنوات — اطلب توصيات حديثة وأضف تدريباً سريرياً');
  if (gpa === 'low')        tips.push('📈 ارفع GPA بدورات إضافية أو حصّل شهادة CSCS');
  if (toefl === 'na')       tips.push('🗣️ سجّل في TOEFL iBT فوراً — هدفك 90+');
  if (toefl === 'low')      tips.push('📚 احرص على رفع TOEFL فوق 90 قبل التقديم');
  if (clinHours === 'low')  tips.push('🏥 أكمل 100+ ساعة تدريب سريري في عيادة أمريكية');
  if (visa === 'b1b2')      tips.push('📋 لا تتأخر في تقديم I-539 داخل أمريكا — مهلة التقديم 60 يوماً من بدء البرنامج');
  if (visa === 'egypt')     tips.push('🛂 قدّم على فيزا F-1 من السفارة الأمريكية بالقاهرة بعد قبولك');
  tips.push('✉️ احصل على 3 توصيات من أكاديميين وأطباء');
  tips.push('🔬 الأبحاث المنشورة ترفع فرصك بشكل كبير');
  tips.push('🌐 انضم لمجموعات IMG-PT على Facebook وReddit r/DPTstudent');

  /* ── cost estimate ── */
  var cost = 2500; // تقييم FCCPT + تقديم
  if (toefl === 'na') cost += 280;
  if (program === 'dpt' || program === 'ms') cost += 200; // رسوم PTCAS
  if (visa === 'b1b2') cost += 370; // I-539

  /* ── result HTML ── */
  var html = [
    '<div class="result-row"><span>البرنامج:</span><span>' + programNames[program] + '</span></div>',
    '<div class="result-row"><span>سنوات منذ التخرج:</span><span>' + yearsSince + ' سنة</span></div>',
    '<div class="result-row"><span>تقييم GPA:</span><span>' + (gpaMessages[gpa] || '—') + '</span></div>',
    '<div class="result-row"><span>TOEFL:</span><span>' + (toeflMsg[toefl] || '—') + '</span></div>',
    '<div class="result-row"><span>الجامعات الموصى بها:</span><span>' + (cityUnis[city] || 'جميع جامعات فلوريدا') + '</span></div>',
    '<div class="result-row"><span>التكاليف الإدارية المقدّرة:</span><span>~$' + cost.toLocaleString() + '</span></div>',
    '<div style="margin-top:14px;padding-top:12px;border-top:2px solid #c8e6d4;">',
    '<strong style="color:#0a4d2e;">💡 نصائح مخصصة لك:</strong>',
    '<ul style="margin-top:8px;padding-right:20px;">',
    tips.map(function(t) { return '<li style="margin-bottom:7px;font-size:.86rem;color:#444;">' + t + '</li>'; }).join(''),
    '</ul></div>'
  ].join('');

  var box = document.getElementById('resultBox');
  document.getElementById('resultContent').innerHTML = html;
  box.style.display = 'block';

  setTimeout(function() {
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 80);
}

/* ── Smooth scroll for nav links ── */
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('nav a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      e.preventDefault();
      var target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      document.querySelectorAll('nav a').forEach(function(x) { x.classList.remove('active'); });
      a.classList.add('active');
    });
  });

  /* ── highlight active nav on scroll ── */
  var sections = document.querySelectorAll('[id]');
  var navLinks = document.querySelectorAll('nav a');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function(l) { l.classList.remove('active'); });
          var active = document.querySelector('nav a[href="#' + entry.target.id + '"]');
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(function(s) { observer.observe(s); });
  }
});
