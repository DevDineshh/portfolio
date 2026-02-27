/* ===== NEURAL NETWORK CANVAS ===== */
(function () {
    const canvas = document.getElementById('neural-canvas');
    const ctx = canvas.getContext('2d');
    let width, height, nodes, animId;
    const MOUSE = { x: -9999, y: -9999 };

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function createNodes(count) {
        const arr = [];
        for (let i = 0; i < count; i++) {
            arr.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 2 + 0.8,
            });
        }
        return arr;
    }

    function getNodeColor() {
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        return isDark
            ? { node: 'rgba(167,139,250,0.5)', line: 'rgba(167,139,250,' }
            : { node: 'rgba(99,102,241,0.4)', line: 'rgba(99,102,241,' };
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        const colors = getNodeColor();

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    const alpha = (1 - dist / 140) * 0.12;
                    ctx.strokeStyle = colors.line + alpha + ')';
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }
        }

        nodes.forEach((n) => {
            const mdx = n.x - MOUSE.x;
            const mdy = n.y - MOUSE.y;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mDist < 100) {
                n.vx += (mdx / mDist) * 0.12;
                n.vy += (mdy / mDist) * 0.12;
            }

            n.x += n.vx;
            n.y += n.vy;
            n.vx *= 0.999;
            n.vy *= 0.999;

            if (n.x < 0 || n.x > width) n.vx *= -1;
            if (n.y < 0 || n.y > height) n.vy *= -1;

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = colors.node;
            ctx.fill();
        });

        animId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
        resize();
        nodes = createNodes(Math.min(70, Math.floor(width / 20)));
    });

    window.addEventListener('mousemove', (e) => {
        MOUSE.x = e.clientX;
        MOUSE.y = e.clientY;
    });

    resize();
    nodes = createNodes(Math.min(70, Math.floor(width / 20)));
    draw();
})();

/* ===== THEME TOGGLE ===== */
(function () {
    const toggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Load saved theme
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) html.setAttribute('data-theme', saved);

    toggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
    });
})();

/* ===== NAVBAR SCROLL + ACTIVE LINK ===== */
(function () {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.section, .hero');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        let current = '';
        sections.forEach((s) => {
            const top = s.offsetTop - 120;
            if (window.scrollY >= top) current = s.getAttribute('id');
        });

        navLinks.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('data-section') === current);
        });
    });
})();

/* ===== MOBILE MENU ===== */
(function () {
    const toggle = document.getElementById('menu-toggle');
    const links = document.getElementById('nav-links');

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('open');
        });
    });
})();

/* ===== TYPING EFFECT ===== */
(function () {
    const el = document.getElementById('typed-text');
    const phrases = [
        'AI / ML Engineer',
        'Generative AI Specialist',
        'NLP & LLM Engineer',
        'Computer Vision Expert',
        'Voice AI Developer',
        'Agentic AI Builder',
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false, pause = false;

    function type() {
        const current = phrases[phraseIdx];
        if (pause) { pause = false; setTimeout(type, 1800); return; }

        if (!deleting) {
            el.textContent = current.slice(0, ++charIdx);
            if (charIdx === current.length) { deleting = true; pause = true; }
        } else {
            el.textContent = current.slice(0, --charIdx);
            if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
        }
        setTimeout(type, deleting ? 35 : 70);
    }

    type();
})();

/* ===== SCROLL REVEAL ===== */
(function () {
    const observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
        { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

/* ===== ANIMATED COUNTERS ===== */
(function () {
    const counters = document.querySelectorAll('.stat-number');
    let counted = false;

    function animate() {
        counters.forEach((c) => {
            const target = +c.dataset.count;
            const start = performance.now();
            const duration = 2000;
            (function update(now) {
                const p = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - p, 4);
                c.textContent = Math.floor(eased * target);
                if (p < 1) requestAnimationFrame(update);
                else c.textContent = target;
            })(start);
        });
    }

    const observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting && !counted) { counted = true; animate(); } }),
        { threshold: 0.3 }
    );
    observer.observe(document.getElementById('hero'));
})();

/* ===== SKILL BAR ANIMATION ===== */
(function () {
    const observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
            if (e.isIntersecting) e.target.style.width = e.target.dataset.width + '%';
        }),
        { threshold: 0.3 }
    );
    document.querySelectorAll('.skill-fill').forEach((f) => observer.observe(f));
})();

/* ===== PROJECT FILTER ===== */
(function () {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    btns.forEach((btn) => {
        btn.addEventListener('click', () => {
            btns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            cards.forEach((card, i) => {
                const match = filter === 'all' || card.dataset.category === filter;
                if (match) {
                    card.classList.remove('hidden');
                    card.style.animation = `fadeInUp 0.4s ease ${i * 0.05}s both`;
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
})();

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

/* ===== CONTACT FORM — Real mailto sender ===== */
(function () {
    const form = document.getElementById('contact-form');
    const TO_EMAIL = 'dineshkumarmsh@gmail.com';

    // Real-time input focus effects
    form.querySelectorAll('input, textarea').forEach(function (el) {
        el.addEventListener('focus', function () {
            el.parentElement.classList.add('focused');
        });
        el.addEventListener('blur', function () {
            el.parentElement.classList.remove('focused');
            if (el.value.trim()) el.parentElement.classList.add('filled');
            else el.parentElement.classList.remove('filled');
        });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var btn = form.querySelector('.btn-submit');
        var name = (form.querySelector('#c-name').value || '').trim();
        var email = (form.querySelector('#c-email').value || '').trim();
        var subject = (form.querySelector('#c-subject').value || '').trim();
        var message = (form.querySelector('#c-message').value || '').trim();

        // Basic validation
        if (!name || !email || !message) {
            btn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please fill all required fields';
            btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            setTimeout(function () {
                btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                btn.style.background = '';
            }, 3000);
            return;
        }

        // Email regex check
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            btn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Invalid email address';
            btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            setTimeout(function () {
                btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                btn.style.background = '';
            }, 3000);
            return;
        }

        // Loading state
        var originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening Mail...';
        btn.disabled = true;

        // Build mailto body
        var fullSubject = subject
            ? subject
            : 'Portfolio Contact from ' + name;

        var body =
            'Name: ' + name + '\n' +
            'Email: ' + email + '\n\n' +
            'Message:\n' + message;

        var mailtoLink =
            'mailto:' + TO_EMAIL +
            '?subject=' + encodeURIComponent(fullSubject) +
            '&body=' + encodeURIComponent(body);

        // Open email client
        window.location.href = mailtoLink;

        // Show success & reset
        setTimeout(function () {
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Email Client Opened!';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            btn.disabled = false;
            setTimeout(function () {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                form.reset();
                form.querySelectorAll('.form-group').forEach(function (g) {
                    g.classList.remove('filled', 'focused');
                });
            }, 3500);
        }, 1200);
    });
})();
