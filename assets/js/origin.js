// origin.js - Render trang truy xuất nguồn gốc sản phẩm
document.addEventListener('DOMContentLoaded', () => {
    const data = window.__ORIGIN_DATA__;
    if (!data || !data.suppliers) return;

    const tableBody = document.getElementById('originTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = data.suppliers.map((item, i) => `
        <tr>
            <td>
                <div class="origin-fruit-col">
                    <span class="origin-fruit-dot"></span>
                    ${item.fruit}
                </div>
            </td>
            <td>
                <div class="origin-supplier-wrap">
                    <span class="origin-supplier-name" data-index="${i}">${item.supplier}</span>
                    <div class="origin-hover-card" id="hoverCard${i}">
                        <div class="hover-title">${item.supplier}</div>
                        <div class="hover-row">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <span class="hover-label">Khu vực sản xuất</span>
                                <span class="hover-value">${item.region}</span>
                            </div>
                        </div>
                        <div class="hover-row">
                            <i class="fas fa-box-open" style="color: #3b82f6;"></i>
                            <div>
                                <span class="hover-label">Loại nông sản</span>
                                <span class="hover-value">${item.specialty}</span>
                            </div>
                        </div>
                        <div class="hover-row">
                            <i class="fas fa-calendar-check" style="color: #22c55e;"></i>
                            <div>
                                <span class="hover-label">Thời gian hợp tác</span>
                                <span class="hover-value">Từ năm ${item.since}</span>
                            </div>
                        </div>
                        <div style="margin-top: 12px; border-top: 1px dashed #eee; padding-top: 12px; text-align: center;">
                            <a href="${item.website || '#'}" target="_blank" style="color: var(--primary-orange); text-decoration: none; font-weight: 600; font-size: 13px; display: inline-flex; align-items: center; gap: 6px;">
                                <i class="fas fa-external-link-alt"></i> Truy cập Website
                            </a>
                        </div>
                    </div>
                </div>
            </td>
        </tr>
    `).join('');

    // Hover logic for desktop, tap-toggle for mobile
    document.querySelectorAll('.origin-supplier-name').forEach(el => {
        const idx = el.dataset.index;
        const card = document.getElementById('hoverCard' + idx);

        el.addEventListener('mouseenter', () => card.classList.add('visible'));
        el.addEventListener('mouseleave', () => card.classList.remove('visible'));
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            const isVisible = card.classList.contains('visible');
            // Hide all other cards
            document.querySelectorAll('.origin-hover-card.visible').forEach(c => c.classList.remove('visible'));
            if (!isVisible) {
                card.classList.add('visible');
            }
        });
    });

    document.addEventListener('click', () => {
        document.querySelectorAll('.origin-hover-card.visible').forEach(c => c.classList.remove('visible'));
    });
});

function getFruitEmoji(name) {
    const map = {
        'Mít': '🍈', 'Xoài': '🥭', 'Chuối': '🍌', 'Thanh long': '🐉',
        'Thơm (Dứa)': '🍍', 'Dừa': '🥥', 'Dâu tây': '🍓',
        'Chanh dây': '🍋', 'Khoai lang': '🍠', 'Kiwi': '🥝'
    };
    return map[name] || '🍎';
}
