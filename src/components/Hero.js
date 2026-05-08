export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__eyebrow">Guide de voyage</p>
        <h1 id="hero-title" className="hero__title">
          Des Alpes à Tahiti
        </h1>
        <p className="hero__lead">
          Hôtels, événements, paysages et tables — une sélection d’idées pour explorer la France
          métropolitaine et les territoires d’outre-mer.
        </p>
      </div>
      <div className="hero__gradient" aria-hidden="true" />
    </section>
  );
}
