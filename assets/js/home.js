// home.js - Render trang chu voi stage 3D tuong tac
document.addEventListener('DOMContentLoaded', async () => {
    await State.loadData();
    renderProducts();
    initHeroEffects();
});

function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    let html = '';
    State.products.forEach(prod => {
        html += `
            <div class="product-card" onclick="openQuickView('${prod.id}')" style="cursor: pointer;">
                <div class="product-img">
                    ${buildProductStage(prod)}
                </div>
                <h3 class="product-name">${prod.name}</h3>
                <p class="product-desc">${prod.description}</p>
                <div class="product-meta">
                    <span class="product-weight">${prod.originalWeight}g</span>
                    <span class="product-price">${State.formatPrice(prod.originalPrice)}</span>
                </div>
                <div class="product-unit-price">${State.formatPrice(prod.pricePer100g)} / 100g</div>
                <button class="product-btn" style="pointer-events: none;">Xem nhanh</button>
            </div>
        `;
    });

    html += `
        <a href="product.html" class="product-card custom-card tilt-card">
            <div class="product-img custom-img">
                <i class="fas fa-wand-magic-sparkles"></i>
            </div>
            <h3 class="product-name">Tự Mix & Match</h3>
            <p class="product-desc">Thỏa sức sáng tạo hộp quà riêng của bạn từ các loại trái cây sấy</p>
            <div class="product-meta">
                <span class="product-weight">Tùy chọn</span>
                <span class="product-price">Theo khối lượng</span>
            </div>
            <button class="product-btn primary-btn">Bắt đầu ngay <i class="fas fa-arrow-right"></i></button>
        </a>
    `;

    grid.innerHTML = html;

    InteractiveStage3D.init('.product-stage');

    setTimeout(() => {
        Tilt3D.init('.custom-card', { maxTilt: 9, scale: 1.02, glareOpacity: 0.08 });
    }, 100);
}

function buildProductStage(product) {
    const theme = getProductTheme(product.id);

    return `
        <div class="product-stage js-3d-stage" data-initial-x="-18" data-initial-y="${theme === 'kiwi' ? '-16' : '18'}" data-auto-spin="0.07">
            <div class="stage-shadow"></div>
            <div class="product-model theme-${theme}">
                <div class="product-pouch">
                    <div class="pouch-face pouch-front">
                        <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none';">
                        <span class="pouch-label">${product.name}</span>
                        <div class="pouch-zip"></div>
                    </div>
                    <div class="pouch-face pouch-back">
                        <div class="pouch-qr" style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); text-align: center; background: rgba(255,255,255,0.9); padding: 8px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); width: 66px;">
                            <img src="assets/images/qr-origin.png" alt="QR Nguồn gốc" style="width: 100%; border-radius: 4px; mix-blend-mode: multiply;">
                            <p style="font-size: 8px; font-weight: 700; color: #333; margin-top: 4px; line-height: 1.1;">QUÉT ĐỂ XEM NGUỒN GỐC</p>
                        </div>
                    </div>
                    <div class="pouch-face pouch-side-left"></div>
                    <div class="pouch-face pouch-side-right"></div>
                    <div class="pouch-face pouch-top"></div>
                    <div class="pouch-face pouch-bottom"></div>
                    <div class="pouch-seal"></div>
                </div>
                <div class="float-slice slice-1"></div>
                <div class="float-slice slice-2"></div>
                <div class="float-slice slice-3"></div>
            </div>
            <span class="stage-hint">Kéo để xoay</span>
        </div>
    `;
}

function getProductTheme(productId) {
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
}

function initHeroEffects() {
    Parallax.init('.hero');
    InteractiveStage3D.init('.hero-stage');
}

/* QUICK VIEW LOGIC */
let currentQvProduct = null;
let currentQvQty = 1;

