const events = [
  {
    title: "Birthday Bash",
    description: "Custom cake, group platters, and a festive experience for your special day.",
  },
  {
    title: "Campus Meetup",
    description: "Flexible seating, sharing menus, and fast service for student communities.",
  },
  {
    title: "Seasonal Feast",
    description: "Limited-time menus designed around holidays, festivals, and weekend specials.",
  },
];

function Events() {
  return (
    <section className="section events" id="events">
      <div className="section-heading">
        <p className="eyebrow">Gatherings</p>
        <h2>Events & Private Dining</h2>
        <p>From study nights to celebrations, we create menus and spaces for every occasion.</p>
      </div>
      <div className="event-grid">
        {events.map((event) => (
          <article className="event-card" key={event.title}>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Events;
