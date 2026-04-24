import { useMemo, useState } from "react";
import CourseCard from "../components/CourseCard.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Courses() {
  const { courses } = useApp();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(courses.map((c) => c.category))], [courses]);

  const filtered = courses.filter((c) =>
    (category === "All" || c.category === category) &&
    (c.title.toLowerCase().includes(q.toLowerCase()) ||
      c.description.toLowerCase().includes(q.toLowerCase()) ||
      c.instructor.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <>
      <div className="section-head course-catalog-head">
        <div>
          <h1>Course catalog</h1>
          <p>Find your next thing to learn.</p>
        </div>
      </div>

      <div className="course-toolbar">
        <div className="course-search">
          <input
            className="input"
            placeholder="Search courses or instructors..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div className="course-filters">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`tag chip ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="course-count">{filtered.length} of {courses.length} courses</p>

      {filtered.length === 0
        ? <div className="empty panel">No courses match your filters.</div>
        : <div className="grid grid-courses">{filtered.map((c) => <CourseCard key={c.id} course={c} />)}</div>}
    </>
  );
}
