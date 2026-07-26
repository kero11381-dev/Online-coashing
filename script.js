/* =====================================================
   CAPTAIN KARIM FITNESS — SCRIPT.JS
   جافاسكريبت نقي بدون أي مكتبات خارجية
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------
     1) شاشة التحميل (Loading Screen)
  ----------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    // نضمن ظهور اللودر لمدة كافية عشان الأنيميشن يبان بشكل احترافي
    setTimeout(() => {
      loader.classList.add('is-hidden');
      document.body.classList.remove('no-scroll');
    }, 900);
  });
  document.body.classList.add('no-scroll');
  // حماية: لو حدث خطأ في تحميل الصفحة، امنع بقاء اللودر للأبد
  setTimeout(() => {
    loader.classList.add('is-hidden');
    document.body.classList.remove('no-scroll');
  }, 4000);


  /* -----------------------------------------------------
     2) تفعيل الرابط النشط في الناف بار حسب مكان التمرير
        (لازم يتعرّف قبل استخدامه جوه onScroll تحت)
  ----------------------------------------------------- */
  const sections = document.querySelectorAll('main > section[id], .contact[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNavLink() {
    let currentId = 'home';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === '#' + currentId);
    });
  }


  /* -----------------------------------------------------
     3) شريط تقدم التمرير + حالة الناف بار عند التمرير
  ----------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';

    navbar.classList.toggle('is-scrolled', scrollTop > 40);
    backToTop.classList.toggle('is-visible', scrollTop > 500);

    updateActiveNavLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* -----------------------------------------------------
     4) قائمة الموبايل (Burger Menu)
  ----------------------------------------------------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');

  burgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    burgerBtn.classList.toggle('is-open', isOpen);
    burgerBtn.setAttribute('aria-expanded', isOpen);
  });

  // إغلاق القائمة عند الضغط على أي رابط (خاص بشاشات الموبايل)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      burgerBtn.classList.remove('is-open');
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });


  /* -----------------------------------------------------
     5) أنيميشن الظهور عند التمرير (Scroll Reveal)
  ----------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealItems.forEach(item => revealObserver.observe(item));


  /* -----------------------------------------------------
     6) العدادات المتحركة (Animated Counters)
  ----------------------------------------------------- */
  const counters = document.querySelectorAll('.stat__num');

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out للحركة الأخف قرب النهاية
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));


  /* -----------------------------------------------------
     7) سلايدر مقارنة الصور قبل/بعد (Before/After Compare)
  ----------------------------------------------------- */
  const compareSlider = document.getElementById('compareSlider');
  const compareAfter = document.getElementById('compareAfter');
  const compareHandle = document.getElementById('compareHandle');
  let isDragging = false;

  function setComparePosition(clientX) {
    const rect = compareSlider.getBoundingClientRect();
    let percent = ((clientX - rect.left) / rect.width) * 100;
    percent = Math.max(0, Math.min(100, percent));

    // في وضع RTL بنعكس المنطق البصري عشان "قبل" يفضل يمين و"بعد" شمال
    const isRTL = document.documentElement.dir === 'rtl';
    const clipPercent = isRTL ? percent : (100 - percent);

    if (isRTL) {
      compareAfter.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
    } else {
      compareAfter.style.clipPath = `inset(0 0 0 ${percent}%)`;
    }
    compareHandle.style.insetInlineStart = percent + '%';
  }

  function startDrag(e) {
    isDragging = true;
    compareSlider.classList.add('is-dragging');
  }
  function stopDrag() { isDragging = false; }
  function onDragMove(e) {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setComparePosition(clientX);
  }

  if (compareSlider) {
    compareHandle.addEventListener('mousedown', startDrag);
    compareHandle.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchend', stopDrag);
    window.addEventListener('mousemove', onDragMove);
    window.addEventListener('touchmove', onDragMove, { passive: true });

    // السماح بالضغط في أي مكان بالسلايدر للتحريك المباشر
    compareSlider.addEventListener('click', (e) => setComparePosition(e.clientX));

    // وضع ابتدائي في المنتصف
    setComparePosition(compareSlider.getBoundingClientRect().left + compareSlider.getBoundingClientRect().width / 2);
  }


  /* -----------------------------------------------------
     8) سلايدر آراء العملاء (Testimonials Auto Slider)
  ----------------------------------------------------- */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  const cards = track ? track.querySelectorAll('.t-card') : [];
  let currentSlide = 0;
  let autoSlideTimer;

  function goToSlide(index) {
    currentSlide = (index + cards.length) % cards.length;
    const isRTL = document.documentElement.dir === 'rtl';
    const offset = currentSlide * 100 * (isRTL ? 1 : -1);
    track.style.transform = `translateX(${offset}%)`;

    dotsWrap.querySelectorAll('.t-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentSlide);
    });
  }

  function startAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  if (track && cards.length) {
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 't-dot';
      dot.setAttribute('aria-label', `عرض رأي العميل رقم ${i + 1}`);
      dot.addEventListener('click', () => { goToSlide(i); startAutoSlide(); });
      dotsWrap.appendChild(dot);
    });
    goToSlide(0);
    startAutoSlide();

    // إيقاف مؤقت للحركة التلقائية عند تفاعل المستخدم باللمس
    track.addEventListener('touchstart', () => clearInterval(autoSlideTimer), { passive: true });
    track.addEventListener('touchend', startAutoSlide, { passive: true });
  }


  /* -----------------------------------------------------
     9) الأسئلة الشائعة (FAQ Accordion)
  ----------------------------------------------------- */
  const accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach(item => {
    const head = item.querySelector('.accordion__head');
    const body = item.querySelector('.accordion__body');

    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // اغلاق باقي العناصر (أكورديون بيفتح عنصر واحد في المرة)
      accordionItems.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.accordion__head').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });


  /* -----------------------------------------------------
     10) اختيار الباقة من كروت الباقات وتمريرها للفورم
  ----------------------------------------------------- */
  const packageButtons = document.querySelectorAll('[data-select-package]');
  const packageSelect = document.getElementById('packageSelect');

  packageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.selectPackage;
      packageSelect.value = value;
      document.getElementById('subscribe').scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('fullName').focus({ preventScroll: true });
    });
  });


  /* -----------------------------------------------------
     11) فورم الاشتراك: تحقق من صحة البيانات
  ----------------------------------------------------- */
  const subscribeForm = document.getElementById('subscribeForm');
  let currentOrder = { packageName: '', amount: 0 };

  function showFieldError(field, message) {
    const wrapper = field.closest('.field');
    wrapper.classList.toggle('has-error', !!message);
    wrapper.querySelector('.field__error').textContent = message || '';
  }

  function validateField(field) {
    if (!field.checkValidity()) {
      let message = 'الحقل ده مطلوب';
      if (field.type === 'email' && field.value) message = 'اكتب بريد إلكتروني صحيح';
      if (field.type === 'tel' && field.value) message = 'اكتب رقم واتساب صحيح';
      if (field.type === 'number' && field.value) message = 'القيمة دي غير منطقية';
      showFieldError(field, message);
      return false;
    }
    showFieldError(field, '');
    return true;
  }

  if (subscribeForm) {
    // تحقق فوري أثناء الكتابة بعد أول محاولة إرسال
    subscribeForm.querySelectorAll('input, select').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
    });

    // تحقق مخصص لرقم الواتساب المصري (يبدأ بـ 01 و11 رقم)
    const whatsappField = document.getElementById('whatsapp');
    whatsappField.addEventListener('input', () => {
      whatsappField.value = whatsappField.value.replace(/[^\d+]/g, '');
    });

    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      subscribeForm.querySelectorAll('input, select').forEach(field => {
        if (!validateField(field)) isValid = false;
      });

      // تحقق إضافي لرقم الواتساب المصري
      const waValue = whatsappField.value.trim();
      const egyptPhoneRegex = /^(01)[0125][0-9]{8}$/;
      if (waValue && !egyptPhoneRegex.test(waValue)) {
        showFieldError(whatsappField, 'اكتب رقم مصري صحيح مثل 010xxxxxxxx');
        isValid = false;
      }

      if (!isValid) {
        const firstError = subscribeForm.querySelector('.has-error input, .has-error select');
        if (firstError) firstError.focus();
        return;
      }

      // استخراج بيانات الباقة المختارة وعرض صفحة الدفع
      const [pkgName, pkgAmount] = packageSelect.value.split('|');
      currentOrder = { packageName: pkgName, amount: pkgAmount };
      openCheckout();
    });
  }


  /* -----------------------------------------------------
     12) صفحة الدفع (Checkout Flow)
  ----------------------------------------------------- */
  const subscribeSection = document.getElementById('subscribe');
  const checkoutSection = document.getElementById('checkout');
  const paymentSuccess = document.getElementById('paymentSuccess');
  const paymentFailed = document.getElementById('paymentFailed');
  const summaryPackage = document.getElementById('summaryPackage');
  const summaryAmount = document.getElementById('summaryAmount');
  const checkoutBack = document.getElementById('checkoutBack');
  const payNowBtn = document.getElementById('payNowBtn');
  const payMethodError = document.getElementById('payMethodError');
  const retryPaymentBtn = document.getElementById('retryPayment');
  const successHomeBtn = document.getElementById('successHome');

  function hideAllFlowSections() {
    [subscribeSection, checkoutSection, paymentSuccess, paymentFailed].forEach(sec => {
      sec.classList.remove('is-active');
    });
  }

  function openCheckout() {
    hideAllFlowSections();
    checkoutSection.classList.add('is-active');
    summaryPackage.textContent = currentOrder.packageName || '—';
    summaryAmount.textContent = (currentOrder.amount || '—') + ' جنيه';
    checkoutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (checkoutBack) {
    checkoutBack.addEventListener('click', () => {
      hideAllFlowSections();
      subscribeSection.classList.add('is-active');
      subscribeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (payNowBtn) {
    payNowBtn.addEventListener('click', () => {
      const selectedMethod = document.querySelector('input[name="payMethod"]:checked');
      if (!selectedMethod) {
        payMethodError.textContent = 'من فضلك اختار وسيلة الدفع';
        return;
      }
      payMethodError.textContent = '';

      payNowBtn.textContent = 'جاري تنفيذ الدفع...';
      payNowBtn.disabled = true;

      // محاكاة عملية دفع حقيقية (Demo فقط) — في الإنتاج يتم استبدالها بنداء API فعلي لبوابة الدفع
      setTimeout(() => {
        payNowBtn.disabled = false;
        payNowBtn.textContent = 'تأكيد الدفع';

        const isSuccess = Math.random() > 0.15; // نسبة نجاح تجريبية للعرض
        hideAllFlowSections();
        if (isSuccess) {
          paymentSuccess.classList.add('is-active');
          paymentSuccess.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          paymentFailed.classList.add('is-active');
          paymentFailed.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 1600);
    });
  }

  if (retryPaymentBtn) {
    retryPaymentBtn.addEventListener('click', openCheckout);
  }

  if (successHomeBtn) {
    successHomeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      hideAllFlowSections();
      subscribeSection.classList.add('is-active');
      subscribeForm.reset();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // إظهار قسم الاشتراك افتراضيًا (وإخفاء الدفع ونتائجه) عند تحميل الصفحة
  subscribeSection.classList.add('is-active');


  /* -----------------------------------------------------
     13) سنة حقوق النشر التلقائية
  ----------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();


  /* -----------------------------------------------------
     14) روابط سياسة الخصوصية والشروط (تنبيه بسيط - Demo)
  ----------------------------------------------------- */
  const privacyLink = document.getElementById('privacyLink');
  const termsLink = document.getElementById('termsLink');
  if (privacyLink) {
    privacyLink.addEventListener('click', (e) => {
      e.preventDefault();
      alert('سياسة الخصوصية: بياناتك محفوظة بسرية تامة ولا تُشارك مع أي جهة خارجية.');
    });
  }
  if (termsLink) {
    termsLink.addEventListener('click', (e) => {
      e.preventDefault();
      alert('الشروط والأحكام: الاشتراك يخضع لسياسة الاستخدام العادلة ولا يشمل استرجاع المبلغ بعد بدء الخطة.');
    });
  }

});
