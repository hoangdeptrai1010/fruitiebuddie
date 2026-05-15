// data.js - Data Management & LocalStorage
const State = {
    products: [],
    packaging: [],
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),

    async loadData() {
        if (window.__FRUITIE_DATA__) {
            this.products = window.__FRUITIE_DATA__.products || [];
            this.packaging = window.__FRUITIE_DATA__.packaging || [];
            return;
        }

        try {
            const res = await fetch('data/products.json');
            const data = await res.json();
            this.products = data.products;
            this.packaging = data.packaging;
        } catch (err) {
            console.error("Lỗi load data:", err);
            this.products = [];
            this.packaging = [];
        }
    },

    getProduct(id) {
        return this.products.find(p => p.id === id);
    },

    addToCart(item) {
        this.cart.push(item);
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    },

    clearCart() {
        this.cart = [];
        localStorage.setItem('cart', JSON.stringify([]));
        this.updateCartCount();
    },

    updateCartCount() {
        const countEl = document.getElementById('cartCount');
        if (countEl) countEl.innerText = this.cart.length;
    },

    formatPrice(price) {
        return price.toLocaleString('vi-VN') + 'đ';
    }
};

// ====================== 3D TILT ENGINE ======================
const Tilt3D = {
    init(selector, options = {}) {
        const defaults = {
            maxTilt: 15,
            perspective: 1000,
            scale: 1.05,
            speed: 400,
            glare: true,
            glareOpacity: 0.15
        };
        const cfg = { ...defaults, ...options };

        document.querySelectorAll(selector).forEach(el => {
            // Add perspective wrapper style
            el.style.transformStyle = 'preserve-3d';
            el.style.transition = `transform ${cfg.speed}ms cubic-bezier(.03,.98,.52,.99)`;

            // Glare overlay
            if (cfg.glare) {
                const glare = document.createElement('div');
                glare.className = 'tilt-glare';
                glare.style.cssText = `
                    position: absolute; inset: 0; pointer-events: none;
                    border-radius: inherit; overflow: hidden; z-index: 2;
                `;
                const glareInner = document.createElement('div');
                glareInner.className = 'tilt-glare-inner';
                glareInner.style.cssText = `
                    position: absolute; top: 50%; left: 50%;
                    width: 200%; height: 200%;
                    transform: translate(-50%, -50%) rotate(180deg);
                    background: linear-gradient(0deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${cfg.glareOpacity}) 100%);
                    opacity: 0; transition: opacity ${cfg.speed}ms ease;
                `;
                glare.appendChild(glareInner);
                if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
                el.appendChild(glare);
            }

            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -cfg.maxTilt;
                const rotateY = ((x - centerX) / centerX) * cfg.maxTilt;

                el.style.transform = `perspective(${cfg.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${cfg.scale},${cfg.scale},${cfg.scale})`;

                // Update glare
                const glareEl = el.querySelector('.tilt-glare-inner');
                if (glareEl) {
                    const angle = Math.atan2(y - centerY, x - centerX) * (180 / Math.PI) - 90;
                    glareEl.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
                    glareEl.style.opacity = '1';
                }
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = `perspective(${cfg.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`;
                const glareEl = el.querySelector('.tilt-glare-inner');
                if (glareEl) glareEl.style.opacity = '0';
            });
        });
    }
};

