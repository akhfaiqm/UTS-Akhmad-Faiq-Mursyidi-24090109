/* ========== BAGIAN LOGIN (FIX ERROR) ========== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // === MASUKKAN NIM KAMU DI SINI ===
        const USER_NIM = "24090109";

        // CEK FIELD KOSONG
        if (email === "" || password === "") {
            alert("Email dan password tidak boleh kosong!");
            return;
        }

        // VALIDASI PASSWORD (NIM)
        if (password !== USER_NIM) {
            alert("Password salah! Password harus NIM kamu.");
            return;
        }

        // LOGIN BERHASIL
        alert("Login berhasil!");
        window.location.href = "dashboard.html";
    });
}



/* ========== BAGIAN DASHBOARD ========== */

const summary = {
    totalProducts: 120,
    totalSales: 85,
    totalRevenue: 12500000
};

function formatCurrency(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
}

document.addEventListener("DOMContentLoaded", () => {
    const totalProducts = document.getElementById("totalProducts");
    const totalSales = document.getElementById("totalSales");
    const totalRevenue = document.getElementById("totalRevenue");

    if (totalProducts) totalProducts.textContent = summary.totalProducts;
    if (totalSales) totalSales.textContent = summary.totalSales;
    if (totalRevenue) totalRevenue.textContent = formatCurrency(summary.totalRevenue);
});



/* ========== BAGIAN HALAMAN PRODUK ========== */

const products = [
    { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
    { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
];

function formatNumber(num) {
    return Number(num).toLocaleString("id-ID");
}

document.addEventListener("DOMContentLoaded", () => {
    const table = document.querySelector("#productsTable");
    if (!table) return; 
    const tbody = table.querySelector("tbody");

    function renderTable() {
        tbody.innerHTML = "";

        products.forEach((product, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>${formatNumber(product.price)}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="action-btn edit-btn" data-id="${product.id}">✏️</button>
                    <button class="action-btn delete-btn" data-id="${product.id}">🗑️</button>
                </td>
            `;

            tbody.appendChild(row);
        });

        // EDIT
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", function () {
                const id = this.dataset.id;
                const product = products.find(p => p.id == id);
                alert(`Edit produk (${product.name})`);
            });
        });

        // DELETE
        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", function () {
                const id = this.dataset.id;
                const index = products.findIndex(p => p.id == id);
                if (index !== -1) products.splice(index, 1);
                renderTable();
            });
        });
    }

    renderTable();
});
