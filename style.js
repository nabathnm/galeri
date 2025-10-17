function changeImage(newImagePath) {
    // 1. Ambil elemen gambar utama
    const mainImage = document.getElementById('mainImage');

    // 2. Ganti sumber (src) gambar utama
    mainImage.src = newImagePath;

    // Optional: Tambahkan sedikit animasi/transisi saat gambar berubah
    mainImage.style.opacity = 0;
    setTimeout(() => {
        mainImage.style.opacity = 1;
    }, 150);
}