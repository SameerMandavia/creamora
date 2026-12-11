function AboutPage() {
  return (
    <main className="feature-page container-fluid px-4 px-lg-5">
      <section className="story-page-hero">
        <span className="section-kicker">THE CREAMORA STORY</span>
        <h1>
          A slower kind of
          <br />
          <em>sweetness.</em>
        </h1>
        <p>
          We started Creamora with a small churn, a big love for beautiful
          ingredients and a belief that dessert can be a daily ritual worth
          savouring.
        </p>
      </section>
      <section className="about-values">
        <div>
          <span className="section-kicker">OUR PHILOSOPHY</span>
          <h2>
            Simple ingredients.
            <br />
            <em>Considered flavour.</em>
          </h2>
        </div>
        <div className="about-copy">
          <p>
            Every tub is made in small batches, with whole ingredients, patient
            churning and an eye for the unexpected. We work with growers and
            makers who care about the details as much as we do.
          </p>
          <p>
            From first scoop to last spoonful, Creamora is here to make ordinary
            moments feel a little more generous.
          </p>
        </div>
      </section>
      <div className="about-quote">“The good stuff takes time.”</div>
    </main>
  );
}


export default AboutPage;
