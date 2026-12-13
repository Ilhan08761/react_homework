import React, { createContext, useState } from "react";
export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("ru");
  const toggleLanguage = () => {
    setLanguage((prevLanguage) => (prevLanguage === "ru" ? "en" : "ru"));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
