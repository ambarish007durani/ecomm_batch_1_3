async function loadProducts() {
  try {
    const response = await fetch("data/products.json");
    console.log(response);
    if (!response.ok) {
      throw new Error("Failed to load the products");
    }

    const products = await response.json();

    const container = document.getElementById("productList");

    products.forEach((product) => {
      container.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card h-100">
                        <img src="${product.image}" class="card-img-top" />

                        <div class="card-body">
                            <h5>${product.name}</h5>
                            <p class="text-success fw-bold">₹${product.price}</p>
                            <p>${product.description}</p>
                            <a href="${product.url}" class="btn btn-primary">
                                View Product
                            </a>
                        </div>
                    </div>
                </div>
            `;
    });
  } catch (error) {
    console.log(error);
    document.getElementById("productList").innerHTML = `
            <div class="alert alert-danger">
                Unable to load the products. Please try agian later.
            </div>
        `;
  }
}
loadProducts();
