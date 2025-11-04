// JS/Checkout.js
document.addEventListener('DOMContentLoaded', () => {
    const tbody = document.getElementById('keranjangBody');

    function renderKeranjang() {
        tbody.innerHTML = '';
        let grandTotal = 0;

        dataKeranjang.forEach(item => {
            const subtotal = item.harga * item.qty;
            grandTotal += subtotal;

            const row = tbody.insertRow();
            row.insertCell(0).textContent = item.judul;
            row.insertCell(1).textContent = Rp ${item.harga.toLocaleString('id-ID')};
            row.insertCell(2).textContent = item.qty;
            row.insertCell(3).textContent = Rp ${subtotal.toLocaleString('id-ID')};
            
            // Tombol aksi untuk simulasi tambah/ubah [cite: 26]
            const actionCell = row.insertCell(4);
            actionCell.innerHTML = '<button onclick="alert(\'Simulasi Ubah Item\')">Ubah</button>';
        });

        document.getElementById('totalBayarTfoot').textContent = Rp ${grandTotal.toLocaleString('id-ID')};
    }

    document.getElementById('checkoutForm').addEventListener('submit', function(e) {
        e.preventDefault();
        // Validasi Form & Alert (Feedback) [cite: 27, 60]
        alert(Pesanan berhasil dibuat! Total yang harus dibayar adalah ${document.getElementById('totalBayarTfoot').textContent});
        this.reset();
        // Simulasi mengosongkan keranjang setelah submit
        dataKeranjang = []; 
        renderKeranjang();
    });

    renderKeranjang();
});