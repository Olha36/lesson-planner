import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/formatters";
import type { Student } from "@/types/student";

export default function StudentsCard({ student }: { student: Student }) {
  const lastLesson = student.lessons.reduce<(typeof student.lessons)[number] | null>(
    (latest, lesson) => (!latest || lesson.date > latest.date ? lesson : latest),
    null,
  );

  return (
    <Link
      href={`/students/${student.id}`}
      className="group block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
      aria-label={`Open ${student.name}'s profile`}
    >
      <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex min-w-0 items-start gap-4">
          <Image
            src={student.avatarUrl}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-semibold text-gray-900">
              {student.name}
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              {student.age} years old · {student.level}
            </p>
            <p className="mt-3 inline-flex rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-700">
              {student.focus} · {student.learningGoal}
            </p>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm text-gray-500">
          <span>
            {lastLesson ? `Last lesson ${formatDate(lastLesson.date)}` : "No lessons yet"}
          </span>
          <span className="shrink-0 font-medium text-purple-700 group-hover:text-purple-800">
            View profile <span aria-hidden="true">→</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
