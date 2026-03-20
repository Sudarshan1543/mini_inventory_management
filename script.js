let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

function saveData() {
  localStorage.setItem("inventory", JSON.stringify(inventory));
}

function addItem() {
  const name = document.getElementById("name").value;
  const quantity = document.getElementById("quantity").value;
  const price = document.getElementById("price").value;

  if (!name || !quantity || !price) {
    alert("Fill all fields");
    return;
  }

  const item = {
    id: Date.now(),
    name,
    quantity: Number(quantity),
    price: Number(price)
  };

  inventory.push(item);
  saveData();
  displayItems();

  document.getElementById("name").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("price").value = "";
}

function deleteItem(id) {
  inventory = inventory.filter(item => item.id !== id);
  saveData();
  displayItems();
}

function editItem(id) {
  const item = inventory.find(i => i.id === id);

  document.getElementById("name").value = item.name;
  document.getElementById("quantity").value = item.quantity;
  document.getElementById("price").value = item.price;

  deleteItem(id);
}

function displayItems() {
  const list = document.getElementById("inventoryList");
  list.innerHTML = "";

  let total = 0;

  inventory.forEach(item => {
    const itemTotal = item.quantity * item.price;
    total += itemTotal;

    list.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td ${item.quantity < 5 ? 'style="color:red;"' : ""}>
          ${item.quantity}
        </td>
        <td>₹${item.price}</td>
        <td>₹${itemTotal}</td>
        <td>
          <button class="edit" onclick="editItem(${item.id})">Edit</button>
          <button class="delete" onclick="deleteItem(${item.id})">Delete</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("grandTotal").innerText =
    "Grand Total: ₹" + total;
}

function searchItem() {
  const value = document.getElementById("search").value.toLowerCase();
  const rows = document.querySelectorAll("tbody tr");

  rows.forEach(row => {
    row.style.display = row.innerText.toLowerCase().includes(value)
      ? ""
      : "none";
  });
}

displayItems();

<footer>
  <p>🚀 Designed & Developed by <strong>Sudarshan</strong></p>
</footer>