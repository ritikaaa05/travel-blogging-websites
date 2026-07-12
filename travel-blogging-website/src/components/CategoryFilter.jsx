function CategoryFilter({ category, setCategory }) {
  return (
    <div className="category-filter">

      <button
        onClick={() => setCategory("All")}
        className={category === "All" ? "active" : ""}
      >
        All
      </button>

      <button
        onClick={() => setCategory("Beaches")}
        className={category === "Beaches" ? "active" : ""}
      >
        🏖 Beaches
      </button>

      <button
        onClick={() => setCategory("Mountains")}
        className={category === "Mountains" ? "active" : ""}
      >
        🏔 Mountains
      </button>

      <button
        onClick={() => setCategory("Nature")}
        className={category === "Nature" ? "active" : ""}
      >
        🌿 Nature
      </button>

      <button
        onClick={() => setCategory("Heritage")}
        className={category === "Heritage" ? "active" : ""}
      >
        🕌 Heritage
      </button>

    </div>
  );
}

export default CategoryFilter;