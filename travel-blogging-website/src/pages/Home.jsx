import { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import Footer from "../components/Footer";


/* ================= HERO SECTION ================= */

function Home() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const destinations = [
  {
    name: "Goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
    description: "Beautiful beaches and nightlife."
  },
  {
    name: "Manali",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
    description: "Snowy mountains and adventures."
  },
  {
    name: "Jaipur",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245",
    description: "The Pink City of India."
  },
  {
    name: "Kerala",
    image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e",
    description: "God's Own Country."
  },
  {
    name: "Ladakh",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
    description: "Land of High Passes."
  },
  {
    name: "Punjab",
    image: "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16",
    description: "Golden City."
  }
];
const filteredDestinations = destinations.filter((place) => {
  const matchSearch = place.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchCategory =
    category === "All" ||
    place.description.toLowerCase().includes(category.toLowerCase());

  return matchSearch && matchCategory;
});

  return (
    <>
      <section className="home">
  <div className="hero-overlay"></div>

  <div className="hero-content">

    <p className="tagline">
      🌍 Explore • Write • Inspire
    </p>

    <h1>
      Share Your Travel Stories
      <br />
      With The World
    </h1>

    <p className="hero-text">
      Discover breathtaking destinations, write unforgettable stories,
      and inspire thousands of travelers across the globe.
    </p>

    <div className="hero-buttons">

      <Link to="/explore" className="btn-primary">
        Explore Posts
      </Link>

      <Link to="/create-post" className="btn-secondary">
        Create Post
      </Link>

    </div>

    <div className="hero-stats">

      <div className="stat-box">
        <h2>25K+</h2>
        <p>Travelers</p>
      </div>

      <div className="stat-box">
        <h2>12K+</h2>
        <p>Travel Blogs</p>
      </div>

      <div className="stat-box">
        <h2>150+</h2>
        <p>Destinations</p>
      </div>

      <div className="stat-box">
        <h2>4.9★</h2>
        <p>User Rating</p>
      </div>

    </div>

    <div className="scroll-down">
      ↓ Scroll Down
    </div>

  </div>
</section>
{/* ================= FEATURED DESTINATIONS ================= */}
<section className="destinations">

  <div className="section-heading">

    <p>Top Places</p>

    <h1>Featured Destinations</h1>

    <span>
      Discover India's most loved travel destinations chosen by thousands of travelers.
    </span>

  </div>

  <SearchBar
    search={search}
    setSearch={setSearch}
  />

  <CategoryFilter
    category={category}
    setCategory={setCategory}
  />

  <div className="destination-grid">

    {filteredDestinations.map((place,index)=>(

      <div className="destination-card" key={index}>

        <div className="destination-image">

          <img
            src={place.image}
            alt={place.name}
          />

          <span className="destination-badge">
            🔥 Trending
          </span>

        </div>

        <div className="destination-content">

          <h3>{place.name}</h3>

          <p>{place.description}</p>

          <div className="destination-info">

            <span>⭐ 4.9</span>

            <span>📍 India</span>

          </div>

          <Link
            to="/explore"
            className="explore-btn"
          >
            Explore Now →
          </Link>

        </div>

      </div>

    ))}

  </div>

</section>

{/* ================= WHY CHOOSE US ================= */}

<section className="why-section">

  <div className="section-heading">

    <p>Why Choose Us</p>

    <h1>Travel Better With WanderWorld</h1>

    <span>
      Everything you need to discover amazing destinations and share unforgettable travel experiences.
    </span>

  </div>

  <div className="why-grid">

    <div className="why-card">
      <div className="why-icon">🌍</div>
      <h3>Explore Destinations</h3>
      <p>Discover breathtaking places from every corner of the world.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">✈️</div>
      <h3>Travel Stories</h3>
      <p>Read inspiring blogs shared by passionate travelers.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">📸</div>
      <h3>Share Memories</h3>
      <p>Upload your adventures and inspire thousands of explorers.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">🧭</div>
      <h3>Travel Guides</h3>
      <p>Get expert travel tips and destination recommendations.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">❤️</div>
      <h3>Community</h3>
      <p>Connect with travel lovers and make new friends.</p>
    </div>

    <div className="why-card">
      <div className="why-icon">⭐</div>
      <h3>Trusted Reviews</h3>
      <p>Explore genuine reviews from real travelers.</p>
    </div>

  </div>

</section>

{/* ================= TESTIMONIALS ================= */}

<section className="testimonials-section">

  <div className="section-heading">

    <p>Happy Travelers</p>

    <h1>What Our Travelers Say</h1>

    <span>
      Hear from passionate travelers who explored amazing destinations with WanderWorld.
    </span>

  </div>

  <div className="testimonial-grid">

    <div className="testimonial-card">

      <img
        src="https://randomuser.me/api/portraits/women/44.jpg"
        alt="Traveler"
      />

      <h3>Priya Sharma</h3>

      <div className="stars">
        ⭐⭐⭐⭐⭐
      </div>

      <p>
        "WanderWorld completely changed the way I plan my trips. The travel blogs are inspiring and very helpful."
      </p>

    </div>

    <div className="testimonial-card">

      <img
        src="https://randomuser.me/api/portraits/men/32.jpg"
        alt="Traveler"
      />

      <h3>Rahul Verma</h3>

      <div className="stars">
        ⭐⭐⭐⭐⭐
      </div>

      <p>
        "A beautiful platform for travel lovers. I found amazing destinations and shared my own adventures."
      </p>

    </div>

    <div className="testimonial-card">

      <img
        src="https://randomuser.me/api/portraits/women/68.jpg"
        alt="Traveler"
      />

      <h3>Anjali Singh</h3>

      <div className="stars">
        ⭐⭐⭐⭐⭐
      </div>

      <p>
        "The UI is modern and easy to use. I love reading stories from travelers around the world."
      </p>

    </div>

  </div>

</section>

{/* ================= CTA SECTION ================= */}

<section className="cta-section">

  <div className="cta-box">

    <p className="cta-tag">
      ✈ Start Your Journey Today
    </p>

    <h1>
      Turn Your Journey Into A Story
    </h1>

    <p className="cta-description">
      Every destination has a story waiting to be told. Share your travel experiences,
      inspire thousands of explorers, and become a part of the WanderWorld community.
    </p>

    <div className="cta-buttons">

      <Link to="/create-post" className="cta-primary-btn">
        ✍ Create Your First Blog
      </Link>

      <Link to="/explore" className="cta-secondary-btn">
        🌍 Explore Stories
      </Link>

    </div>

  </div>

</section>

{/* ================= NEWSLETTER SECTION ================= */}

<section className="newsletter-section">

  <div className="newsletter-box">

    <p className="newsletter-tag">
      📬 Stay Connected
    </p>

    <h1>Subscribe For Travel Updates</h1>

    <p className="newsletter-text">
      Get the latest travel guides, destination tips, exclusive offers,
      and inspiring travel stories delivered directly to your inbox.
    </p>

    <form className="newsletter-form">

      <input
        type="email"
        placeholder="Enter your email address"
      />

      <button type="submit">
        Subscribe
      </button>

    </form>

    <small>
      🔒 We respect your privacy. No spam, unsubscribe anytime.
    </small>

  </div>
</section>
     <Footer/>
    </>
  );
}

export default Home;