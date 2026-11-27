import "bootstrap/dist/css/bootstrap.min.css";
import { useMemo, useState } from "react";
import "./App.css";
import CourseList from "./components/CourseList";
import FilterPanel from "./components/FilterPanel";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import { courses as allCourses } from "./data/courses";

function App() {
  // Filter values are React state. Changing them automatically updates the list.
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [sort, setSort] = useState("default");

  const filteredCourses = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    const result = allCourses.filter((course) => {
      const matchesSearch =
        searchText === "" ||
        course.title.toLowerCase().includes(searchText) ||
        course.keywords.some((word) => word.includes(searchText));

      const matchesCategory = category === "All" || course.category === category;
      const matchesLevel = level === "All" || course.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });

    if (sort === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "duration") {
      result.sort(
        (a, b) => parseInt(a.duration, 10) - parseInt(b.duration, 10)
      );
    }

    return result;
  }, [search, category, level, sort]);

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setLevel("All");
    setSort("default");
  }

  return (
    <>
      <Header />
      <Navbar />

      <main>
        <section className="courses-section container py-5" aria-labelledby="courses-heading">
          <SectionHeading courseCount={filteredCourses.length} />

          <FilterPanel
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            level={level}
            setLevel={setLevel}
            sort={sort}
            setSort={setSort}
            onReset={resetFilters}
          />

          <CourseList courses={filteredCourses} />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
