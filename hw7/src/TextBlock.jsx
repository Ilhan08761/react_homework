import React, { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

function TextBlock() {
  const { language } = useContext(LanguageContext);

  const translations = {
    ru: {
      title: "Добро пожаловать в приложение!",
      description:
        "Этот текст автоматически меняется при переключении языка с помощью React Context.",
    },
    en: {
      title: "Welcome to the application!",
      description:
        "This text automatically changes when you switch the language using React Context.",
    },
  };
  const content = translations[language];

  return (
    <div className="textBox">
      <h1>{content.title}</h1>
      <p>{content.description}</p>
    </div>
  );
}

export default TextBlock;
