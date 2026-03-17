async function loadProductDetails() {
  try {
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const response = await fetch("data/products.json");

    if (!response.ok) {
      throw new Error("Failed to fetch the product data");
    }

    const products = await response.json();

    const product = products.find((p) => p.id === productId);

    console.log(product);

    if (!product) {
      throw new Error("Product not found!");
    }

    const container = document.getElementById("productDetails");

    container.innerHTML = `
            <div class="col-md-6">
                <img src="${product.image}" class="img-fluid" />
            </div>

            <div class="col-md-6">
                <h2>${product.name}</h2>
                <h4 class="text-success">₹${product.price}</h4>
                <p>${product.description}</p>

                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    Add To Cart
                </button>
            </div>
        `;
  } catch (error) {
    console.log(error);
    document.getElementById("productDetails").innerHTML = `
            <div class="alert alert-danger">
                Unable to load the product details!
            </div>
        `;
  }
}
loadProductDetails();
