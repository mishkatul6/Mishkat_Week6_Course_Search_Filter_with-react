function FilterPanel({
  search, setSearch,
  category, setCategory,
  level, setLevel,
  sort, setSort,
  onReset
}) {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form
      className="filter-panel card mb-4 p-3 p-md-4"
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search and filter courses"
    >
      <div className="row g-3 align-items-end">
        <div className="col-12 col-md-6 col-lg-3">
          <label htmlFor="searchInput" className="form-label">Search courses</label>
          <input
            type="search"
            className="form-control"
            id="searchInput"
            placeholder="e.g. web or python"
            autoComplete="off"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <label htmlFor="categoryFilter" className="form-label">Category</label>
          <select
            className="form-select"
            id="categoryFilter"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Web Development">Web Development</option>
            <option value="Programming">Programming</option>
            <option value="Graphic Design">Graphic Design</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Data Science">Data Science</option>
          </select>
        </div>

        <div className="col-6 col-md-4 col-lg-2">
          <label htmlFor="levelFilter" className="form-label">Level</label>
          <select
            className="form-select"
            id="levelFilter"
            value={level}
            onChange={(event) => setLevel(event.target.value)}
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div className="col-6 col-md-4 col-lg-2">
          <label htmlFor="sortSelect" className="form-label">Sort by</label>
          <select
            className="form-select"
            id="sortSelect"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="title">Title (A–Z)</option>
            <option value="duration">Shortest first</option>
          </select>
        </div>

        <div className="col-12 col-md-4 col-lg-2">
          <button type="button" className="btn btn-outline-success w-100" onClick={onReset}>
            Clear Filters
          </button>
        </div>
      </div>
    </form>
  );
}

export default FilterPanel;
