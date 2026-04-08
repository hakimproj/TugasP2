const getGames = (req, res) => {
  const games = [
    { id: 1, nama: "Resident Evil 4 Original" },
    { id: 2, nama: "Resident Evil 5 Original" },
    { id: 3, nama: "Resident Evil 2 Remake" },
    { id: 4, nama: "Resident Evil 3 Remake" },
    { id: 5, nama: "Resident Evil 4 Remake" },
    { id: 6, nama: "Resident Evil 7" },
    { id: 7, nama: "Resident Evil 8 Village" }
  ];

  res.json({
    message: "Data game berhasil diambil",
    data: games
  });
};

module.exports = { getGames };