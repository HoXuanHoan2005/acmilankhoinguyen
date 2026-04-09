const sanphamnoibat = document.getElementById("spnoibat");

if (sanphamnoibat && typeof products !== "undefined") {
  sanphamnoibat.innerHTML = "";

  products.filter(product => product.id >= 1 && product.id <= 8).forEach((product) => {
    const div = document.createElement("a");
    div.href = `chitietsanpham.html?id=${product.id}`;
    div.className = "product";

    div.innerHTML = `
        <div class="product-media">
            <img src="${product.image}" class="product-img-main" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-body">
            <h3>${product.name}</h3>
            <p>Giá: ${product.gia}</p>
            <span class="buy-btn">Xem chi tiết</span>
        </div>
    `;
    sanphamnoibat.appendChild(div);
  });
}

const hienthi1 = document.getElementById("product-list");

if (hienthi1 && typeof products !== "undefined") {
  hienthi1.innerHTML = "";

  products.forEach((product) => {
    const div = document.createElement("a");
    div.href = `chitietsanpham.html?id=${product.id}`;
    div.className = "product";

    div.innerHTML = `
        <div class="product-media">
            <img src="${product.image}" class="product-img-main" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-body">
            <h3>${product.name}</h3>
            <p>Giá: ${product.gia}</p>
            <span class="buy-btn">Xem chi tiết</span>
        </div>
    `;
    hienthi1.appendChild(div);
  });
}