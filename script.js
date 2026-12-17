import * as THREE from 'three';

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Original Theme Toggle Logic ---
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    function setTheme(theme) {
        if (theme === 'light') {
            body.classList.add('light-mode');
            toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-mode');
            toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        }
    }
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    toggleBtn.addEventListener('click', () => {
        body.classList.contains('light-mode') ? setTheme('dark') : setTheme('light');
    // --- 7. Project Filter Logic ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update button styles
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });
    
    });

    // --- 2. Original Particles.js (Line-Grid) ---
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#ffffff" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5 },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#ffffff", "opacity": 0.4, "width": 1 },
            "move": { "enable": true, "speed": 6 }
        },
        "interactivity": {
            "events": { "onhover": { "enable": true, "mode": "repulse" } }
        }, "retina_detect": true
    });

    // --- 3. Blue 3D Sphere Logic ---
    const container = document.getElementById('sphere-container');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const counts = 6000;
    const positions = new Float32Array(counts * 3);
    const originalPositions = new Float32Array(counts * 3);
    const radius = 3;

    for (let i = 0; i < counts * 3; i += 3) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        positions[i] = originalPositions[i] = x;
        positions[i+1] = originalPositions[i+1] = y;
        positions[i+2] = originalPositions[i+2] = z;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ color: 0x3b82f6, size: 0.04, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
    const sphereMesh = new THREE.Points(geo, mat);
    scene.add(sphereMesh);
    camera.position.z = 7;

    const mouse = new THREE.Vector2(999, 999);
    window.addEventListener('mousemove', (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    function animate() {
        requestAnimationFrame(animate);
        sphereMesh.rotation.y += 0.002;
        const posAttr = geo.attributes.position.array;
        for (let i = 0; i < counts; i++) {
            const i3 = i * 3;
            const dx = (mouse.x * 8) - posAttr[i3];
            const dy = (mouse.y * 8) - posAttr[i3+1];
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 1.5) {
                const angle = Math.atan2(dy, dx);
                posAttr[i3] -= Math.cos(angle) * 0.3;
                posAttr[i3+1] -= Math.sin(angle) * 0.3;
            } else {
                posAttr[i3] += (originalPositions[i3] - posAttr[i3]) * 0.05;
                posAttr[i3+1] += (originalPositions[i3+1] - posAttr[i3+1]) * 0.05;
                posAttr[i3+2] += (originalPositions[i3+2] - posAttr[i3+2]) * 0.05;
            }
        }
        geo.attributes.position.needsUpdate = true;
        renderer.render(scene, camera);
    }
    animate();

    // --- 4. Scroll Logic for Sphere Visibility ---
    window.addEventListener('scroll', () => {
        window.scrollY > 400 ? body.classList.add('scrolled') : body.classList.remove('scrolled');
    });

    // --- 5. Original Scroll Observer ---
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    sections.forEach(s => observer.observe(s));

    // --- 6. Original Modal & Certifications ---
    const modal = document.getElementById('certModal');
    const modalBody = document.querySelector('.modal-body');
    const certLinks = document.querySelectorAll('.card-link');
    const certs = { 
        cert1: 'foundations-of-cybersecurity.pdf', 
        cert2: 'manage-security-risks.pdf',
        cert_hack4delhi: 'cert_hack4delhi.png',
        cert_internshala_appreciation: 'cert_internshala_appreciation.png',
        cert_hacknagpur: 'cert_hacknagpur.png',
        cert_cdac: 'cert_cdac.png',
        cert_innovate3: 'cert_innovate3_final.png',
        cert_gdg_hackfest25: 'cert_gdg_hackfest25.png',
        cert_internshala_webinar2: 'cert_internshala_webinar2.png',
        cert_internshala_webinar1: 'cert_internshala_webinar1.png',
        cert_india_innovates: 'cert_india_innovates.jpg',
        cert_hackfest2_participation: 'cert_hackfest2_participation.png',
        cert_internshala_face: 'cert_internshala_face.png',
        analytics_yt: 'analytics_yt_super_mode.png',
        analytics_tomato: 'analytics_tomato_smasher.png'
    };

    certLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const url = certs[link.getAttribute('data-cert-target')];
            if (url) {
                if (url.toLowerCase().endsWith('.pdf')) {
                    modalBody.innerHTML = `<embed src="${url}" type="application/pdf" width="100%" height="600px" />`;
                } else {
                    modalBody.innerHTML = `<img src="${url}" style="width:100%; max-height:600px; object-fit:contain; display:block; margin:0 auto;" alt="Certificate Screenshot" />`;
                }
                modal.style.display = 'block';
            }
        });
    });
    document.querySelector('.close-btn').onclick = () => { modal.style.display = 'none'; modalBody.innerHTML = ''; };
    window.onclick = (e) => { if (e.target === modal) { modal.style.display = 'none'; modalBody.innerHTML = ''; } };
});