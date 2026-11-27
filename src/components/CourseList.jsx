import CourseCard from "./CourseCard";
import NoResults from "./NoResults";

function CourseList({ courses }) {
  if (courses.length === 0) {
    return <NoResults />;
  }

  return (
    <div className="row g-4" id="courseContainer">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default CourseList;
