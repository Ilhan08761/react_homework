import React from "react";
import SocialButton from "./SocialButton";

import appleIcon from "../assets/apple.svg";
import googleIcon from "../assets/google.svg";
import xIcon from "../assets/x.svg";

function Main() {
  return (
    <main className="main">
      <h1 className="mainTitle">LIFE IS WASTED ON THE LIVING</h1>

      <p className="mainSubtitle">
        Sign in
        <br />
        with
      </p>

      <div className="buttonsBox">
        <SocialButton icon={appleIcon} name="Apple" />
        <SocialButton icon={googleIcon} name="Google" />
        <SocialButton icon={xIcon} name="X" />
      </div>
    </main>
  );
}

export default Main;
