import { categoryImages } from "../data/courses";


function CourseCard({ course }) {
  return (
    <div className="col-12 col-md-6 col-xl-3">
      <article className="card course-card h-100">
        <img
          src={categoryImages[course.category]}
          className="card-img-top course-image"
          alt={`${course.title} course`}
          loading="lazy"
        />

        <div className="card-body d-flex flex-column p-4">
          <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap mb-2">
            <span className="badge category-badge">{course.category}</span>
            <span className="level">{course.level}</span>
          </div>

          <h3 className="card-title">
            <a href={`course.html?id=${course.id}`}>{course.title}</a>
          </h3>

          <p className="card-text">{course.description}</p>

          <div className="course-facts d-flex flex-wrap gap-3 mt-auto pt-3 mb-3">
            <span>◷ {course.duration}</span>
            <span>▤ {course.lessons} lessons</span>
          </div>

          <a href={`course.html?id=${course.id}`} className="btn btn-success course-button w-100">
            Enroll Course <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </div>
  );
}

export default CourseCard;
