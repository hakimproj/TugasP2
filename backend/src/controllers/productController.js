const getProducts = (req, res) => {
  const products = [
    { id: 1, nama: "Laptop", harga: 10000000 },
    { id: 2, nama: "Mouse", harga: 200000 },
    { id: 3, nama: "Keyboard", harga: 500000 }
  ];

  res.json({
    message: "Data produk berhasil diambil",
    data: products
  });
};

module.exports = { getProducts };