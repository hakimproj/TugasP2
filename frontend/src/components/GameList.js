import React, { useState, useEffect } from "react";
import { getGames } from "../services/gameService";

const GameList = () => {
  const [games, setGames] = useState([]);

  useEffect(() => {
    getGames()
      .then(response => {
        setGames(response.data.data);
      })
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <h2>Daftar Game Resident Evil Yang Sudah Hakim Tamatkan</h2>
      <ul>
        {games.length > 0 ? (
          games.map(game => (
            <li key={game.id}>{game.nama}</li>
          ))
        ) : (
          <p>Data game tidak tersedia</p>
        )}
      </ul>
    </div>
  );
};

export default GameList;