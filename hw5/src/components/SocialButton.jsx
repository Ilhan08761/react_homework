import React from "react";

function SocialButton({ icon, name }) {
  const handleClick = () => {
    alert(`Вы выбрали вход через ${name}`);
  };

  return (
    <button
      className="socialBtn"
      onClick={handleClick}
      title={`Sign in with ${name}`}
    >
      <img src={icon} alt={name} />
    </button>
  );
}

export default SocialButton;
