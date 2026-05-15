// combo.js - Mix & Match logic with live 3D preview
const ComboApp = {
    order: {
        totalWeight: null,
        boxes: [],
        packagingId: null,
        packagingPrice: 0
    },

    async init() {
        await State.loadData();
        this.setupWeightSelection();
        this.renderPackaging();
        this.setupCheckout();
        this.renderBuilderPreview();
        this.updateSummary();

        setTimeout(() => {
            Tilt3D.init('.step-card', { maxTilt: 4, scale: 1.01, speed: 500, glareOpacity: 0.06 });
        }, 200);
    },

    setupWeightSelection() {
        const btns = document.querySelectorAll('.weight-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                btns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.order.totalWeight = parseInt(btn.dataset.weight, 10);
                this.order.boxes = [];
                this.renderSplitOptions();
                this.renderBoxFruitsUI();
                this.updateSummary();
            });
        });
    },

    renderSplitOptions() {
        const container = document.getElementById('splitOptions');
        const customDiv = document.getElementById('customSplit');
        if (!this.order.totalWeight) return;

        const weight = this.order.totalWeight;
        let splits = [];

        if (weight === 300) {
            splits = [
                { name: '3 hộp × 100g', boxes: [100, 100, 100] },
                { name: '1 hộp 200g + 1 hộp 100g', boxes: [200, 100] },
                { name: '1 hộp 300g', boxes: [300] }
            ];
        } else if (weight === 500) {
            splits = [
                { name: '5 hộp × 100g', boxes: [100, 100, 100, 100, 100] },
                { name: '2 hộp 200g + 1 hộp 100g', boxes: [200, 200, 100] },
                { name: '1 hộp 500g', boxes: [500] }
            ];
        } else if (weight === 1000) {
            splits = [
                { name: '10 hộp × 100g', boxes: Array(10).fill(100) },
                { name: '5 hộp × 200g', boxes: Array(5).fill(200) },
                { name: '2 hộp 500g', boxes: [500, 500] },
                { name: '1 hộp 1000g', boxes: [1000] }
            ];
        }

        let html = '';
        splits.forEach(split => {
            html += `<button class="option-btn split-btn" data-boxes='${JSON.stringify(split.boxes)}'>${split.name}</button>`;
        });
        html += '<button id="customSplitBtn" class="option-btn split-btn">Tùy chỉnh...</button>';

        container.innerHTML = html;
        customDiv.style.display = 'none';

        container.querySelectorAll('.split-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                container.querySelectorAll('.split-btn').forEach(el => el.classList.remove('active'));
                btn.classList.add('active');

                if (btn.id === 'customSplitBtn') {
                    customDiv.style.display = 'flex';
                    return;
                }

                customDiv.style.display = 'none';
                this.applySplit(JSON.parse(btn.dataset.boxes));
            });
        });

        document.getElementById('applyCustomSplit').onclick = () => {
            const input = document.getElementById('customSplitInput').value;
            const grams = input
                .split(',')
                .map(value => parseInt(value.trim(), 10))
                .filter(value => !Number.isNaN(value));
            const sum = grams.reduce((acc, value) => acc + value, 0);

            if (sum === weight && grams.every(value => value > 0)) {
                this.applySplit(grams);
                customDiv.style.display = 'none';
                document.getElementById('customSplitInput').value = '';
            } else {
                alert(`Tổng phải bằng ${weight}g và mỗi hộp > 0!`);
            }
        };
    },

    applySplit(boxesArr) {
        this.order.boxes = boxesArr.map(grams => ({ grams, productId: null }));
        this.renderBoxFruitsUI();
        this.updateSummary();
    },

    renderBoxFruitsUI() {
        const container = document.getElementById('boxFruitsContainer');
        if (!this.order.boxes.length) {
            container.innerHTML = '<p style="color:#888;">Vui lòng chọn cách chia hộp trước.</p>';
            return;
        }

        let html = '';
        this.order.boxes.forEach((box, idx) => {
            html += `
                <div class="box-fruit-item">
                    <div class="box-fruit-header">
                        <span><i class="fas fa-box-open"></i> Hộp ${idx + 1}</span>
                        <span style="color:var(--primary-orange); font-weight:700">${box.grams}g</span>
                    </div>
                    <div class="fruit-grid">
                        ${State.products.map(product => `
                            <div class="fruit-item ${box.productId === product.id ? 'active' : ''}" data-box="${idx}" data-product="${product.id}">
                                <img src="${product.image}" alt="${product.name}" class="fruit-thumb" onerror="this.style.display='none'; this.parentElement.querySelector('.fruit-icon-fb').style.display='flex';">
                                <i class="fas fa-lemon fruit-icon-fb" style="display:none; font-size:24px; color:var(--primary-orange);"></i>
                                <span class="fruit-name-lbl">${product.name}</span>
                                <small style="color:var(--primary-orange); font-size:11px">${State.formatPrice(product.pricePer100g)}/100g</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

        container.querySelectorAll('.fruit-item').forEach(item => {
            item.addEventListener('click', () => {
                const boxIndex = parseInt(item.dataset.box, 10);
                this.order.boxes[boxIndex].productId = item.dataset.product;
                this.renderBoxFruitsUI();
                this.updateSummary();
            });
        });
    },

    renderPackaging() {
        const container = document.getElementById('packageOptions');
        if (!container) return;

        let html = '';
        State.packaging.forEach((pkg, index) => {
            html += `
                <div class="package-item ${index === 0 ? 'active' : ''}" data-pkg-id="${pkg.id}" data-pkg-price="${pkg.price}">
                    <img src="${pkg.image}" alt="${pkg.name}" class="package-thumb" onerror="this.style.display='none'; this.parentElement.querySelector('.pkg-icon-fb').style.display='block';">
                    <i class="fas fa-box-open pkg-icon-fb" style="display:none; font-size:32px; color:var(--primary-orange); margin-bottom:8px;"></i>
                    <span>${pkg.name}</span>
                    <small>${pkg.price > 0 ? '+' + State.formatPrice(pkg.price) : 'Miễn phí'}</small>
                </div>
            `;
        });
        container.innerHTML = html;

        if (State.packaging.length > 0) {
            this.order.packagingId = State.packaging[0].id;
            this.order.packagingPrice = State.packaging[0].price;
        }

        container.querySelectorAll('.package-item').forEach(item => {
            item.addEventListener('click', () => {
                container.querySelectorAll('.package-item').forEach(el => el.classList.remove('active'));
                item.classList.add('active');
                this.order.packagingId = item.dataset.pkgId;
                this.order.packagingPrice = parseInt(item.dataset.pkgPrice, 10) || 0;
                this.updateSummary();
            });
        });
    },

    calculateTotal() {
        if (!this.order.boxes.length) return 0;

        let total = 0;
        this.order.boxes.forEach(box => {
            if (!box.productId) return;
            const product = State.getProduct(box.productId);
            if (product) total += (product.pricePer100g / 100) * box.grams;
        });

        return total + (this.order.packagingPrice || 0);
    },

    updateSummary() {
        if (!this.order.totalWeight || !this.order.boxes.length) {
            document.getElementById('summaryWeight').innerText = '0g';
            document.getElementById('summaryBoxes').innerText = '0 hộp';
            document.getElementById('summaryBoxDetails').innerHTML = '-';
            document.getElementById('summaryPackage').innerText = '-';
            document.getElementById('totalPrice').innerText = '0d';
            this.renderBuilderPreview();
            return;
        }

        document.getElementById('summaryWeight').innerText = `${this.order.totalWeight}g`;
        document.getElementById('summaryBoxes').innerText = `${this.order.boxes.length} hộp`;

        const details = this.order.boxes.map(box => {
            const product = State.getProduct(box.productId);
            return `<div style="padding:2px 0;">${box.grams}g - ${product ? product.name : '<em style="color:#999">Chưa chọn</em>'}</div>`;
        }).join('');
        document.getElementById('summaryBoxDetails').innerHTML = details || '-';

        const packaging = State.packaging.find(pkg => pkg.id === this.order.packagingId);
        document.getElementById('summaryPackage').innerText = packaging ? packaging.name : '-';
        document.getElementById('totalPrice').innerText = State.formatPrice(this.calculateTotal());

        this.renderBuilderPreview();
    },

    renderBuilderPreview() {
        const scene = document.getElementById('builder3dScene');
        if (!scene) return;

        const selectedProducts = this.order.boxes
            .map(box => State.getProduct(box.productId))
            .filter(Boolean);
        const dominantTheme = this.getDominantTheme(selectedProducts);
        const packagingType = this.order.packagingId === 'PACK_02' ? 'gift' : 'pouch';
        const boxCount = this.order.boxes.length;
        const titleEl = document.getElementById('builderPreviewTitle');
        const metaEl = document.getElementById('builderPreviewMeta');
        const stageEl = document.getElementById('builder3dStage');

        if (titleEl) {
            titleEl.innerText = boxCount
                ? `${boxCount} hộp đang được phối`
                : 'Mô hình combo của bạn';
        }

        if (metaEl) {
            const packageName = State.packaging.find(pkg => pkg.id === this.order.packagingId)?.name || 'Bao bì mặc định';
            metaEl.innerText = boxCount
                ? `Đang hiển thị ${packageName.toLowerCase()} với ${selectedProducts.length || 0} vị trái cây được chọn.`
                : 'Chọn khối lượng, trái cây và bao bì để mô hình 3D bắt đầu sống động hơn.';
        }

        scene.innerHTML = `
            <div class="builder-preview-model theme-${dominantTheme}">
                <div class="preview-badge">${this.order.totalWeight ? `${this.order.totalWeight}g` : 'Mix mode'}</div>
                <div class="preview-chip-count">${boxCount ? `${boxCount} hộp` : 'Chưa chia hộp'}</div>
                ${this.buildPackageMarkup(packagingType, dominantTheme)}
                <div class="preview-fruit-cloud">
                    ${this.buildFruitCloud(selectedProducts)}
                </div>
            </div>
        `;

        if (stageEl) {
            stageEl.dataset.initialY = packagingType === 'gift' ? '-14' : '18';
            stageEl.dataset.initialX = packagingType === 'gift' ? '-18' : '-14';
        }

        InteractiveStage3D.init('#builder3dStage');
    },

    buildPackageMarkup(packagingType, dominantTheme) {
        if (packagingType === 'gift') {
            return `
                <div class="preview-package preview-package--gift theme-${dominantTheme}">
                    <div class="face front"></div>
                    <div class="face back"></div>
                    <div class="face left"></div>
                    <div class="face right"></div>
                    <div class="face top"></div>
                    <div class="face bottom"></div>
                    <div class="gift-ribbon-v"></div>
                    <div class="gift-ribbon-h"></div>
                    <div class="gift-bow"></div>
                    <div class="preview-label">Gift edition</div>
                </div>
            `;
        }

        return `
            <div class="preview-package preview-package--pouch theme-${dominantTheme}">
                <div class="face front"></div>
                <div class="face back">
                    <div class="pouch-qr" style="position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); text-align: center; background: rgba(255,255,255,0.9); padding: 10px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); width: 80px;">
                        <img src="assets/images/qr-origin.png" alt="QR Nguồn gốc" style="width: 100%; border-radius: 4px; mix-blend-mode: multiply;">
                        <p style="font-size: 9px; font-weight: 700; color: #333; margin-top: 6px; line-height: 1.2;">QUÉT ĐỂ XEM NGUỒN GỐC</p>
                    </div>
                </div>
                <div class="face left"></div>
                <div class="face right"></div>
                <div class="face top"></div>
                <div class="face bottom"></div>
                <div class="preview-label">Fresh dried fruit</div>
            </div>
        `;
    },

    buildFruitCloud(selectedProducts) {
        const fallback = '<span class="preview-fruit-chip fruit-tone-mango pos-1"></span><span class="preview-fruit-chip fruit-tone-pineapple pos-2"></span><span class="preview-fruit-chip fruit-tone-kiwi pos-4"></span>';
        if (!selectedProducts.length) return fallback;

        return selectedProducts.slice(0, 5).map((product, index) => {
            const theme = this.getThemeFromProduct(product.id);
            return `<span class="preview-fruit-chip fruit-tone-${theme} pos-${index + 1}"></span>`;
        }).join('');
    },

    getDominantTheme(products) {
        if (!products.length) return 'mango';
        return this.getThemeFromProduct(products[0].id);
    },

    getThemeFromProduct(productId) {
        switch (productId) {
            case 'FRUIT_01': return 'mango';
            case 'FRUIT_02': return 'pineapple';
            case 'FRUIT_03': return 'kiwi';
            case 'FRUIT_04': return 'jackfruit';
            case 'FRUIT_05': return 'banana';
            case 'FRUIT_06': return 'sweetpotato';
            case 'FRUIT_07': return 'mixed';
            default: return 'mango';
        }
    },

    setupCheckout() {
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            if (!this.order.totalWeight || !this.order.boxes.length) {
                alert('Vui lòng chọn khối lượng và cách chia hộp!');
                return;
            }

            if (this.order.boxes.some(box => !box.productId)) {
                alert('Vui lòng chọn loại trái cây cho tất cả các hộp!');
                return;
            }

            const orderData = {
                totalWeight: this.order.totalWeight,
                boxes: this.order.boxes.map(box => ({
                    grams: box.grams,
                    productId: box.productId,
                    productName: State.getProduct(box.productId)?.name || ''
                })),
                packagingId: this.order.packagingId,
                packagingName: State.packaging.find(pkg => pkg.id === this.order.packagingId)?.name || '',
                packagingPrice: this.order.packagingPrice,
                totalPrice: this.calculateTotal(),
                date: new Date().toISOString()
            };

            State.addToCart(orderData);
            this.showPaymentModal(orderData.totalPrice);
        });
    },

    showPaymentModal(totalPrice) {
        const existing = document.getElementById('paymentModal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'paymentModal';
        modal.className = 'payment-modal-overlay';
        modal.innerHTML = `
            <div class="payment-modal">
                <button class="payment-modal-close" id="closePaymentModal">&times;</button>
                <h3><i class="fas fa-qrcode" style="color:var(--primary-orange)"></i> Thanh toán đơn hàng</h3>
                <p class="payment-total">Tổng: <strong>${State.formatPrice(totalPrice)}</strong></p>
                <div class="payment-tabs">
                    <button class="payment-tab active" data-tab="momo">MoMo</button>
                    <button class="payment-tab" data-tab="bank">Ngân hàng</button>
                </div>
                <div class="payment-qr-area">
                    <div class="payment-qr-panel active" id="panelMomo">
                        <img src="assets/images/qr-momo.jpg" alt="QR MoMo" class="payment-qr-img">
                        <p class="payment-hint">Quét mã bằng ứng dụng <strong>MoMo</strong> để thanh toán</p>
                    </div>
                    <div class="payment-qr-panel" id="panelBank">
                        <img src="assets/images/qr-nganh-hang.jpg" alt="QR Ngân hàng" class="payment-qr-img">
                        <p class="payment-hint">Quét mã bằng app <strong>Ngân hàng</strong> để chuyển khoản</p>
                        <div class="bank-details" style="text-align:left; background:#f9f9f9; padding:12px; border-radius:8px; font-size:13px; margin-bottom:12px; border:1px dashed var(--border-color);">
                            <div><strong>NH:</strong> Ngân hàng TPBank</div>
                            <div><strong>STK:</strong> 0123456789</div>
                            <div><strong>Tên:</strong> FRUITIE BUDDIE</div>
                            <div><strong>Tiền:</strong> ${State.formatPrice(totalPrice)}</div>
                            <div><strong>ND:</strong> Thanh toan don hang FB</div>
                        </div>
                        <button class="copy-bank-btn" id="copyBankBtn" style="padding:8px 16px; border:1px solid var(--primary-orange); background:white; color:var(--primary-orange); border-radius:20px; font-size:12px; font-weight:700; cursor:pointer;"><i class="fas fa-copy"></i> Copy thông tin CK</button>
                    </div>
                </div>
                <p class="payment-note"><i class="fas fa-info-circle"></i> Sau khi thanh toán, chúng tôi sẽ xác nhận đơn hàng qua Zalo/Điện thoại.</p>
                <button class="payment-done-btn" id="paymentDoneBtn"><i class="fas fa-check"></i> Hoàn tất</button>
            </div>
        `;
        document.body.appendChild(modal);

        // Tab switching
        modal.querySelectorAll('.payment-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                modal.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
                modal.querySelectorAll('.payment-qr-panel').forEach(p => p.classList.remove('active'));
                tab.classList.add('active');
                const target = tab.dataset.tab === 'momo' ? 'panelMomo' : 'panelBank';
                document.getElementById(target).classList.add('active');
            });
        });

        // Copy button
        const copyBtn = document.getElementById('copyBankBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                const textToCopy = `NH: TPBank\nSTK: 0123456789\nTên: FRUITIE BUDDIE\nTiền: ${State.formatPrice(totalPrice)}\nND: Thanh toan don hang FB`;
                navigator.clipboard.writeText(textToCopy).then(() => {
                    copyBtn.innerHTML = '<i class="fas fa-check"></i> Đã copy';
                    copyBtn.style.background = 'var(--primary-orange)';
                    copyBtn.style.color = 'white';
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy thông tin CK';
                        copyBtn.style.background = 'white';
                        copyBtn.style.color = 'var(--primary-orange)';
                    }, 2000);
                });
            });
        }

        // Close
        document.getElementById('closePaymentModal').addEventListener('click', () => {
            modal.remove();
            window.location.href = 'admin.html';
        });
        document.getElementById('paymentDoneBtn').addEventListener('click', () => {
            modal.remove();
            window.location.href = 'admin.html';
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                window.location.href = 'admin.html';
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ComboApp.init();
});
