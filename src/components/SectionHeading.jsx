function SectionHeading({ courseCount }) {
  return (
    <div className="section-heading d-flex justify-content-between align-items-end gap-4 mb-4">
      <div>
        <p className="eyebrow mb-2">YOUR NEXT SKILL STARTS HERE</p>
        <h2 id="courses-heading" className="display-4 fw-bold mb-3">
          Explore Our <span>Courses</span>
        </h2>
        <p className="intro mb-0">
          Search by name, then narrow the list by category and difficulty level.
        </p>
      </div>

      <div className="course-count d-none d-md-flex align-items-center gap-3" aria-live="polite">
        <strong>{String(courseCount).padStart(2, "0")}</strong>
        <span>COURSES<br />FOUND</span>
      </div>
    </div>
  );
}

export default SectionHeading;
