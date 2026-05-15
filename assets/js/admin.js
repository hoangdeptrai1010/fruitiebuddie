// admin.js - Xuất Excel (updated for new data structure)
document.addEventListener('DOMContentLoaded', () => {
    State.loadData().then(() => {
        renderAdminTable();
    });

    document.getElementById('exportBtn').addEventListener('click', () => {
        if (State.cart.length === 0) {
            alert('Không có đơn hàng nào!');
            return;
        }
        exportToCSV();
    });

    document.getElementById('clearBtn').addEventListener('click', () => {
        if (confirm('Xóa toàn bộ đơn hàng?')) {
            State.clearCart();
            renderAdminTable();
        }
    });
});

function renderAdminTable() {
    const tbody = document.getElementById('adminTableBody');
    if (State.cart.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 24px; color: #888;">Chưa có đơn hàng nào trong phiên làm việc này</td></tr>';
        return;
    }

    let html = '';
    State.cart.forEach((order, i) => {
        const dateStr = new Date(order.date).toLocaleString('vi-VN');
        html += `
            <tr>
                <td>${i + 1}</td>
                <td>${dateStr}</td>
                <td>
                    ${order.totalWeight}g (${order.boxes.length} hộp)
                    <br><small style="color:#888">Bao bì: ${order.packagingName || order.packagingId || '-'}</small>
                </td>
                <td>
                    <div style="font-size:13px">
                        ${order.boxes.map(b => `- ${b.grams}g: ${b.productName || b.productId || ''}`).join('<br>')}
                    </div>
                </td>
                <td><strong style="color:var(--primary-orange)">${State.formatPrice(order.totalPrice)}</strong></td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function exportToCSV() {
    let rows = [];
    rows.push(['STT', 'Ngay Dat', 'Khoi Luong', 'So Hop', 'Bao Bi', 'Tong Tien', 'Chi Tiet Hop']);

    State.cart.forEach((order, i) => {
        const dateStr = new Date(order.date).toLocaleString('vi-VN');
        const details = order.boxes.map(b => `${b.grams}g ${b.productName || b.productId || ''}`).join(' | ');

        rows.push([
            i + 1,
            dateStr,
            order.totalWeight + 'g',
            order.boxes.length,
            order.packagingName || order.packagingId || '',
            order.totalPrice,
            details
        ]);
    });

    const csvContent = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `DanhSachDonHang_FruitieBuddie_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
