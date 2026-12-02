import React, { useState } from "react";
import CitySelector from "./components/CitySelector";
import CityCard from "./components/CityCard";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>City Cards — Города Японии</h1>
      </header>
      <main className="app-main">
        <CitySelector
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
        />
        <CityCard city={selectedCity} />
      </main>
    </div>
  );
}

export default App;
