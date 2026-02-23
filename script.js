// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to animatable elements
document.querySelectorAll(
    '.theory-card, .indicator-card, .timeline-item, .region-card, .challenge-card, .future-card, .info-card, .indicators-table-wrapper, .future-scenarios, .economics-quote, .economics-intro'
).forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===== CHART.JS CHARTS =====
const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        },
        tooltip: {
            backgroundColor: '#1a1a2e',
            titleFont: { family: 'Inter', size: 12, weight: '600' },
            bodyFont: { family: 'Inter', size: 11 },
            padding: 12,
            cornerRadius: 8,
            displayColors: false
        }
    },
    scales: {
        x: {
            grid: { display: false },
            ticks: {
                font: { family: 'Inter', size: 10 },
                color: '#999'
            },
            border: { display: false }
        },
        y: {
            grid: {
                color: 'rgba(0,0,0,0.04)',
                drawBorder: false
            },
            ticks: {
                font: { family: 'Inter', size: 10 },
                color: '#999'
            },
            border: { display: false }
        }
    },
    elements: {
        point: {
            radius: 3,
            hoverRadius: 6,
            borderWidth: 2,
            backgroundColor: '#fff'
        },
        line: {
            tension: 0.4,
            borderWidth: 2.5
        }
    }
};

function createGradient(ctx, color1, color2) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    return gradient;
}

// GDP Per Capita Chart
const gdpCtx = document.getElementById('gdpChart');
if (gdpCtx) {
    const ctx = gdpCtx.getContext('2d');
    new Chart(gdpCtx, {
        type: 'line',
        data: {
            labels: ['1990', '1995', '2000', '2005', '2010', '2015', '2020', '2024'],
            datasets: [{
                label: 'GDP Per Capita (PPP, 2017 $)',
                data: [1800, 2100, 2600, 3400, 4200, 5100, 5600, 6500],
                borderColor: '#1a6b4a',
                backgroundColor: createGradient(ctx, 'rgba(26,107,74,0.15)', 'rgba(26,107,74,0.01)'),
                fill: true,
                pointBorderColor: '#1a6b4a'
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: (v) => '$' + v.toLocaleString()
                    }
                }
            }
        }
    });
}

// Poverty Rate Chart
const povertyCtx = document.getElementById('povertyChart');
if (povertyCtx) {
    const ctx = povertyCtx.getContext('2d');
    new Chart(povertyCtx, {
        type: 'line',
        data: {
            labels: ['1990', '1995', '2000', '2005', '2010', '2015', '2020', '2024'],
            datasets: [{
                label: 'Extreme Poverty Rate (%)',
                data: [38, 33, 29, 21, 16, 10.7, 9.3, 8.5],
                borderColor: '#d4a03c',
                backgroundColor: createGradient(ctx, 'rgba(212,160,60,0.15)', 'rgba(212,160,60,0.01)'),
                fill: true,
                pointBorderColor: '#d4a03c'
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: (v) => v + '%'
                    }
                }
            }
        }
    });
}

// Life Expectancy Chart
const lifeCtx = document.getElementById('lifeChart');
if (lifeCtx) {
    const ctx = lifeCtx.getContext('2d');
    new Chart(lifeCtx, {
        type: 'line',
        data: {
            labels: ['1990', '1995', '2000', '2005', '2010', '2015', '2020', '2024'],
            datasets: [{
                label: 'Life Expectancy (years)',
                data: [63, 64, 65, 66.5, 68, 69.5, 70, 71],
                borderColor: '#2563eb',
                backgroundColor: createGradient(ctx, 'rgba(37,99,235,0.15)', 'rgba(37,99,235,0.01)'),
                fill: true,
                pointBorderColor: '#2563eb'
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: (v) => v + ' yrs'
                    },
                    min: 58,
                    max: 76
                }
            }
        }
    });
}

// Literacy Rate Chart
const litCtx = document.getElementById('literacyChart');
if (litCtx) {
    const ctx = litCtx.getContext('2d');
    new Chart(litCtx, {
        type: 'line',
        data: {
            labels: ['1990', '1995', '2000', '2005', '2010', '2015', '2020', '2024'],
            datasets: [{
                label: 'Adult Literacy Rate (%)',
                data: [68, 72, 76, 79, 82, 84, 86, 87],
                borderColor: '#9333ea',
                backgroundColor: createGradient(ctx, 'rgba(147,51,234,0.15)', 'rgba(147,51,234,0.01)'),
                fill: true,
                pointBorderColor: '#9333ea'
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: (v) => v + '%'
                    },
                    min: 60,
                    max: 95
                }
            }
        }
    });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function highlightNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                link.style.color = '#1a6b4a';
                link.style.background = 'rgba(26,107,74,0.06)';
            } else {
                link.style.color = '';
                link.style.background = '';
            }
        }
    });
}

window.addEventListener('scroll', highlightNav);
highlightNav();
