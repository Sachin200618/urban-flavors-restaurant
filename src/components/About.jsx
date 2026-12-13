function About() {
  return (
    <section className="section about" id="about">
      <div className="about-copy">
        <p className="eyebrow">Our Story</p>
        <h2>Every Flavor Tells a Story</h2>
        <p>
          Urban Flavors brings together Indian, Chinese, Japanese, Thai, Turkish, French,
          and Italian inspiration with a modern twist. The result is a relaxed restaurant
          experience with colorful plates, friendly service, and food that feels special
          without feeling distant.
        </p>
        <div className="stats">
          <span>
            <strong>7+</strong>Cuisines
          </span>
          <span>
            <strong>40+</strong>Dishes
          </span>
          <span>
            <strong>100%</strong>Fresh
          </span>
        </div>
        <a className="btn secondary" href="#reservation">
          Reserve Now
        </a>
      </div>
      <div className="about-media">
        <img
          className="main-photo"
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85"
          alt="Chef plating food in a restaurant kitchen"
        />
        <img
          className="float-photo"
          src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=700&q=80"
          alt="Fresh pasta and herbs on a table"
        />
      </div>
    </section>
  );
}

export default About;