// ====================== PARALLAX BACKGROUND ENGINE ======================
const Parallax = {
    init(sectionSelector) {
        const section = document.querySelector(sectionSelector);
        if (!section) return;

        section.addEventListener('mousemove', (e) => {
            const rect = section.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            // Move floating elements based on mouse
            section.querySelectorAll('.parallax-layer').forEach(layer => {
                const depth = parseFloat(layer.dataset.depth || 0.5);
                const moveX = x * depth * 60;
                const moveY = y * depth * 60;
                layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });

        section.addEventListener('mouseleave', () => {
            section.querySelectorAll('.parallax-layer').forEach(layer => {
                layer.style.transform = 'translate(0, 0)';
                layer.style.transition = 'transform 0.6s ease-out';
            });
        });

        section.addEventListener('mouseenter', () => {
            section.querySelectorAll('.parallax-layer').forEach(layer => {
                layer.style.transition = 'transform 0.1s linear';
            });
        });
    }
};

// ====================== INTERACTIVE 3D STAGE ENGINE ======================
const InteractiveStage3D = {
    init(selector) {
        document.querySelectorAll(selector).forEach(stage => this.mount(stage));
    },

    mount(stage) {
        if (!stage || stage.dataset.stageMounted === '1') return;
        stage.dataset.stageMounted = '1';

        const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
        const startX = parseFloat(stage.dataset.initialX || '-16');
        const startY = parseFloat(stage.dataset.initialY || '18');
        const autoSpin = parseFloat(stage.dataset.autoSpin || '0.08');

        let currentX = startX;
        let currentY = startY;
        let targetX = startX;
        let targetY = startY;
        let dragging = false;
        let lastClientX = 0;
        let lastClientY = 0;
        let totalMove = 0;

        const render = () => {
            if (!dragging) {
                targetY += autoSpin;
            }

            currentX += (targetX - currentX) * 0.14;
            currentY += (targetY - currentY) * 0.14;

            stage.style.setProperty('--rotate-x', `${currentX.toFixed(2)}deg`);
            stage.style.setProperty('--rotate-y', `${currentY.toFixed(2)}deg`);

            requestAnimationFrame(render);
        };

        const readPoint = event => ({
            x: typeof event.clientX === 'number' ? event.clientX : lastClientX,
            y: typeof event.clientY === 'number' ? event.clientY : lastClientY
        });

        const onPointerDown = event => {
            const point = readPoint(event);
            dragging = true;
            totalMove = 0;
            lastClientX = point.x;
            lastClientY = point.y;
            stage.classList.add('dragging');

            if (typeof stage.setPointerCapture === 'function' && typeof event.pointerId === 'number') {
                stage.setPointerCapture(event.pointerId);
            }
        };

        const onPointerMove = event => {
            if (!dragging) return;

            const point = readPoint(event);
            const deltaX = point.x - lastClientX;
            const deltaY = point.y - lastClientY;

            lastClientX = point.x;
            lastClientY = point.y;
            totalMove += Math.abs(deltaX) + Math.abs(deltaY);

            targetY += deltaX * 0.6;
            targetX = clamp(targetX - deltaY * 0.45, -42, 42);
        };

        const onPointerUp = event => {
            dragging = false;
            stage.classList.remove('dragging');

            if (typeof stage.releasePointerCapture === 'function' && typeof event.pointerId === 'number') {
                try {
                    stage.releasePointerCapture(event.pointerId);
                } catch (err) {
                    // Ignore release errors when the pointer was already cleared.
                }
            }

            if (totalMove > 10) {
                stage.dataset.dragged = '1';
                window.setTimeout(() => {
                    stage.dataset.dragged = '0';
                }, 220);
            }
        };

        stage.addEventListener('pointerdown', onPointerDown);
        stage.addEventListener('pointermove', onPointerMove);
        stage.addEventListener('pointerup', onPointerUp);
        stage.addEventListener('pointercancel', onPointerUp);
        stage.addEventListener('pointerleave', () => {
            if (!dragging) return;
            dragging = false;
            stage.classList.remove('dragging');
        });
        stage.addEventListener('click', event => {
            if (stage.dataset.dragged === '1') {
                event.preventDefault();
                event.stopPropagation();
            }
        });

        render();
    }
};

// ====================== INIT COMMON ======================
document.addEventListener('DOMContentLoaded', () => {
    State.updateCartCount();

    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            if (State.cart.length > 0) {
                window.location.href = 'admin.html';
            } else {
                alert('Giỏ hàng của bạn đang trống.');
            }
        });
    }

    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('Chức năng đăng nhập đang được cập nhật!');
        });
    }
});
