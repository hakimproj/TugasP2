import React from 'react';
import UserList from './components/UserList';
import ProductList from "./components/ProductList";
import GameList from "./components/GameList";

function App() {
  return (
    <div>
      <h1>Aplikasi Web Modular</h1>
      <UserList />
      <ProductList />
      <GameList />
    </div>
  );
}

export default App;