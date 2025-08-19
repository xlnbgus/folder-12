document.addEventListener("DOMContentLoaded", () => {
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => tampilkanProduk(data));
});

function tampilkanProduk(produkList) {
  const container = document.getElementById("flash-sale-products");
  container.innerHTML = "";

  produkList.forEach(produk => {
    const item = document.createElement("div");
    item.className = `
      border p-4 rounded-xl shadow hover:shadow-lg transition-all 
      bg-white flex flex-col items-center text-center
    `;

    item.innerHTML = `
      <div class="w-full h-36 flex items-center justify-center mb-3">
        <img src="${produk.image}" alt="${produk.title}" class="max-h-full max-w-full object-contain" />
      </div>
      <h3 class="text-sm font-medium text-gray-800 line-clamp-2 mb-1 h-[40px]">${produk.title}</h3>
      <p class="text-red-600 font-bold text-sm mb-1">Rp ${(produk.price * 16000).toLocaleString('id-ID')}</p>
      <button class="mt-auto bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition" aria-label="Tambah ke keranjang">
  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 7h13l-1.5-7M7 13h10m-6 5a1 1 0 100 2 1 1 0 000-2zm6 0a1 1 0 100 2 1 1 0 000-2z" />
  </svg>
</button>

    `;

    const tombol = item.querySelector("button");
    tombol.addEventListener("click", (e) => {
      e.stopPropagation();
      const keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
      keranjang.push(produk);
      localStorage.setItem("keranjang", JSON.stringify(keranjang));
      window.location.href = "keranjang.html";
    });

    container.appendChild(item);
  });
}
