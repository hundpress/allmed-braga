const CONFIG = { showTeam: true, showGallery: true, showClients: false };

    const CONTENT = {
      pt: {
        nav: { about: "Sobre", services: "Serviços", team: "Equipa", gallery: "Espaço", contacts: "Contactos", cta: "Ligar", heroBtn: "Agendar Consulta" },
        hero: { tag: "Saúde Oral e Bem-estar", static: "O seu sorriso merece", titles: ["Cuidado", "Beleza", "Confiança"], sub: "Clínica moderna com tecnologia de ponta e especialistas dedicados a devolver-lhe a alegria de sorrir." },
        about: { over: "Sobre a Allmed", intro: "Excelência clínica e atendimento humanizado em Braga.", desc: ["A ALLMED é uma clínica moderna situada na Avenida da Liberdade, equipada com os mais recentes avanços tecnológicos para proporcionar tratamentos dentários de alta qualidade.", "Contamos com um corpo clínico especializado e focado em tratamentos personalizados, garantindo que cada paciente recebe o melhor acompanhamento para a sua saúde oral."] },
        reviews: { over: "Avaliações", title: "O que os nossos pacientes dizem", items: [
          { t: '"Excelente atendimento e profissionalismo. Fiz um implante e o resultado foi perfeito!"', a: "Maria Silva" },
          { t: '"A clínica mais moderna de Braga. Senti-me muito seguro com toda a tecnologia utilizada."', a: "João Pereira" },
          { t: '"Equipa fantástica e muito atenciosa. Recomendo vivamente para toda a família."', a: "Ana Santos" }
        ]},
        services: { over: "Os Nossos Serviços", title: "Os Nossos Serviços", items: [
          { t: "Implantologia", d: "Recuperação de dentes perdidos com implantes de alta qualidade para um sorriso funcional e natural." },
          { t: "Ortodontia", d: "Alinhamento dentário com as técnicas mais modernas, adequadas a crianças e adultos." },
          { t: "Estética Dentária", d: "Tratamentos de branqueamento e facetas para realçar a beleza e harmonia do seu rosto." }
        ]},
        team: { over: "Corpo Clínico", title: "Especialistas Dedicados", intro: "A nossa equipa multidisciplinar combina experiência e inovação para cuidar de si.", members: [
          { n: "Dra. Beatriz Silva", r: "Diretor Clínico / Implantologia", img: "./images/a.jpg", desc: "Profissionais focados na constante atualização científica." },
          { n: "Dr. Rui Oliveira", r: "Ortodontia", img: "./images/b.jpg", desc: "Profissionais focados na constante atualização científica." },
          { n: "Dr. André Sofia", r: "Medicina Dentária Geral", img: "./images/c.jpg", desc: "Profissionais focados na constante atualização científica." }
        ]},
        gallery: { over: "A Clínica", title: "Espaço Moderno", intro: "Conheça as nossas instalações preparadas para o seu total conforto e segurança durante as consultas." },
        contacts: { 
          title: "Contactos", sub: "Av. da Liberdade nº747 1ºAndar, 4710-251 Braga", 
          email: "geral@allmedbraga.pt", phone: "+351 253 123 456", address: "Av. da Liberdade nº747 1ºAndar, 4710-251 Braga",
          btnEmail: "Enviar Email", btnPhone: "Ligar Agora", btnMap: "Ver no Mapa", hoursTitle: "Horário de Atendimento",
          hours: [ { d: "Segunda - Sexta", t: "09:00 - 18:00" }, { d: "Sábado", t: "09:00 - 13:00" }, { d: "Domingo", t: "Fechado" } ]
        },
        footer: "© 2026 Allmed Braga. Todos os direitos reservados."
      },
      en: {
        nav: { about: "About", services: "Services", team: "Team", gallery: "Gallery", contacts: "Contact", cta: "Call", heroBtn: "Book Now" },
        hero: { tag: "Oral Health", static: "Your smile deserves", titles: ["Care", "Beauty", "Confidence"], sub: "Modern clinic with cutting-edge technology and specialists dedicated to giving you back the joy of smiling." },
        about: { over: "About Allmed", intro: "Clinical excellence and humanized care in Braga.", desc: ["ALLMED is a modern clinic located on Avenida da Liberdade, equipped with the latest technological advances to provide high-quality dental treatments.", "We have a specialized clinical staff focused on personalized treatments, ensuring each patient receives the best monitoring for their oral health."] },
        reviews: { over: "Reviews", title: "What our patients say", items: [
          { t: '"Excellent service and professionalism. I had an implant and the result was perfect!"', a: "Maria Silva" },
          { t: '"The most modern clinic in Braga. I felt very safe with all the technology used."', a: "João Pereira" },
          { t: '"Fantastic and very attentive team. I highly recommend them for the whole family."', a: "Ana Santos" }
        ]},
        services: { over: "Expertise", title: "Our Services", items: [
          { t: "Implantology", d: "Recovery of lost teeth with high-quality implants for a functional and natural smile." },
          { t: "Orthodontics", d: "Dental alignment with the most modern techniques, suitable for children and adults." },
          { t: "Aesthetic Dentistry", d: "Whitening treatments and veneers to enhance the beauty and harmony of your face." }
        ]},
        team: { over: "Professionals", title: "Our Team", intro: "Meet the specialists behind our success.", members: [
          { n: "Dra. Beatriz Silva", r: "Clinical Director / Implantology", img: "./images/a.jpg", desc: "Professionals focused on constant scientific updating." },
          { n: "Dr. Rui Oliveira", r: "Orthodontics", img: "./images/b.jpg", desc: "Professionals focused on constant scientific updating." },
          { n: "Dr. André Sofia", r: "General Dentistry", img: "./images/c.jpg", desc: "Professionals focused on constant scientific updating." }
        ]},
        gallery: { over: "Gallery", title: "Modern Space", intro: "Get to know our facilities prepared for your total comfort and safety during appointments." },
        contacts: { 
          title: "Let's Talk.", sub: "Av. da Liberdade nº747 1ºAndar, 4710-251 Braga", 
          email: "geral@allmedbraga.pt", phone: "+351 253 123 456", address: "Av. da Liberdade nº747 1ºAndar, 4710-251 Braga",
          btnEmail: "Send Email", btnPhone: "Call Now", btnMap: "View on Map", hoursTitle: "Business Hours",
          hours: [ { d: "Monday - Friday", t: "09:00 - 18:00" }, { d: "Saturday", t: "09:00 - 13:00" }, { d: "Sunday", t: "Closed" } ]
        },
        footer: "© 2026 Allmed Braga. All rights reserved."
      }
    };

    let currentLang = "pt";

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    function openMobileMenu() { mobileMenu.classList.add('active'); }
    function closeMobileMenu() { mobileMenu.classList.remove('active'); }
    menuBtn.addEventListener('click', (e) => { e.stopPropagation(); mobileMenu.classList.contains('active') ? closeMobileMenu() : openMobileMenu(); });
    document.addEventListener('click', (e) => { if (mobileMenu.classList.contains('active') && !mobileMenu.contains(e.target)) closeMobileMenu(); });

    function init3DCards() {
      if (window.matchMedia("(max-width: 768px)").matches) return;
      const cards = document.querySelectorAll('.team-card');
      cards.forEach(card => {
        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -12; 
          const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 12;
          card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = `rotateX(0deg) rotateY(0deg)`;
          card.style.transition = `transform 0.5s ease`; 
        });
        card.addEventListener('mouseenter', () => { card.style.transition = `none`; });
      });
    }

    function updateLanguage(code) {
      currentLang = code;
      const d = CONTENT[code];
      
      const navLinksHtml = `
        <li><a href="#about" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.about}</a></li>
        <li><a href="#services" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.services}</a></li>
        ${CONFIG.showTeam ? `<li><a href="#team-sec" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.team}</a></li>` : ''}
        ${CONFIG.showGallery ? `<li><a href="#gallery-sec" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.gallery}</a></li>` : ''}
        <li><a href="#contacts" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.contacts}</a></li>
      `;
      document.getElementById('nav-list').innerHTML = navLinksHtml;
      document.getElementById('mobile-nav-list').innerHTML = navLinksHtml;

      const phoneLink = d.contacts.phone.replace(/\s+/g, '');
      document.getElementById('cta-nav').href = `tel:${phoneLink}`;
      document.getElementById('cta-nav-text').textContent = d.nav.cta;

      document.getElementById('active-flag').textContent = code === 'pt' ? '🇵🇹' : '🇬🇧';
      document.getElementById('active-lang').textContent = code.toUpperCase();
      
      document.getElementById('hero-tag').textContent = d.hero.tag;
      document.getElementById('hero-static').textContent = d.hero.static;
      document.getElementById('hero-sub').textContent = d.hero.sub;
      document.getElementById('hero-cta-text').textContent = d.nav.heroBtn;

      document.getElementById('about-mini').textContent = d.about.over;
      document.getElementById('about-intro').textContent = d.about.intro;
      document.getElementById('about-desc').innerHTML = d.about.desc.map(p => `<p>${p}</p>`).join('');

      document.getElementById('reviews-overline').textContent = d.reviews.over;
      document.getElementById('reviews-title').textContent = d.reviews.title;
      document.getElementById('reviews-grid').innerHTML = d.reviews.items.map(r => `
        <div class="p-8 bg-slate-50 rounded-[24px] text-left shadow-sm">
          <p class="text-slate-500 italic f-sm">${r.t}</p>
          <p class="font-bold mt-4 text-slate-950 f-base">- ${r.a}</p>
        </div>
      `).join('');
      
      document.getElementById('services-overline').textContent = d.services.over;
      document.getElementById('services-title').textContent = d.services.title;
      document.getElementById('services-grid').innerHTML = d.services.items.map(s => `
        <div class="p-8 border border-slate-100 bg-white rounded-2xl shadow-sm reveal hover:shadow-xl transition-all duration-300 hover:border-slate-900 hover:-translate-y-1">
          <h4 class="font-bold text-slate-950 mb-3">${s.t}</h4><p class="f-sm text-slate-500 leading-relaxed">${s.d}</p>
        </div>
      `).join('');

      if(CONFIG.showTeam) {
        document.getElementById('team-sec').classList.remove('hidden');
        document.getElementById('team-overline').textContent = d.team.over;
        document.getElementById('team-title').textContent = d.team.title;
        document.getElementById('team-intro').textContent = d.team.intro;
        
        document.getElementById('team-grid').innerHTML = d.team.members.map(m => `
          <div class="team-card-container reveal group">
            <div class="team-card relative w-full h-auto md:aspect-[3/4] rounded-2xl bg-slate-50 md:bg-white shadow-sm border border-slate-100 md:border-none cursor-default overflow-hidden md:overflow-visible">
              <div class="team-card-inner relative md:absolute inset-0 md:inset-4 flex flex-col items-center justify-center text-center bg-white md:bg-white/70 md:backdrop-blur-md p-8 md:p-6 rounded-xl md:border border-slate-200/50 md:shadow-inner h-full">
                <div class="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-sm mb-4">
                  <img src="${m.img}" alt="${m.n}" class="w-full h-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-110">
                </div>
                <h3 class="text-xl font-bold text-slate-950 mb-1">${m.n}</h3>
                <p class="f-xs font-semibold uppercase tracking-widest" style="color:var(--primary)">${m.r}</p>
                <p class="md:hidden f-sm text-slate-500 mt-4 leading-relaxed">${m.desc}</p>
                <div class="hidden md:flex absolute inset-0 p-6 items-center justify-center bg-slate-900/95 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p class="text-white f-sm font-light leading-relaxed text-balance">${m.desc}</p>
                </div>
              </div>
            </div>
          </div>
        `).join('');
        init3DCards();
      }

      if(CONFIG.showGallery) {
        document.getElementById('gallery-sec').classList.remove('hidden');
        document.getElementById('gallery-overline').textContent = d.gallery.over;
        document.getElementById('gallery-title').textContent = d.gallery.title;
        document.getElementById('gallery-intro').textContent = d.gallery.intro;
      }
      
      document.getElementById('contact-title').textContent = d.contacts.title;
      document.getElementById('contact-sub').textContent = d.contacts.sub;
      
      const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.contacts.address)}`;
      document.getElementById('contact-pills').innerHTML = `
        <a href="mailto:${d.contacts.email}" class="w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white rounded-full font-bold f-xs uppercase tracking-widest hover:opacity-90 transition flex items-center justify-center gap-2" style="background-color: var(--primary);"><i data-lucide="mail" class="w-4 h-4"></i> ${d.contacts.btnEmail}</a>
        <a href="tel:${phoneLink}" class="w-full sm:w-auto px-8 py-3.5 bg-slate-800 text-white rounded-full font-bold f-xs uppercase tracking-widest hover:bg-slate-900 transition flex items-center justify-center gap-2"><i data-lucide="phone" class="w-4 h-4"></i> ${d.contacts.btnPhone}</a>
        <a href="${mapLink}" target="_blank" class="w-full sm:w-auto px-8 py-3.5 bg-white border border-slate-200 text-slate-950 rounded-full font-bold f-xs uppercase tracking-widest hover:border-slate-400 transition flex items-center justify-center gap-2"><i data-lucide="map-pin" class="w-4 h-4"></i> ${d.contacts.btnMap}</a>
      `;

      document.getElementById('hours-title').textContent = d.contacts.hoursTitle;
      document.getElementById('hours-box').innerHTML = d.contacts.hours.map((h) => `
        <div class="flex flex-col sm:flex-row justify-between items-center py-3.5 border-b border-slate-50 last:border-0 gap-1 sm:gap-6">
          <span class="f-sm font-medium text-slate-400 w-full sm:w-auto text-center sm:text-left">${h.d}</span>
          <span class="f-sm font-bold w-full sm:w-auto text-center sm:text-right ${h.t.toLowerCase().includes('fechado') || h.t.toLowerCase().includes('closed') ? 'text-red-400' : 'text-slate-950'}">${h.t}</span>
        </div>
      `).join('');

      document.getElementById('footer-copy').textContent = d.footer;

      initRotator();
      document.getElementById('lang-menu').classList.add('hidden');
      lucide.createIcons();

      if (window.ScrollTrigger) {
        setTimeout(() => { gsap.to(".reveal", { opacity: 1, y: 0, duration: 0.3, overwrite: "auto" }); ScrollTrigger.refresh(); }, 50);
      }
    }

    let rotInterval;
    function initRotator() {
      if(rotInterval) clearInterval(rotInterval);
      const list = CONTENT[currentLang].hero.titles;
      const container = document.getElementById('title-rotator');
      container.innerHTML = list.map(t => `<span class="title-item">${t}</span>`).join('');
      const items = container.querySelectorAll('.title-item');
      let idx = 0; gsap.set(items[0], { opacity: 1, y: 0 });
      rotInterval = setInterval(() => {
        const cur = items[idx]; idx = (idx+1)%items.length; const nxt = items[idx];
        gsap.to(cur, { y: "-100%", opacity: 0, duration: 0.8, ease: "power4.inOut" });
        gsap.fromTo(nxt, { y: "100%", opacity: 0 }, { y: "0%", opacity: 1, duration: 0.8, ease: "power4.inOut" });
      }, 3000);
    }

    window.onload = () => {
      document.getElementById('lang-menu').innerHTML = `
        <button onclick="updateLanguage('pt')" class="flex items-center gap-3 w-full px-4 py-3 text-xs font-bold hover:bg-slate-50 text-slate-900">🇵🇹 Português</button>
        <button onclick="updateLanguage('en')" class="flex items-center gap-3 w-full px-4 py-3 text-xs font-bold hover:bg-slate-50 text-slate-900">🇬🇧 English</button>
      `;
      document.getElementById('lang-btn').onclick = (e) => { e.stopPropagation(); document.getElementById('lang-menu').classList.toggle('hidden'); };

      if (CONFIG.showGallery) {
        const imgs = [
          "./images/1.jpg",
          "./images/2.jpg",
          "./images/3.jpg",
          "./images/4.jpg"
        ];
        document.getElementById('gallery-track').innerHTML = imgs.map(i => `<img src="${i}">`).join('').repeat(2);
      }

      updateLanguage('pt');
      gsap.to("#nav", { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", delay: 0.2 });
      ScrollTrigger.batch(".reveal", { onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.15 }) });
    };