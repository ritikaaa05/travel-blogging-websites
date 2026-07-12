import "./CreatePost.css";

function CreatePost() {
  return (
    <div className="create-page">

      <div className="create-card">

        <div className="create-header">
          <h1>Create Your Travel Story</h1>
          <p>
            Share your unforgettable journeys, travel tips and beautiful
            destinations with travelers around the world.
          </p>
        </div>

        <form className="create-form">

          <div className="input-group">
            <label>Post Title</label>
            <input type="text" placeholder="Amazing Trip to Manali" />
          </div>

          <div className="input-group">
            <label>Destination</label>
            <input type="text" placeholder="Manali, Himachal Pradesh" />
          </div>

          <div className="input-group">
            <label>Category</label>

            <select>
              <option>Select Category</option>
              <option>Beach</option>
              <option>Mountains</option>
              <option>Nature</option>
              <option>Heritage</option>
              <option>Adventure</option>
            </select>

          </div>

          <div className="input-group">
            <label>Image URL</label>
            <input
              type="text"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="input-group full">
            <label>Travel Story</label>

            <textarea
              rows="8"
              placeholder="Write your complete travel story..."
            ></textarea>

          </div>

          <div className="input-group full">
            <label>Travel Tips</label>

            <textarea
              rows="4"
              placeholder="Share useful travel tips..."
            ></textarea>

          </div>

          <button className="publish-btn">
            🚀 Publish Travel Post
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreatePost;