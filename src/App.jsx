import { useState } from "react";
import axios from "axios";
import { LoaderCircle, Languages } from "lucide-react";

function App() {
  const [textInput, settextInput] = useState("");
  const [selectValue, setSelectValue] = useState("");
  const [resultValue, setResultValue] = useState("");

  const [loading, setLoading] = useState(false);

  const handleTextTranslation = async () => {
    setLoading(true);
    try {
      const options = {
        method: "POST",
        url: "https://google-translator9.p.rapidapi.com/v2",
        headers: {
          "x-rapidapi-key":
            "2fac475c12msh905bab0b7079e76p12f141jsne4b7dc1da575",
          "x-rapidapi-host": "google-translator9.p.rapidapi.com",
          "Content-Type": "application/json",
        },
        data: {
          q: `${textInput}`,
          source: "en",
          target: `${selectValue}`,
          format: "text",
        },
      };
      const response = await axios.request(options);
      setLoading(false);
      console.log(response?.data?.data?.translations[0]?.translatedText);
      setResultValue(response?.data?.data?.translations[0]?.translatedText);
    } catch (error) {
      setLoading(false);
      console.error(error?.data);
    }
  };

  console.log(textInput);
  console.log(selectValue);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 flex items-center justify-center p-4">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-6 flex flex-col gap-y-8 w-full max-w-3xl">
        <div className="flex justify-center">
          <Languages size={50} className="text-white" />
        </div>
        <h1 className="text-5xl font-extrabold text-white text-center">
          🌍 Text Translator
        </h1>

        <p className="text-center text-white/80">
          Translate text into multiple languages instantly
        </p>

        <div className="flex items-center justify-center flex-col gap-y-5">
          <textarea
            name="input-text"
            className="w-full h-36 bg-white/90 rounded-2xl p-4 text-lg shadow-lg outline-none border-2 border-transparent focus:border-purple-500 transition-all duration-300 resize-none"
            placeholder="Enter text to translate"
            onChange={(e) => {
              settextInput(e.target.value);
              setResultValue("");
            }}
          />
          <textarea
            name="input-text"
            className="
                        w-full
                        h-36
                        bg-green-100
                        rounded-2xl
                        p-4
                        text-lg
                        shadow-lg
                        border-2
                        border-green-200
                        transition-all
                        duration-500
                        "
            placeholder="Translated text will appear here"
            value={resultValue}
            readOnly
          />
        </div>

        <div className="flex items-center justify-center flex-row gap-x-2">
          <label htmlFor="input-text">Converted into:</label>
          <select
            name="value"
            className="bg-white px-4 py-2 rounded-xl shadow-md cursor-pointer outline-none focus:ring-4 focus:ring-purple-400 transition"
            onChange={(e) => setSelectValue(e.target.value)}
          >
            <option value="">Select</option>
            <option value="ta">Tamil</option>
            <option value="hi">Hindi</option>
            <option value="te">Telugu</option>
            <option value="ml">Malayalam</option>
            <option value="kn">Kannada</option>

            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="es">Spanish</option>
            <option value="it">Italian</option>
            <option value="pt">Portuguese</option>

            <option value="ru">Russian</option>
            <option value="ar">Arabic</option>
            <option value="zh-CN">Chinese</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>

            <option value="bn">Bengali</option>
            <option value="ur">Urdu</option>
            <option value="mr">Marathi</option>
            <option value="gu">Gujarati</option>
            <option value="pa">Punjabi</option>

            <option value="tr">Turkish</option>
            <option value="nl">Dutch</option>
            <option value="th">Thai</option>
            <option value="vi">Vietnamese</option>
            <option value="id">Indonesian</option>
          </select>
        </div>

        <button
          className="
                      w-full
                      bg-gradient-to-r
                      from-purple-600
                      to-pink-600
                      text-white
                      font-semibold
                      py-3
                      rounded-2xl
                      shadow-xl
                      hover:scale-105
                      hover:shadow-purple-500/50
                      transition-all
                      duration-300
                      active:scale-95
                      "
          onClick={handleTextTranslation}
        >
          {loading ? (
            <LoaderCircle className="animate-spin mx-auto" />
          ) : (
            "Translate"
          )}
        </button>
      </div>
    </div>
  );
}

export default App;
