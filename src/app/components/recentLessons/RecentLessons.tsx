import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/formatters";
import type { Student, StudentLesson } from "@/types/student";

export default function RecentLessons({
  lesson,
  student,
}: {
  lesson: StudentLesson;
  student: Student;
}) {
  return (
    <Link href={`/students/${student.id}?tab=lessons`} className="recent-lessons block">
      <article className="recent-lesson-row">
        <Image
          src={student.avatarUrl}
          alt=""
          width={38}
          height={38}
          className="recent-lesson-avatar"
        />
        <div className="recent-lesson-copy">
          <h3 className="truncate">{lesson.title}</h3>
          <div className="recent-lesson-meta">
            <span>{student.name}</span>
            <span aria-hidden="true">·</span>
            <span>{student.level}</span>
            <span aria-hidden="true">·</span>
            <span>{lesson.subtitle}</span>
          </div>
        </div>
        <time className="recent-lesson-date" dateTime={lesson.date}>
          {formatDate(lesson.date)}
        </time>
        <span className="recent-lesson-duration">{lesson.durationMinutes} min</span>
      </article>
    </Link>
  );
}
