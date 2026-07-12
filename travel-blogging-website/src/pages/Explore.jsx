import "./Explore.css";

function Explore() {
  const posts = [
    {
      title: "Beautiful Beach Escape",
      location: "Goa, India",
      author: "Vartika Dwivedi",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    },
    {
      title: "Mountain Adventure",
      location: "Manali, India",
      author: "Alekh Tiwari",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
    },
    {
      title: "Royal City Journey",
      location: "Jaipur, India",
      author: "Saumya Dubey",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900",
    },
    {
      title: "Backwaters Paradise",
      location: "Kerala, India",
      author: "Saumya Pandey",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=900",
    },
    {
      title: "Golden City",
      location: "Punjab, India",
      author: "Ritika Singh",
      rating: "5.0",
      image:
        "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?w=900",
    },
    {
      title: "Lakes & Mountains",
      location: "Nainital, India",
      author: "Shambhavi Singh",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    },
  ];

  return (
    <section className="explore-page">

      {/* Hero */}
      <div className="explore-hero">
        <h1>🌍 Explore Amazing Destinations</h1>
        <p>
          Discover breathtaking places, inspiring travel stories,
          and unforgettable adventures from around the world.
        </p>
      </div>

      {/* Search */}
      <div className="search-filter">
        <input type="text" placeholder="🔍 Search destination..." />

        <select>
          <option>All Categories</option>
          <option>🏖 Beaches</option>
          <option>🏔 Mountains</option>
          <option>🌿 Nature</option>
          <option>🏰 Heritage</option>
        </select>
      </div>

      {/* Cards */}
      <div className="post-grid">

        {posts.map((post, index) => (

          <div className="post-card" key={index}>

            <div className="image-box">

              <img src={post.image} alt={post.title} />

              <span className="rating">
                ⭐ {post.rating}
              </span>

            </div>

            <div className="post-content">

              <h3>{post.title}</h3>

              <p className="location">
                📍 {post.location}
              </p>

              <p className="author">
                ✍ {post.author}
              </p>

              <div className="card-buttons">

                <button className="read-btn">
                  Read More →
                </button>

                <button className="like-btn">
                  ❤️
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Explore;