import React, { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

function LanguageSwitcher() {
  const { language, toggleLanguage } = useContext(LanguageContext);

  return (
    <button onClick={toggleLanguage} className="switchBtn">
      {language === "ru" ? "Switch to English" : "Переключить на русский"}
    </button>
  );
}

export default LanguageSwitcher;
