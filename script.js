    // small helpers
    const qs = s=>document.querySelector(s), qsa=s=>document.querySelectorAll(s);
    document.getElementById('year').textContent = new Date().getFullYear();

    // mobile menu
    const hamburger = qs('.hamburger'), mobileMenu = qs('#mobileMenu'), closeMobile = qs('#closeMobile');
    hamburger.addEventListener('click',()=>{mobileMenu.style.display='block'; mobileMenu.setAttribute('aria-hidden','false')});
    closeMobile.addEventListener('click',()=>{mobileMenu.style.display='none'; mobileMenu.setAttribute('aria-hidden','true')});
    qsa('.mobile-link').forEach(a=>a.addEventListener('click',()=>{mobileMenu.style.display='none'}));

    // smooth scroll links
    qsa('a[href^="#"], .btn[data-scroll]').forEach(el=>{
      el.addEventListener('click',e=>{
        const target = el.getAttribute('href') || el.dataset.scroll;
        if(!target) return;
        e.preventDefault();
        const node = document.querySelector(target);
        if(node) node.scrollIntoView({behavior:'smooth',block:'start'});
      });
    });

    // hero video controls (play/pause)
    const heroVideo = qs('#heroVideo'), playPause = qs('#playPause');
    playPause.addEventListener('click',()=>{
      if(heroVideo.paused){heroVideo.play(); playPause.textContent='Pause'} else {heroVideo.pause(); playPause.textContent='Play'}
    });

    // lightbox & modal
    const overlay = qs('#overlay'), modalContent = qs('#modalContent'), closeModal = qs('#closeModal');
    qs('#openLightbox').addEventListener('click',()=>{
      modalContent.innerHTML = '<img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1400&auto=format&fit=crop" style="width:100%;border-radius:8px">';
      overlay.classList.add('open'); overlay.setAttribute('aria-hidden','false');
    });
    closeModal.addEventListener('click',()=>{overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true')});
    overlay.addEventListener('click',e=>{ if(e.target===overlay) {overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true')}})

    // read more
    qs('#readMore').addEventListener('click',()=>{const m=qs('#moreText');m.style.display = m.style.display==='none'?'block':'none'});

    // feature modals
    qsa('.feature-more').forEach(btn=>btn.addEventListener('click',e=>{
      const id = e.currentTarget.closest('.feature').dataset.feature;
      modalContent.innerHTML = `<h3>Feature ${id}</h3><p class='muted'>Detailed information about feature ${id}. This modal demonstrates functional interactivity for each card.</p>`;
      overlay.classList.add('open'); overlay.setAttribute('aria-hidden','false');
    }));

    // gallery filtering
    qsa('.filter').forEach(b=>b.addEventListener('click',e=>{
      qsa('.filter').forEach(x=>x.classList.remove('active')); e.currentTarget.classList.add('active');
      const f = e.currentTarget.dataset.filter;
      qsa('#galleryGrid img').forEach(img=>{
        img.style.display = (f==='all' || img.dataset.category===f) ? 'block' : 'none';
      })
    }));

    // gallery lightbox
    qsa('#galleryGrid img').forEach(img=>img.addEventListener('click',e=>{
      const src = e.currentTarget.src.replace('q=80','q=140');
      modalContent.innerHTML = `<img src='${src}' style='width:100%;border-radius:8px'>`;
      overlay.classList.add('open'); overlay.setAttribute('aria-hidden','false');
    }));

    // testimonials auto slide
    (function(){
      const wrap = qs('#testSlider'); let idx=0; setInterval(()=>{
        idx = (idx+1) % wrap.children.length; wrap.scrollTo({left: wrap.children[idx].offsetLeft, behavior:'smooth'});
      },3500)
    })();

    // pricing toggle
    qsa('.toggle-btn').forEach(b=>b.addEventListener('click',e=>{
      qsa('.toggle-btn').forEach(x=>x.classList.remove('active')); e.currentTarget.classList.add('active');
      const period = e.currentTarget.dataset.period;
      qsa('[data-monthly]').forEach(span=>{
        const m = span.dataset.monthly, a = span.dataset.annual; span.textContent = period==='monthly'? m : a;
      })
    }));

    // contact form (fake submit + validation)
    qs('#contactForm').addEventListener('submit',e=>{
      e.preventDefault(); const name=qs('#name').value.trim(), email=qs('#email').value.trim();
      if(!name||!email){alert('Please complete the form correctly.');return}
      // simulate submission
      const btn = e.target.querySelector('button'); btn.disabled=true; btn.textContent='Sending...';
      setTimeout(()=>{btn.disabled=false; btn.textContent='Send message'; alert('Thanks! Your message was sent. (simulation)')},900)
    });

    // newsletter
    qs('#newsletter').addEventListener('submit',e=>{
      e.preventDefault(); const n=qs('#nName').value.trim(), em=qs('#nEmail').value.trim();
      const msg = qs('#newsletterMsg');
      if(!n||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ msg.textContent='Please provide a valid name and email'; return }
      msg.textContent='Thanks — check your email for confirmation (simulation)'; qs('#nName').value=''; qs('#nEmail').value='';
    });

    // in-view animations + counters
    const io = new IntersectionObserver(entries=>{
      entries.forEach(ent=>{
        if(ent.isIntersecting){ ent.target.classList.add('in-view');
          // counters
          ent.target.querySelectorAll('[data-target]').forEach(el=>{
            const end = +el.dataset.target; if(el.dataset.did) return; el.dataset.did=1; let cur=0; const step=Math.max(1,Math.floor(end/80)); const t=setInterval(()=>{cur+=step; if(cur>=end){el.textContent=end; clearInterval(t)} else el.textContent=cur},18)
          })
        }
      })
    },{threshold:0.2});
    qsa('.fade-in, .stat').forEach(el=>io.observe(el));

    // subtle navbar background on scroll
    window.addEventListener('scroll',()=>{
      const h = document.querySelector('header'); if(window.scrollY>40){h.style.background='linear-gradient(180deg, rgba(255,255,255,0.8), rgba(246,249,252,0.8))'; h.style.boxShadow='0 6px 20px rgba(2,6,23,0.06)'} else {h.style.background='transparent'; h.style.boxShadow='none'}
    })

    // small accessibility: close overlay with escape
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true') } });

    // progressive enhancement: if video has no src, show background image
    if(!heroVideo.querySelector('source').getAttribute('src')){
      heroVideo.remove(); const md = document.querySelector('.media-card'); md.insertAdjacentHTML('afterbegin','<div style="height:320px;background:linear-gradient(180deg,#dff7f7,#eaf8fb);display:flex;align-items:center;justify-content:center;border-radius:12px"><div style="text-align:center"><h4 style="margin:0">Demo video</h4><p class="muted">Add a mp4 source in the video tag to use the demo video.</p></div></div>')
    }

    // small UX: bounce CTA on load
    window.addEventListener('load',()=>{ const cta = document.querySelector('.cta'); cta.animate([{transform:'scale(0.96)'},{transform:'scale(1)'}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'}); document.querySelectorAll('.fade-in').forEach((el,i)=>el.style.transitionDelay = `${i*90}ms`)});