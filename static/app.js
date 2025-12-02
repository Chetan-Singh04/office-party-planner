// ===============================
// Fetch Inventory
// ===============================
function loadInventory() {
    fetch("/api/inventory")
        .then(res => res.json())
        .then(data => {
            let rows = "";
            data.inventory.forEach(item => {
                rows += `
                <tr>
                    <td><img src="/static/icons/box.png" class="icon"> ${item.item}</td>
                    <td>${item.quantity}</td>
                </tr>`;
            });

            document.getElementById("inventory-table").innerHTML = rows;
        });
}

// ===============================
// Fetch Orders
// ===============================
function loadOrders() {
    fetch("/api/orders")
        .then(res => res.json())
        .then(data => {
            let rows = "";
            data.orders.forEach(order => {
                rows += `
                <tr>
                    <td><img src="/static/icons/cart.png" class="icon"> ${order.item}</td>
                    <td>${order.vendor}</td>
                </tr>`;
            });

            document.getElementById("orders-table").innerHTML = rows;
        });
}

// ===============================
// Add Inventory
// ===============================
function addInventory() {
    const item = document.getElementById("inv-item").value;
    const quantity = document.getElementById("inv-qty").value;

    fetch("/api/add-inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item, quantity })
    })
        .then(res => res.json())
        .then(() => {
            loadInventory();
            document.getElementById("inv-item").value = "";
            document.getElementById("inv-qty").value = "";
        });
}

// ===============================
// Add Order
// ===============================
function addOrder() {
    const item = document.getElementById("order-item").value;
    const vendor = document.getElementById("order-vendor").value;

    fetch("/api/add-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item, vendor })
    })
        .then(res => res.json())
        .then(() => {
            loadOrders();
            document.getElementById("order-item").value = "";
            document.getElementById("order-vendor").value = "";
        });
}

// Auto-load on start
window.onload = () => {
    loadInventory();
    loadOrders();
};
