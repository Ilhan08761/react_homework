import React from "react";

function CityCard({ city }) {
  if (!city) {
    return (
      <div className="city-card placeholder">
        <p>
          Пожалуйста, выберите город из списка выше, чтобы узнать о нём больше.
        </p>
      </div>
    );
  }

  return (
    <div className="city-card">
      <img src={city.imageUrl} alt={city.name} className="city-image" />
      <div className="city-content">
        <h2 className="city-title">{city.name}</h2>
        <p className="city-description">{city.description}</p>
        <h3 className="facts-heading">Интересные факты:</h3>
        <ul className="facts-list">
          {city.facts.map((fact, index) => (
            <li key={index} className="fact-item">
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CityCard;
