const specials = [
  {
    tag: "Hot Deal",
    title: "Campus Feast",
    description: "Two courses with a drink, served quickly for friends and study groups.",
    price: "Rs. 299",
  },
  {
    tag: "Chef's Choice",
    title: "Seasonal Tasting",
    description: "Five small plates inspired by the season, perfect for sharing.",
    price: "Rs. 450",
  },
  {
    tag: "Sweet Finish",
    title: "Signature Dessert",
    description: "House-made kulfi with candied cashews, rose, and a crunchy cookie.",
    price: "Rs. 120",
  },
];

function Specials() {
  return (
    <section className="section specials" id="specials">
      <div className="section-heading">
        <p className="eyebrow">Chef's Picks</p>
        <h2>Today's Specials</h2>
        <p>Seasonal plates, student favorites, and curated combos made just for Urban Flavors.</p>
      </div>
      <div className="specials-grid">
        {specials.map((item) => (
          <article className="special-card" key={item.title}>
            <span className="card-tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <strong>{item.price}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Specials;
