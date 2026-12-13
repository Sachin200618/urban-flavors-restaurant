const chefs = [
  {
    name: "Chef Arjun",
    role: "Indian & tandoor specials",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Chef Meera",
    role: "Asian fusion & desserts",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Chef Kabir",
    role: "Italian plates & sauces",
    image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=700&q=80",
  },
];

function Chefs() {
  return (
    <section className="section chefs" id="chefs">
      <div className="section-heading">
        <p className="eyebrow">Meet the team</p>
        <h2>Our Chefs</h2>
      </div>
      <div className="chef-grid">
        {chefs.map((chef) => (
          <article key={chef.name}>
            <img src={chef.image} alt={chef.name} />
            <h3>{chef.name}</h3>
            <p>{chef.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Chefs;
