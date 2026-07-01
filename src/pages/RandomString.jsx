import { useState, useCallback, useEffect } from "react";

function RandomString() {

        const [length, setLength] = useState(10);
        const [randomString, setRandomString] = useState("");
        const generateString = useCallback(() => {
        const characters =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

        let result = "";

        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            result += characters[randomIndex];
        }

        setRandomString(result);
        }, [length]);
        useEffect(() => {
            generateString();
            }, [generateString]);
    return (
  <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-lg">
    <h1 className="text-2xl font-bold mb-4">
      Random String Generator
    </h1>

    <p className="mb-2">
      Length: {length}
    </p>

    <input
      type="range"
      min="5"
      max="30"
      value={length}
      onChange={(e) => setLength(Number(e.target.value))}
      className="w-full mb-4"
    />

    <input
      type="text"
      value={randomString}
      readOnly
      className="w-full border p-2 rounded mb-4"
    />

    <button
      onClick={generateString}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
    >
      Generate
    </button>
  </div>
);

}

export default RandomString;