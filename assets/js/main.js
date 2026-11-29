/* =====================================================================
   느루프로젝트 n.r project — main.js
   Header state · mobile menu · work filter · lightbox · inquiry form · reveal
   ===================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Project data (lightbox) ---------------- */
  var PROJECTS = [
    {
      title: '거실 · 다이닝',
      concept: '프레임리스 글라스 파티션',
      cat: '시공 사례',
      room: '주거 · 거실',
      desc: '거실과 다이닝 사이를 프레임리스 글라스 파티션으로 나눴습니다. 빛은 그대로 통하게 두고 소리와 온기만 구획합니다.'
    },
    {
      title: '다크 키친',
      concept: '선형 펜던트와 백라이트 니치',
      cat: '시공 사례',
      room: '주거 · 주방',
      desc: '무광 블랙 수납과 석재 아일랜드, 가는 선형 펜던트로 조도를 낮춘 주방입니다. 니치의 간접광이 재료의 결을 살립니다.'
    },
    {
      title: '그린 스톤 아일랜드',
      concept: '석재의 결, 원목 스툴',
      cat: '시공 사례',
      room: '주거 · 주방',
      desc: '짙은 결의 그린 스톤을 아일랜드 전면에 세웠습니다. 원목 스툴과 가는 금속 프레임이 무게를 덜어냅니다.'
    },
    {
      title: '버건디 스톤 세면',
      concept: '브론즈 수전, 수직 거울',
      cat: '시공 사례',
      room: '주거 · 욕실',
      desc: '버건디 빛 석재로 감싼 플로팅 세면대와 브론즈 수전. 좁은 수직 거울이 공간을 한 번 더 세웁니다.'
    },
    {
      title: '아치와 루버',
      concept: '플라스터 벽, 황동 버티컬 루버',
      cat: '시공 사례',
      room: '주거 · 디테일',
      desc: '플라스터 아치와 황동 버티컬 루버가 만나는 지점입니다. 장식 대신 빛과 그림자가 구조를 보여줍니다.'
    },
    {
      title: '아치 파티션 리빙',
      concept: '오픈 키친, 선형 펜던트',
      cat: '3D 렌더링',
      room: '주거 · 거실',
      desc: '아치형 글라스 파티션 너머로 스터디를 두고, 오픈 키친과 거실을 한 줄로 이었습니다.'
    },
    {
      title: '마블 아일랜드',
      concept: '남산이 보이는 창가 주방',
      cat: '3D 렌더링',
      room: '주거 · 주방',
      desc: '남산이 보이는 창가에 대리석 아일랜드를 붙였습니다. 창틀의 검정이 석재의 결을 잡아줍니다.'
    },
    {
      title: '오크 침실',
      concept: '데스크와 창가 데이베드',
      cat: '3D 렌더링',
      room: '주거 · 침실',
      desc: '오크 수납과 낮은 헤드보드로 벽을 정리한 침실입니다. 창가 데이베드가 하루의 끝을 만듭니다.'
    },
    {
      title: '플라스터 라운지',
      concept: '플랜터 테이블, 원목 스툴',
      cat: '3D 렌더링',
      room: '상업 · 라운지',
      desc: '플라스터 벽과 큰 플랜터 테이블로 구성한 상업 공간입니다. 원목 스툴만 색을 갖습니다.'
    }
  ];

  /* ---------------- Header state ---------------- */
  var contact = $('#contact');

  function onScroll() {
    var y = window.scrollY;
    document.body.classList.toggle('is-scrolled', y > 40);

    if (contact) {
      document.body.classList.toggle('is-on-dark', contact.getBoundingClientRect().top <= 56);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  var menuBtn = $('#menu-btn');
  var menu = $('#mobile-menu');
  var menuOpen = false;

  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menuOpen = open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('is-menu-open', open);
    document.body.classList.toggle('is-locked', open);

    if (open) {
      menu.hidden = false;
      window.requestAnimationFrame(function () { menu.classList.add('is-open'); });
      var first = menu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      window.setTimeout(function () { if (!menuOpen) menu.hidden = true; }, prefersReduced ? 0 : 460);
    }
  }

  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  if (menu) {
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  /* ---------------- Filters ---------------- */
  var chips = $$('.chip');
  var works = $$('.work');
  var notes = $$('.work-note');

  function applyFilter(filter) {
    works.forEach(function (fig) {
      fig.hidden = !(filter === 'all' || fig.getAttribute('data-cat') === filter);
    });
    notes.forEach(function (note) {
      note.hidden = !(filter === 'all' || note.getAttribute('data-cat') === filter);
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      applyFilter(chip.getAttribute('data-filter'));
    });
  });

  /* ---------------- Lightbox ---------------- */
  var lb = $('#lightbox');
  var lbImg = $('#lb-img');
  var lbIdx = $('#lb-idx');
  var lbTitle = $('#lb-title');
  var lbConcept = $('#lb-concept');
  var lbCat = $('#lb-cat');
  var lbArea = $('#lb-area');
  var lbDesc = $('#lb-desc');
  var lbCount = $('#lb-count');
  var lbClose = $('#lb-close');
  var lbPrev = $('#lb-prev');
  var lbNext = $('#lb-next');
  var lastFocus = null;
  var seq = [];
  var pos = 0;

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function render(i) {
    var p = PROJECTS[i];
    var fig = works.filter(function (w) { return parseInt(w.getAttribute('data-index'), 10) === i; })[0];
    if (!p || !fig) return;
    var img = fig.querySelector('img');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || p.title;
    lbIdx.textContent = pad(i + 1);
    lbCount.textContent = pad(pos + 1) + ' / ' + pad(seq.length);
    lbTitle.textContent = p.title;
    lbConcept.textContent = p.concept;
    lbCat.textContent = p.cat;
    lbArea.textContent = p.room;
    lbDesc.textContent = p.desc;
  }

  function step(dir) {
    if (!seq.length) return;
    pos = (pos + dir + seq.length) % seq.length;
    var next = seq[pos];
    if (prefersReduced) { render(next); return; }
    lbImg.classList.add('is-swapping');
    window.setTimeout(function () {
      render(next);
      lbImg.classList.remove('is-swapping');
    }, 170);
  }

  function visibleSequence() {
    return works
      .filter(function (w) { return !w.hidden; })
      .map(function (w) { return parseInt(w.getAttribute('data-index'), 10); });
  }

  function openLb(i) {
    if (!lb) return;
    lastFocus = document.activeElement;
    seq = visibleSequence();
    if (seq.indexOf(i) === -1) seq = works.map(function (w) { return parseInt(w.getAttribute('data-index'), 10); });
    pos = seq.indexOf(i);
    render(i);
    lb.hidden = false;
    document.body.classList.add('is-locked');
    window.requestAnimationFrame(function () { lb.classList.add('is-open'); });
    window.setTimeout(function () { lbClose.focus({ preventScroll: true }); }, 60);
  }

  function closeLb() {
    if (!lb || lb.hidden) return;
    lb.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () {
      lb.hidden = true;
      lbImg.src = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, prefersReduced ? 0 : 300);
  }

  $$('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLb(parseInt(btn.getAttribute('data-open'), 10) || 0);
    });
  });

  if (lb) {
    lbClose.addEventListener('click', closeLb);
    lbPrev.addEventListener('click', function () { step(-1); });
    lbNext.addEventListener('click', function () { step(1); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lb-body')) closeLb();
    });

    document.addEventListener('keydown', function (e) {
      if (lb.hidden) {
        if (e.key === 'Escape' && menuOpen) setMenu(false);
        return;
      }
      if (e.key === 'Escape') { closeLb(); }
      else if (e.key === 'ArrowLeft') { step(-1); }
      else if (e.key === 'ArrowRight') { step(1); }
      else if (e.key === 'Tab') {
        var focusables = $$('button', lb).filter(function (el) { return !el.disabled; });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });
  }

  /* ---------------- Inquiry form ---------------- */
  var form = $('#inquiry');
  var status = $('#form-status');
  var copyBtn = $('#copy-btn');
  var submitBtn = form ? form.querySelector('button[type="submit"]') : null;
  var EMAIL = 'neuroo_p@naver.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;

  function say(msg, isError) {
    if (!status) return;
    status.textContent = msg;
    status.classList.toggle('is-error', !!isError);
  }

  function readForm() {
    return {
      name: $('#f-name').value.trim(),
      contact: $('#f-contact').value.trim(),
      type: $('#f-type').value,
      area: $('#f-area').value.trim(),
      message: $('#f-message').value.trim()
    };
  }

  function asText(d) {
    return [
      '느루프로젝트 공간 상담 문의',
      '',
      '성함: ' + (d.name || '-'),
      '연락처: ' + (d.contact || '-'),
      '공간 유형: ' + d.type,
      '면적·위치: ' + (d.area || '-'),
      '',
      '문의 내용',
      d.message || '-'
    ].join('\n');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = readForm();
      if (!d.name) { say('성함을 적어주세요.', true); $('#f-name').focus(); return; }
      if (!d.contact) { say('연락처를 적어주세요.', true); $('#f-contact').focus(); return; }
      if (!d.message) { say('문의 내용을 적어주세요.', true); $('#f-message').focus(); return; }

      if (submitBtn && submitBtn.disabled) return;

      var originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '전송 중...';
      }
      say('', false);

      function restore() {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }

      fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: d.name,
          contact: d.contact,
          type: d.type,
          area: d.area || '-',
          message: d.message,
          _subject: '[느루프로젝트 홈페이지 문의] ' + (d.name || d.contact),
          _template: 'table',
          _captcha: 'false'
        })
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          var ok = res.ok && (data.success === true || data.success === 'true');
          if (!ok) throw new Error((data && data.message) || ('HTTP ' + res.status));
          return data;
        });
      }).then(function () {
        restore();
        form.reset();
        say('문의가 접수되었습니다. 확인 후 연락드리겠습니다.', false);
      }).catch(function () {
        restore();
        say('전송에 문제가 있어 내용을 복사해 ' + EMAIL + '으로 보내주세요.', true);
      });
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var d = readForm();
      if (!d.name && !d.contact && !d.message) {
        say('문의 내용을 먼저 적어주세요.', true);
        return;
      }
      var text = asText(d);

      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        document.body.removeChild(ta);
        say(ok
          ? EMAIL + ' 으로 붙여넣어 보내주세요.'
          : '복사가 어려우면 ' + EMAIL + ' 으로 직접 적어 보내주세요.', !ok);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          say('문의 내용을 복사했습니다. ' + EMAIL + ' 으로 붙여넣어 보내주세요.', false);
        }).catch(fallback);
      } else {
        fallback();
      }
    });
  }

  /* ---------------- Scroll reveal ---------------- */
  var revealTargets = $$('.hero-figure, .sec-head, .filters, .work, .work-note, .studio-lead, .studio-body, .studio-shot, .studio-pano, .contact-direct, .inquiry');

  if (!prefersReduced && 'IntersectionObserver' in window) {
    revealTargets.forEach(function (el, i) {
      el.classList.add('reveal');
      if (el.classList.contains('work') || el.classList.contains('work-note')) {
        el.style.setProperty('--d', ((i % 2) * 90) + 'ms');
      }
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Active nav link ---------------- */
  var navLinks = $$('.nav a');
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  if ('IntersectionObserver' in window && sections.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { if (s) navIo.observe(s); });
  }
})();
