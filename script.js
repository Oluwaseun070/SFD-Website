document.getElementById("calcForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stop form from refreshing the page

  let qty = document.getElementById("qty").value;
  let price = document.getElementById("price").value;

  if (qty === "" || qty <= 0) {
    alert("⚠️ Please enter a valid quantity");
    return;
  }

  let total = qty * price;
  alert("✅ Total Price: " + total.toLocaleString());
});

