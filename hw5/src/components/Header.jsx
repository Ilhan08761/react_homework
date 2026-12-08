import React from "react";
import spotifyLogo from "../assets/spotify.svg";

function Header() {
  return (
    <header className="header">
      <img src={spotifyLogo} alt="Spotify" className="headerLogo" />
    </header>
  );
}

export default Header;
