import { CourseArtwork } from "@/components/course-artwork";
import type { DigitalCourse } from "@/lib/commercial-catalog";

export function CourseCard({ course }: { course: DigitalCourse }) {
  return (
    <article className="course-card">
      <div className="course-artwork-frame">
        <CourseArtwork kind={course.artwork} />
        <span className="course-artwork-glow" aria-hidden="true" />
      </div>
      <div className="course-card-content">
        <span className="tag">{course.category}</span>
        <h3>{course.name}</h3>
        <a
          className="button button-primary"
          href={course.href}
          rel="noopener noreferrer sponsored"
          target="_blank"
        >
          Acessar curso <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
