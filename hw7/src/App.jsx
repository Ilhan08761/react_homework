import React from "react";
import { LanguageProvider } from "./LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import TextBlock from "./TextBlock";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <div className="appContainer">
        <TextBlock />
        <LanguageSwitcher />
      </div>
    </LanguageProvider>
  );
}

export default App;
