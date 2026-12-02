import LiveMenu from "./live-menu";

export const dynamic = "force-dynamic";

// On the server, the backend is at PREVIEW_API_URL in a Mayfly preview, or API_URL locally.
const API = process.env.PREVIEW_API_URL || process.env.API_URL || "http://localhost:5000";

async function getStatus() {
  try {
    const res = await fetch(`${API}/api/status`, { cache: "no-store" });
    return await res.json();
  } catch {
    return null;
  }
}

async function getMenu() {
  try {
    const res = await fetch(`${API}/api/items`, { cache: "no-store" });
    return await res.json();
  } catch {
    return null;
  }
}

// The green or red mark Indian menus use. Nothing is shown when the backend doesn't say.
function Diet({ veg }) {
  if (veg === undefined) return null;
  const label = veg ? "Vegetarian" : "Non-vegetarian";
  return <span className={`diet ${veg ? "veg" : "nonveg"}`} title={label} aria-label={label} />;
}

export default async function Home() {
  const [data, status] = await Promise.all([getMenu(), getStatus()]);
  return (
    <main>
      <h1>Canteen</h1>
      <p className="sub">Today&apos;s menu</p>
      {status && (
        <p className={`status ${status.open ? "open" : "closed"}`}>
          {status.open ? `Open now · closes at ${status.closesAt}` : `Closed · opens at ${status.opensAt}`}
        </p>
      )}

      {data?.special && (
        <section className="card special">
          <h2>Today&apos;s special</h2>
          <p className="special-name">
            <span>
              <Diet veg={data.special.veg} />
              {data.special.name}
            </span>
            <span>₹{data.special.price}</span>
          </p>
          <p className="note">{data.special.note}</p>
        </section>
      )}

      <section className="card">
        <h2>Loaded on the server</h2>
        {data ? (
          <>
            <ul>
              {data.items.map((item) => (
                <li key={item.id}>
                  <span>
                    <Diet veg={item.veg} />
                    {item.name}
                    {item.isNew && <span className="tag">New</span>}
                  </span>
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
