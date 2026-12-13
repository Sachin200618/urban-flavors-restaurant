import { useEffect, useMemo, useState } from "react";

const filters = [
  { label: "All", value: "all" },
  { label: "Indian", value: "indian" },
  { label: "Asian", value: "asian" },
  { label: "Italian", value: "italian" },
  { label: "Drinks", value: "drinks" },
];

function Menu() {
  const [selected, setSelected] = useState("all");
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/menu", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch menu");
        }
        return response.json();
      })
      .then((data) => {
        setMenuItems(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError("Failed to load menu. Please try again later.");
          setLoading(false);
          console.error(err);
        }
      });

    return () => controller.abort();
  }, []);

  const visibleItems = useMemo(
    () => menuItems.filter((item) => selected === "all" || item.category === selected),
    [menuItems, selected]
  );

  return (
    <section className="section menu" id="menu">
      <div className="section-heading">
        <p className="eyebrow">Special selection</p>
        <h2>Urban Menu</h2>
        <p>Filter the menu and choose what fits your mood today.</p>
      </div>

      <div className="filter-bar" role="tablist" aria-label="Menu filters">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={selected === filter.value ? "is-active" : ""}
            onClick={() => setSelected(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading menu…</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="menu-grid">
          {visibleItems.map((item) => (
            <article className="menu-item" data-category={item.category} key={item.title}>
              <img src={item.image} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <strong>{item.price}</strong>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Menu;
