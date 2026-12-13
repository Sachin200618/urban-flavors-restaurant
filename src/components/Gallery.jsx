const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80",
    alt: "Festive restaurant table setting",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    alt: "Warm food served in a restaurant",
  },
  {
    src: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=800&q=80",
    alt: "Fresh salad on a wooden table",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    alt: "Chef cooking in an open kitchen",
  },
  {
    src: "https://images.unsplash.com/photo-1512058564366-c9e3d4bb5d1b?auto=format&fit=crop&w=800&q=80",
    alt: "People enjoying dinner together",
  },
];

function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="section-heading">
        <p className="eyebrow">Visual Feast</p>
        <h2>Gallery</h2>
        <p>See the plates, space, and atmosphere that make Urban Flavors feel like a special destination.</p>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((image) => (
          <img key={image.src} src={image.src} alt={image.alt} />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