window.openQuickView = function(productId) {
    const prod = State.products.find(p => p.id === productId);
    if (!prod) return;

    currentQvProduct = prod;
    currentQvQty = 1;

    document.getElementById('qvName').textContent = prod.name;
    document.getElementById('qvDesc').textContent = prod.description;
    
    let originHtml = "Hỗn hợp từ các nhà cung cấp uy tín.";
    if (window.__ORIGIN_DATA__ && window.__ORIGIN_DATA__.suppliers) {
        const fruitName = prod.name.replace(' sấy dẻo', '').replace(' sấy', '');
        const supplier = window.__ORIGIN_DATA__.suppliers.find(s => s.fruit.toLowerCase().includes(fruitName.toLowerCase()) || fruitName.toLowerCase().includes(s.fruit.toLowerCase()));
        if (supplier) {
            originHtml = `<strong>Nhà cung cấp:</strong> ${supplier.supplier}<br><strong>Khu vực:</strong> ${supplier.region}<br><strong>Hợp tác từ:</strong> năm ${supplier.since}
            <div style="margin-top: 8px;"><a href="origin.html" target="_blank" style="color: var(--primary-orange); text-decoration: none; font-weight: 600; font-size: 13px;"><i class="fas fa-search-location"></i> Xem chi tiết hồ sơ nguồn gốc &raquo;</a></div>`;
        }
    }
    document.getElementById('qvOrigin').innerHTML = originHtml;

    const stageContainer = document.getElementById('qvStageContainer');
    stageContainer.innerHTML = buildProductStage(prod);
    
    setTimeout(() => {
        InteractiveStage3D.init("#qvStageContainer .product-stage");
    }, 50);

    document.getElementById('qvCustomBtn').href = `product.html?id=${prod.id}`;

    updateQvPrice();

    const modal = document.getElementById('quickViewModal');
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
};

function updateQvPrice() {
    if (!currentQvProduct) return;
    document.getElementById('qvQty').value = currentQvQty;
    const total = currentQvQty * currentQvProduct.originalPrice;
    document.getElementById('qvTotal').textContent = State.formatPrice(total);
}

document.getElementById('qvMinus').addEventListener('click', () => {
    if (currentQvQty > 1) {
        currentQvQty--;
        updateQvPrice();
    }
});

document.getElementById('qvPlus').addEventListener('click', () => {
    currentQvQty++;
    updateQvPrice();
});

document.getElementById('qvBuyBtn').addEventListener('click', () => {
    if (!currentQvProduct) return;
    
    const cartItem = {
        id: 'CART_' + Date.now(),
        weight: currentQvProduct.originalWeight * currentQvQty,
        boxes: currentQvQty,
        package: { id: 'PACK_01', name: 'Túi Zip', price: 0 },
        items: [{
            fruit: currentQvProduct.name,
            weight: currentQvProduct.originalWeight,
            price: currentQvProduct.originalPrice
        }],
        totalPrice: currentQvProduct.originalPrice * currentQvQty
    };
    
    State.addToCart(cartItem);
    
    showPaymentModal(cartItem.totalPrice);
});

function showPaymentModal(totalPrice) {
    const modal = document.createElement('div');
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

    modal.querySelectorAll('.payment-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            modal.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
            modal.querySelectorAll('.payment-qr-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            const target = tab.dataset.tab === 'momo' ? 'panelMomo' : 'panelBank';
            document.getElementById(target).classList.add('active');
        });
    });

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

    document.getElementById('closePaymentModal').addEventListener('click', () => {
        modal.remove();
        // optionally close the quick view modal as well if they cancelled?
        // Let's just remove the payment modal so they can keep browsing or adjust.
    });
    document.getElementById('paymentDoneBtn').addEventListener('click', () => {
        modal.remove();
        window.location.href = 'admin.html';
    });
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

document.getElementById('closeQuickView').addEventListener('click', () => {
    const modal = document.getElementById('quickViewModal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
        document.getElementById('qvStageContainer').innerHTML = '';
    }, 300);
});

window.addEventListener('click', (e) => {
    const modal = document.getElementById('quickViewModal');
    if (e.target === modal) {
        document.getElementById('closeQuickView').click();
    }
});
