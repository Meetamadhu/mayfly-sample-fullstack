"use client";

import { useEffect, useState } from "react";

// In the browser, /api is on the same address as the website.
export default function LiveMenu() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/items")
      .then((res) => res.json())
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  return (
    <section className="card">
      <h2>Loaded in your browser</h2>
      {failed && <p className="note">Couldn&apos;t reach the backend.</p>}
      {!failed && !data && <p className="note">Loading…</p>}
      {data && (
        <>
          <p>{data.items.length} items on the menu</p>
          <p className="note">Served by {data.servedBy}</p>
        </>
      )}
    </section>
  );
}
