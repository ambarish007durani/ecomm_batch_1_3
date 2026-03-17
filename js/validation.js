document
  .getElementById("checkoutForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    try {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();
      const payment = document.getElementById("payment").value.trim();

      let errors = [];

      // Validation
      if (name.length < 2) {
        errors.push("Name must be at least 2 characters long!");
      }

      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!email.match(emailPattern)) {
        errors.push("Invalid Email");
      }

      const phonePattern = /^[6789]{1}[0-9]{9}$/;
      if (!phone.match(phonePattern)) {
        errors.push("Phone must be 10 digits and numbers only");
      }

      if (address.length < 10) {
        errors.push("Address too short!");
      }

      if (payment === "") {
        errors.push("Select payment method");
      }

      // Cart check
      const cart = getCart();
      if (cart.length === 0) {
        errors.push("Cart is empty!");
      }

      // SHow errors
      if (errors.length > 0) {
        document.getElementById("message").innerHTML = `
                <div class="alert alert-danger">
                    ${errors.join("<br>")}
                </div>
            `;

        return;
      }

      // Success
      localStorage.removeItem("cart");

      document.getElementById("message").innerHTML = `
            <div class="alert alert-success">
                Order placed successfully!
            </div>
        `;

      document.getElementById("checkoutForm").reset();
    } catch (error) {
        console.error(error);

        document.getElementById("message").innerHTML = `
            <div class="alert alert-danger">
                Something went wrong. Try again!
            </div>
        `;
    }
  });
