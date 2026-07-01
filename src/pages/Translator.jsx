import axios from "axios";
import { useState } from "react";

function Translator() {

  const [text, setText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const translateText = async () => {
  try {
    const options = {
      method: "POST",
      url: "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
      headers: {
        "x-rapidapi-key":import.meta.env.VITE_RAPID_API_KEY,
        "x-rapidapi-host": "google-translate113.p.rapidapi.com",
        "Content-Type": "application/json",
      },
      data: {
        from: "auto",
        to: language,
        text: text,
      },
    };

    const response = await axios.request(options);

    console.log(response.data);

    setTranslatedText(response.data.trans);
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border rounded-lg shadow-lg">

      <h1 className="text-2xl font-bold mb-4">
        Text Translator
      </h1>

      <textarea
        rows="5"
        placeholder="Enter English text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      />

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="w-full border p-2 rounded mb-4"
      >
        <option value="hi">Hindi</option>
        <option value="fr">French</option>
        <option value="es">Spanish</option>
        <option value="de">German</option>
        <option value="ja">Japanese</option>
      </select>

      <button
        onClick={translateText}
        className="bg-blue-500 text-white px-4 py-2 rounded"
        >
        Translate
        </button>

      <div className="mt-6">

        <h2 className="font-bold">
          Translated Text
        </h2>

        <p className="border p-3 rounded mt-2">
          {translatedText}
        </p>

      </div>

    </div>
  );
}

export default Translator;