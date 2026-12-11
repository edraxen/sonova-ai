
"use client";

import { useState } from "react";

export default function Home() {
  const [genre, setGenre] = useState("Rap");
  const [ambiance, setAmbiance] = useState("Mélancolique");
  const [voix, setVoix] = useState("Masculine");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [audio, setAudio] = useState(null);
  const [error, setError] = useState("");

  async function generateMusic() {
    setLoading(true);
    setError("");
    setAudio(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          genre, ambiance, voix, description
        })
      });

  if (!response.ok) {
  const data = await response.json();
  throw new Error(data.error || "Erreur inconnue");
}

      const blob = await response.blob();
      setAudio(URL.createObjectURL(blob));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#10111b",
      color: "white",
      fontFamily: "Arial",
      padding: "35px 20px"
    }}>
      <div style={{
        maxWidth: 850,
        margin: "auto"
      }}>
        <h1 style={{
          fontSize: 38,
          color: "#a78bfa"
        }}>🎵 SONOVA AI</h1>

        <p>Ton studio musical intelligent.</p>

        <section style={{
          background: "#202133",
          padding: 25,
          borderRadius: 18,
          marginTop: 30
        }}>
          <h2>Créer ma musique</h2>

          <label>Style musical</label>
          <select value={genre}
            onChange={e => setGenre(e.target.value)}>
            {["Rap","Drill","Trap","R&B","Pop","Afro","Rock"].map(x =>
              <option key={x}>{x}</option>
            )}
          </select>

          <label>Ambiance</label>
          <select value={ambiance}
            onChange={e => setAmbiance(e.target.value)}>
            {["Mélancolique","Énergique","Romantique","Sombre","Festive"].map(x =>
              <option key={x}>{x}</option>
            )}
          </select>

          <label>Voix</label>
          <select value={voix}
            onChange={e => setVoix(e.target.value)}>
            {["Masculine","Féminine","Instrumentale"].map(x =>
              <option key={x}>{x}</option>
            )}
          </select>

          <label>Décris ta chanson</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Ex : Un rap mélancolique sur la vie..."
            rows={5}
          />

          <button
            onClick={generateMusic}
            disabled={loading || !description.trim()}
          >
            {loading ? "Création en cours..." : "✨ Générer ma musique"}
          </button>

          {error && <p style={{color:"#ff7777"}}>{error}</p>}

          {audio && (
            <div>
              <h3>🎧 Ta musique est prête !</h3>
              <audio controls src={audio} />
              <a href={audio} download="sonova-ai.mp3">
                Télécharger MP3
              </a>
            </div>
          )}
        </section>
      </div>

      <style jsx>{`
        label {
          display:block;
          margin-top:20px;
          margin-bottom:8px;
        }
        select, textarea {
          display:block;
          width:100%;
          box-sizing:border-box;
          padding:13px;
          border-radius:9px;
          border:1px solid #44445b;
          background:#151624;
          color:white;
          font-size:15px;
        }
        button {
          margin-top:22px;
          width:100%;
          padding:16px;
          border:0;
          border-radius:10px;
          background:#8056e8;
          color:white;
          font-weight:bold;
          cursor:pointer;
        }
        button:disabled {
          opacity:.5;
          cursor:not-allowed;
        }
        audio {
          width:100%;
          margin:15px 0;
        }
      `}</style>
    </main>
  );
}
