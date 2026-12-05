import {
  Box,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";
import { formatDate } from "@/lib/formatters";
import type { Student } from "@/types/student";

export default function StudentOverview({ student }: { student: Student }) {
  const recentLessons = student.lessons.slice(0, 3);

  return (
    <Box className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card variant="outlined" className="rounded-2xl">
        <CardContent className="p-6">
          <Typography variant="h6" className="mb-6 font-semibold">
            Profile
          </Typography>

          <Box className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <ProfileField label="Level" value={student.level} />
            <ProfileField label="Age" value={`${student.age} years old`} />
            <ProfileField label="Focus" value={student.focus} />
            <ProfileField label="Learning goal" value={student.learningGoal} />
            <ProfileField
              label="Areas to improve"
              value={
                student.weaknesses.length
                  ? student.weaknesses.join(", ")
                  : "Not set"
              }
            />
            <Box className="sm:col-span-2">
              <ProfileField
                label="Notes"
                value={student.profileNotes || "No profile notes yet."}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Card variant="outlined" className="rounded-2xl">
        <CardContent className="p-6">
          <Typography variant="h6" className="mb-6 font-semibold">
            Learning goals
          </Typography>
          {student.goals.length ? (
            <Box className="flex flex-col gap-5">
              {student.goals.map((goal) => (
                <Box key={goal.id}>
                  <Box className="mb-2 flex items-center justify-between gap-4">
                    <Typography variant="body2" className="font-medium">
                      {goal.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {goal.progress}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={goal.progress}
                    aria-label={`${goal.title} progress`}
                    sx={{
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: "#EDE9FE",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: 999,
                        backgroundColor: "#7C3AED",
                      },
                    }}
                  />
                </Box>
              ))}
            </Box>
          ) : (
            <Typography color="text.secondary">
              No learning goals yet.
            </Typography>
          )}
        </CardContent>
      </Card>

      <Card variant="outlined" className="rounded-2xl lg:col-span-2">
        <CardContent className="p-6">
          <Typography variant="h6" className="mb-2 font-semibold">
            Recent lessons
          </Typography>
          {recentLessons.length ? (
            <Box className="divide-y divide-gray-100">
              {recentLessons.map((lesson) => (
                <Box
                  key={lesson.id}
                  className="flex flex-col gap-2 py-4 first:pt-3 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <Box>
                    <Typography variant="subtitle1" className="font-medium">
                      {lesson.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {lesson.subtitle}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {formatDate(lesson.date)} · {lesson.durationMinutes} min
                  </Typography>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography color="text.secondary" className="pt-3">
              No lessons yet.
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <Box className="flex flex-col gap-1">
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body1" className="font-medium">
        {value}
      </Typography>
    </Box>
  );
}
