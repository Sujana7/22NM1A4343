import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMapping } from "./utils/shortener";

export default function RedirectPage() {
  const { slug } = useParams<{ slug: string }>();
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const target = getMapping(slug);
    if (target) {
      // use replace so back button doesn't keep the short URL
      window.location.replace(target);
    } else {
      setNotFound(true);
    }
  }, [slug]);

  return (
    <div style={{ padding: 24 }}>
      {notFound ? (
        <>
          <h1>404 — Short link not found</h1>
          <p>The short link probably hasn't been created in this browser.</p>
        </>
      ) : (
        <>
          <h1>Redirecting…</h1>
          <p>If you are not redirected, the short link does not exist.</p>
        </>
      )}
    </div>
  );
}
