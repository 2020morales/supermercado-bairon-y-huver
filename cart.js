let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = 0;
let activeCoupon = "";
let deliveryFee = 0;

// Initialize cart on load
document.addEventListener("DOMContentLoaded", () => {
    renderCart();
});

function addToCart(itemName, price) {
    cart.push({ itemName, price });
    saveCart();
    renderCart();

    // Feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added!";
    btn.classList.add("btn-success");
    setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.remove("btn-success");
    }, 1000);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function applyCoupon(code) {
    if (cart.length === 0) {
        alert("Add items to cart first!");
        return;
    }

    if (activeCoupon) {
        alert("Coupon already applied!");
        return;
    }

    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        alert("Please login to use coupons!");
        return;
    }

    if (code === "SAVE10") {
        discount = 0.10;
        activeCoupon = "SAVE10";
        alert("Coupon SAVE10 applied! 10% Off.");
    } else if (code === "FREESHIP") {
        alert("Free Shipping applied!");
        // Logic for free shipping could be added here
    } else if (code === "VEGGIE20") {
        discount = 0.20;
        activeCoupon = "VEGGIE20";
        alert("Coupon VEGGIE20 applied! 20% Off.");
    } else if (code === "PARKINGFREE") {
        alert("Free Parking Coupon Applied! (Show this at the exit)");
        // Just a visual coupon
    } else if (code === "FAMILY25") {
        discount = 0.25;
        activeCoupon = "FAMILY25";
        alert("Family Discount Applied! 25% Off.");
    } else {
        alert("Invalid Coupon Code");
        return;
    }
    renderCart();
}

