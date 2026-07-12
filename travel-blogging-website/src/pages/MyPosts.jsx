function MyPosts() {
  return (
    <section className="my-posts-page">
      <div className="section-heading">
        <p>Your Stories</p>
        <h1>My Travel Posts</h1>
      </div>

      <div className="post-grid">
        <div className="post-card">
          <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2" />
          <h3>Goa Beach Trip</h3>
          <p>Goa, India</p>
          <div className="card-actions">
            <button>Edit</button>
            <button className="delete-btn">Delete</button>
          </div>
        </div>

        <div className="post-card">
          <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" />
          <h3>Manali Adventure</h3>
          <p>Manali, India</p>
          <div className="card-actions">
            <button>Edit</button>
            <button className="delete-btn">Delete</button>
          </div>
        </div>

        <div className="post-card">
          <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da" />
          <h3>Jaipur City Tour</h3>
          <p>Jaipur, India</p>
          <div className="card-actions">
            <button>Edit</button>
            <button className="delete-btn">Delete</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MyPosts;