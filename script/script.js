const addOrderBtn = document.getElementById("addOrderBtn");
const orderFormContainer = document.getElementById("orderFormContainer");
const closeForm = document.getElementById("closeForm");
const orderForm = document.getElementById("orderForm");
const ordersTableBody = document.querySelector("#ordersTable tbody");

let orders = [];
let orderId = 1;

addOrderBtn.addEventListener("click", () => {
  orderFormContainer.classList.remove("hidden");
});

closeForm.addEventListener("click", () => {
  orderFormContainer.classList.add("hidden");
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const customer = document.getElementById("customerName").value;
  const table = document.getElementById("tableNumber").value;
  const details = document.getElementById("orderDetails").value;
  const status = document.getElementById("orderStatus").value;

  const newOrder = {
    id: orderId++,
    customer,
    table,
    details,
    status
  };

  orders.push(newOrder);
  renderOrders();
  orderForm.reset();
  orderFormContainer.classList.add("hidden");
});

function renderOrders() {
  ordersTableBody.innerHTML = "";
  orders.forEach(order => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.table}</td>
      <td>${order.details}</td>
      <td>${order.status}</td>
      <td>
        <button class="actionBtn editBtn">Edit</button>
        <button class="actionBtn deleteBtn">Delete</button>
      </td>
    `;
    ordersTableBody.appendChild(tr);

    tr.querySelector(".deleteBtn").addEventListener("click", () => {
      orders = orders.filter(o => o.id !== order.id);
      renderOrders();
    });


    tr.querySelector(".editBtn").addEventListener("click", () => {
      document.getElementById("customerName").value = order.customer;
      document.getElementById("tableNumber").value = order.table;
      document.getElementById("orderDetails").value = order.details;
      document.getElementById("orderStatus").value = order.status;

      orderFormContainer.classList.remove("hidden");

      orderForm.onsubmit = (e) => {
        e.preventDefault();
        order.customer = document.getElementById("customerName").value;
        order.table = document.getElementById("tableNumber").value;
        order.details = document.getElementById("orderDetails").value;
        order.status = document.getElementById("orderStatus").value;

        renderOrders();
        orderForm.reset();
        orderFormContainer.classList.add("hidden");

        orderForm.onsubmit = addOrderSubmit;
      };
    });
  });
}

const addOrderSubmit = orderForm.onsubmit;