function renderCart() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");
    const cartCountElement = document.getElementById("cart-count");

    // Update Badge
    if (cart.length > 0) {
        cartCountElement.innerText = cart.length;
        cartCountElement.classList.remove("hidden");
    } else {
        cartCountElement.classList.add("hidden");
    }

    // Update Modal Content
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-gray-500">Your cart is empty.</p>';
        cartTotalElement.innerText = "$0.00";
        discount = 0;
        activeCoupon = "";
        return;
    }

    let subtotal = 0;
    cartItemsContainer.innerHTML = "";

    cart.forEach((item, index) => {
        subtotal += item.price;
        const itemEl = document.createElement("div");
        itemEl.className = "flex justify-between items-center bg-base-200 p-2 rounded-lg";
        itemEl.innerHTML = `
            <div>
                <p class="font-bold">${item.itemName}</p>
                <p class="text-sm text-gray-600">$${item.price.toFixed(2)}</p>
            </div>
            <button onclick="removeFromCart(${index})" class="btn btn-xs btn-circle btn-error text-white">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    let discountAmount = subtotal * discount;
    let finalTotal = subtotal - discountAmount;

    let totalHtml = `$${finalTotal.toFixed(2)}`;
    if (discount > 0) {
        totalHtml += ` <span class="text-sm text-green-600 line-through">$${subtotal.toFixed(2)}</span> <span class="badge badge-success text-white">-${(discount * 100)}%</span>`;
    }

    cartTotalElement.innerHTML = totalHtml;
}

function toggleCart() {
    const modal = document.getElementById("my_modal_cart");
    if (modal) {
        modal.showModal();
    }
}

// --- CHECKOUT LOGIC ---

function openCheckoutModal() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Allow guests to checkout but without discount
    document.getElementById("my_modal_cart").close();
    document.getElementById("my_modal_checkout").showModal();
    updateTotalWithDelivery();
}

function updateTotalWithDelivery() {
    const zoneSelect = document.getElementById("delivery-zone");
    deliveryFee = parseInt(zoneSelect.value) || 0;

    let subtotal = cart.reduce((a, b) => a + b.price, 0);

    // Automatic Member Discount (10%) ONLY if logged in and no other coupon
    const currentUser = localStorage.getItem("currentUser");

    if (currentUser && discount === 0) {
        discount = 0.10;
    } else if (!currentUser && activeCoupon === "") {
        // Reset discount for guests if no coupon (though guests shouldn't have coupons)
        discount = 0;
    }

    let discountAmount = subtotal * discount;
    let totalAfterDiscount = subtotal - discountAmount;
    let grandTotal = totalAfterDiscount + deliveryFee;

    // Update UI
    const checkoutSubtotal = document.getElementById("checkout-subtotal");
    // We need to inject the discount row if it doesn't exist, or update it
    let discountRow = document.getElementById("checkout-discount-row");

    if (discount > 0) {
        if (!discountRow) {
            const container = checkoutSubtotal.parentElement.parentElement; // .bg-base-200
            discountRow = document.createElement("div");
            discountRow.id = "checkout-discount-row";
            discountRow.className = "flex justify-between mb-2 text-green-600 font-bold";
            container.insertBefore(discountRow, checkoutSubtotal.parentElement.nextSibling);
        }
        discountRow.innerHTML = `<span>Discount (${(discount * 100)}%):</span><span>-$${discountAmount.toFixed(2)}</span>`;
        discountRow.classList.remove("hidden");
    } else {
        if (discountRow) {
            discountRow.classList.add("hidden");
        }
    }

    checkoutSubtotal.innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById("checkout-delivery").innerText = `$${deliveryFee.toFixed(2)}`;
    document.getElementById("checkout-total").innerText = `$${grandTotal.toFixed(2)}`;
}

function processPayment() {
    const zoneSelect = document.getElementById("delivery-zone");
    if (zoneSelect.value === "0") {
        alert("Please select a delivery zone.");
        return;
    }

    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

    // Simulate Payment Processing
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Processing...";
    btn.disabled = true;

    setTimeout(() => {
        btn.innerText = originalText;
        btn.disabled = false;
        document.getElementById("my_modal_checkout").close();
        generateInvoice(paymentMethod);
    }, 1500);
}

function generateInvoice(paymentMethod) {
    const invoiceId = "#ORD-" + Math.floor(Math.random() * 1000000);
    const date = new Date().toLocaleDateString();
    const time = Math.floor(Math.random() * (60 - 30 + 1)) + 30; // Random 30-60 mins

    let subtotal = cart.reduce((a, b) => a + b.price, 0);
    let discountAmount = subtotal * discount;
    let totalBeforeDelivery = subtotal - discountAmount;
    let grandTotal = totalBeforeDelivery + deliveryFee;

    document.getElementById("invoice-id").innerText = invoiceId;
    document.getElementById("invoice-date").innerText = date;
    document.getElementById("invoice-payment").innerText = paymentMethod;
    document.getElementById("invoice-time").innerText = `${time} mins`;
    document.getElementById("invoice-total").innerText = `$${grandTotal.toFixed(2)}`;

    const itemsList = document.getElementById("invoice-items");
    itemsList.innerHTML = "";
    let itemsString = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.className = "flex justify-between";
        li.innerHTML = `<span>${item.itemName}</span> <span>$${item.price.toFixed(2)}</span>`;
        itemsList.appendChild(li);
        itemsString += item.itemName + ", ";
    });

    if (discount > 0) {
        const li = document.createElement("li");
        li.className = "flex justify-between text-green-600 font-bold";
        li.innerHTML = `<span>Discount (${(discount * 100)}%)</span> <span>-$${discountAmount.toFixed(2)}</span>`;
        itemsList.appendChild(li);
    }

    if (deliveryFee > 0) {
        const li = document.createElement("li");
        li.className = "flex justify-between text-gray-500";
        li.innerHTML = `<span>Delivery Fee</span> <span>$${deliveryFee.toFixed(2)}</span>`;
        itemsList.appendChild(li);
    }

    document.getElementById("my_modal_invoice").showModal();

    // SAVE TO DATABASE (LocalStorage)
    const currentUser = localStorage.getItem("currentUser") || "Guest";
    const salesDB = JSON.parse(localStorage.getItem("sales_db")) || [];
    salesDB.push({
        id: invoiceId,
        date: date,
        customer: currentUser,
        items: itemsString.slice(0, -2), // Remove trailing comma
        total: `$${grandTotal.toFixed(2)}`,
        payment: paymentMethod
    });
    localStorage.setItem("sales_db", JSON.stringify(salesDB));

    // Clear Cart
    cart = [];
    discount = 0;
    activeCoupon = "";
    deliveryFee = 0;
    saveCart();
    renderCart();
}

function closeInvoice() {
    document.getElementById("my_modal_invoice").close();
}
