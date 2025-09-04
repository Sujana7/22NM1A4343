import React, { useEffect, useState } from "react";
import { generateSlug, saveMapping, getAllMappings } from "./utils/shortener";

const BASE = window.location.origin + "/s/";

export default function App() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [mappings, setMappings] = useState<Record<string, string>>({});

  useEffect(() => {
    setMappings(getAllMappings());
  }, []);

  const shorten = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const u = new URL(url); // validate
      const slug = generateSlug();
      saveMapping(slug, u.toString());
      setMappings(getAllMappings());
      setMessage(`${BASE}${slug}`);
      setUrl("");
    } catch {
      setMessage("Invalid URL — include protocol (https://).");
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copied to clipboard!");
    } catch {
      setMessage("Copy failed — your browser may block clipboard.");
    }
  };

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1>URL Shortener</h1>

      <form onSubmit={shorten} style={{ marginBottom: 12 }}>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          style={{ width: 420, padding: 8 }}
        />
        <button type="submit" style={{ marginLeft: 8, padding: "8px 12px" }}>
          Shorten
        </button>
      </form>

      {message && <div style={{ marginBottom: 12 }}>{message}</div>}

      <h2>Shortened links</h2>
      <ul>
        {Object.entries(mappings).map(([slug, long]) => (
          <li key={slug} style={{ marginBottom: 8 }}>
            <a href={`/s/${slug}`} target="_blank" rel="noreferrer">
              {BASE}
              {slug}
            </a>{" "}
            — {long}{" "}
            <button onClick={() => copy(`${BASE}${slug}`)} style={{ marginLeft: 8 }}>
              Copy
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
