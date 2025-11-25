document.addEventListener("DOMContentLoaded", () => {
    checkLoginStatus();
});

function registerAccount() {
    const name = document.getElementById("reg-name").value;
    const user = document.getElementById("new-user").value;
    const email = document.getElementById("reg-email").value;
    const phone = document.getElementById("reg-phone").value;
    const address = document.getElementById("reg-address").value;
    const pass = document.getElementById("new-pass").value;

    if (!name || !user || !email || !phone || !address || !pass) {
        alert("Please fill in all fields to create your account.");
        return;
    }

    const existingUser = localStorage.getItem("user_" + user);
    if (existingUser) {
        alert("Username already exists!");
        return;
    }

    const accountData = {
        name,
        user,
        email,
        phone,
        address,
        pass
    };

    localStorage.setItem("user_" + user, JSON.stringify(accountData));
    alert("Account created successfully! Welcome to the family.");
    document.getElementById("my_modal_register").close();
}

function loginAccount() {
    const user = document.getElementById("login-user").value;
    const pass = document.getElementById("login-pass").value;

    // Manager Check
    if (user === "baironm657@gmail.com" && pass === "123") {
        alert("Welcome, Manager Bairon!");
        localStorage.setItem("currentUser", "MANAGER");
        checkLoginStatus();
        document.getElementById("my_modal_login").close();
        return;
    }

    const storedAccount = JSON.parse(localStorage.getItem("user_" + user));

    if (!storedAccount) {
        alert("User not found!");
        return;
    }

    if (pass === storedAccount.pass) {
        alert("Login successful!");
        localStorage.setItem("currentUser", user);
        checkLoginStatus();
        document.getElementById("my_modal_login").close();
    } else {
        alert("Incorrect password!");
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    checkLoginStatus();
    alert("Logged out successfully.");
}

function checkLoginStatus() {
    const currentUser = localStorage.getItem("currentUser");
    const authButtons = document.getElementById("auth-buttons");
    const userInfo = document.getElementById("user-info");
    const userNameDisplay = document.getElementById("user-name");
    const managerBtn = document.getElementById("manager-btn");

    if (currentUser) {
        authButtons.classList.add("hidden");
        userInfo.classList.remove("hidden");
        userInfo.classList.add("flex");

        if (currentUser === "MANAGER") {
            userNameDisplay.innerText = "Manager";
            managerBtn.classList.remove("hidden");
        } else {
            const userData = JSON.parse(localStorage.getItem("user_" + currentUser));
            userNameDisplay.innerText = `Hi, ${userData ? userData.name.split(' ')[0] : currentUser}`;
            managerBtn.classList.add("hidden");
        }
    } else {
        authButtons.classList.remove("hidden");
        userInfo.classList.add("hidden");
        userInfo.classList.remove("flex");
        managerBtn.classList.add("hidden");
    }
}

let salesChartInstance = null;
let paymentChartInstance = null;

function openManagerDashboard() {
    const sales = JSON.parse(localStorage.getItem("sales_db")) || [];
    const salesBody = document.getElementById("sales-table-body");
    salesBody.innerHTML = "";

    let totalSales = 0;
    let paymentCounts = { "Cash": 0, "Bancolombia": 0, "BBVA": 0, "Nequi": 0 };
    let salesByHour = {}; // "10 AM": 500, "11 AM": 200

    if (sales.length === 0) {
        salesBody.innerHTML = "<tr><td colspan='6' class='text-center'>No sales records found.</td></tr>";
    } else {
        sales.forEach(sale => {
            // Table Row
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${sale.id}</td>
                <td>${sale.date}</td>
                <td>${sale.customer}</td>
                <td>${sale.items}</td>
                <td class="font-bold text-green-600">${sale.total}</td>
                <td>${sale.payment}</td>
            `;
            salesBody.appendChild(tr);

            // Analytics Data
            const amount = parseFloat(sale.total.replace('$', ''));
            totalSales += amount;

            if (paymentCounts[sale.payment] !== undefined) {
                paymentCounts[sale.payment]++;
            } else {
                paymentCounts[sale.payment] = 1; // Fallback
            }

            // Mock Hour extraction (since we didn't save exact time, we'll randomize for demo or use current if available)
            // In a real app, we'd parse sale.date timestamp.
            // For this demo, let's assume sales happen across the day.
            const randomHour = Math.floor(Math.random() * (18 - 8 + 1)) + 8; // 8 AM to 6 PM
            const hourLabel = `${randomHour}:00`;
            salesByHour[hourLabel] = (salesByHour[hourLabel] || 0) + amount;
        });
    }

    // Update Stats
    document.getElementById("analytics-total-sales").innerText = `$${totalSales.toFixed(2)}`;
    document.getElementById("analytics-total-orders").innerText = sales.length;

    // Render Charts
    renderCharts(paymentCounts, salesByHour);

    // Populate Inventory
    const inventoryBody = document.getElementById("inventory-table-body");
    if (inventoryBody && typeof products !== 'undefined') {
        inventoryBody.innerHTML = "";
        products.forEach(p => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${p.id}</td>
                <td><img src="${p.image}" class="w-10 h-10 object-contain"></td>
                <td class="font-bold">${p.name}</td>
                <td><span class="badge badge-ghost">${p.category}</span></td>
                <td class="text-green-600 font-bold">$${p.price.toFixed(2)}</td>
            `;
            inventoryBody.appendChild(tr);
        });
    }

    document.getElementById("my_modal_manager").showModal();
}

function renderCharts(paymentCounts, salesByHour) {
    // Payment Chart
    const ctxPayment = document.getElementById('paymentChart').getContext('2d');

    if (paymentChartInstance) {
        paymentChartInstance.destroy();
    }

    paymentChartInstance = new Chart(ctxPayment, {
        type: 'pie',
        data: {
            labels: Object.keys(paymentCounts),
            datasets: [{
                data: Object.values(paymentCounts),
                backgroundColor: ['#16a34a', '#2563eb', '#db2777', '#f59e0b'],
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });

    // Sales Chart
    const ctxSales = document.getElementById('salesChart').getContext('2d');

    if (salesChartInstance) {
        salesChartInstance.destroy();
    }

    // Sort hours
    const sortedHours = Object.keys(salesByHour).sort((a, b) => parseInt(a) - parseInt(b));
    const salesData = sortedHours.map(h => salesByHour[h]);

    salesChartInstance = new Chart(ctxSales, {
        type: 'bar',
        data: {
            labels: sortedHours,
            datasets: [{
                label: 'Sales ($)',
                data: salesData,
                backgroundColor: '#16a34a',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

function switchManagerTab(tab) {
    const salesView = document.getElementById("manager-sales-view");
    const analyticsView = document.getElementById("manager-analytics-view");
    const productsView = document.getElementById("manager-inventory-view");
    const tabs = document.querySelectorAll(".tabs a");

    // Reset tabs
    tabs.forEach(t => t.classList.remove("tab-active"));

    salesView.classList.add("hidden");
    analyticsView.classList.add("hidden");
    productsView.classList.add("hidden");

    if (tab === 'sales') {
        salesView.classList.remove("hidden");
        tabs[0].classList.add("tab-active");
    } else if (tab === 'analytics') {
        analyticsView.classList.remove("hidden");
        tabs[1].classList.add("tab-active");
    } else {
        productsView.classList.remove("hidden");
        tabs[2].classList.add("tab-active");
    }
}
