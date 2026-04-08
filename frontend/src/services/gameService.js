import axios from "axios";

export const getGames = () => {
  return axios.get("http://localhost:3000/api/games");
};