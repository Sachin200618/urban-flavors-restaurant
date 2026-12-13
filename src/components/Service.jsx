const items = [
  {
    title: "Breakfast",
    description: "Fresh, filling morning plates with tea, coffee, and campus-friendly comfort.",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80",
    alt: "Breakfast plate with eggs and vegetables",
  },
  {
    title: "Appetizers",
    description: "Crispy starters, small plates, and shareable bites before the main course.",
    image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=900&q=80",
    alt: "Appetizers served on a restaurant table",
  },
  {
    title: "Drinks",
    description: "Mocktails, coolers, shakes, and warm beverages made to match every meal.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
    alt: "Colorful drinks with ice and garnish",
  },
];

function Service() {
  return (
    <section className="section service">
      <div className="section-heading">
        <p className="eyebrow">Flavors for royalty</p>
        <h2>We Offer Top Notch</h2>
        <p>The fondest memories are made when gathered around the table.</p>
      </div>
      <div className="service-grid">
        {items.map((item) => (
          <article className="feature-card" key={item.title}>
            <img src={item.image} alt={item.alt} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Service;
