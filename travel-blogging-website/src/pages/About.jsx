function About() {
  return (
    <section className="about-page">
      <div className="about-box">
        <p className="tagline">About Us</p>
        <h1>Welcome to WanderWorld</h1>

        <p>
          WanderWorld is a travel blogging website where people can share their
          travel experiences, explore destinations, and inspire others to travel.
        </p>

        <div className="about-features">
          <div>
            <h3>🌍 Explore</h3>
            <p>Discover beautiful travel stories and destinations.</p>
          </div>

          <div>
            <h3>✍️ Create</h3>
            <p>Write and publish your own travel posts easily.</p>
          </div>

          <div>
            <h3>🚀 Inspire</h3>
            <p>Help other travelers plan their next journey.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;