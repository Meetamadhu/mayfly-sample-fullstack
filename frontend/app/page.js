import LiveMenu from "./live-menu";

export const dynamic = "force-dynamic";

// On the server, the backend is at PREVIEW_API_URL in a Mayfly preview, or API_URL locally.
const API = process.env.PREVIEW_API_URL || process.env.API_URL || "http://localhost:5000";

async function getMenu() {
  try {
    const res = await fetch(`${API}/api/items`, { cache: "no-store" });
    return await res.json();
  } catch {
    return null;
  }
}

export default async function Home() {
  const data = await getMenu();
  return (
    <main>
      <h1>Canteen</h1>
      <p className="sub">Today&apos;s menu</p>

      <section className="card">
        <h2>Loaded on the server</h2>
        {data ? (
          <>
            <ul>
              {data.items.map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span>₹{item.price}</span>
                </li>
              ))}
            </ul>
            <p className="note">Served by {data.servedBy}</p>
          </>
        ) : (
          <p className="note">Couldn&apos;t reach the backend.</p>
        )}
      </section>

      <LiveMenu />
    </main>
  );
}
