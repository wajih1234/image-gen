import React, { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
   if (!prompt.trim()) return;

  setLoading(true);
  setImageUrl(null);

  try {
    const res = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!res.ok) throw new Error("Failed to generate image");

    const data = await res.json(); 
    console.log(data); 

  
    setImageUrl(data.image);



  } catch (err) {
    alert(err.message);
  }

  setLoading(false);

  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>AI Image Generator</h1>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Type something "
        style={{ width: "60%", padding: "10px", fontSize: "16px" }}
      />
      <button
        onClick={handleGenerate}
        disabled={loading}
        style={{ marginLeft: "10px", padding: "10px 20px" }}
      >
        {loading ? "Generating..." : "Generate"}
      </button>

      <div style={{ marginTop: "2rem" }}>
        {imageUrl && (
          <img
            src={imageUrl}
            alt="AI generated"
            style={{ maxWidth: "80%",height:"500px", borderRadius: "8px" }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
