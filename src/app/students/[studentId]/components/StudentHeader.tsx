"use client";

import Image from "next/image";
import Link from "next/link";

import { Box, Typography } from "@mui/material";
import Btn from "@/app/ui/button/Button";
import type { Student } from "@/types/student";

export default function StudentHeader({
  student,
}: {
  student: Student;
}) {
  return (
    <Box className="flex w-full flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <Box className="flex min-w-0 items-center gap-4 self-start">
        <Box className="relative w-20 h-20 shrink-0 overflow-hidden rounded-full">
          <Image
            src={student.avatarUrl}
            alt={`${student.name}'s avatar`}
            fill
            sizes="80px"
            className="object-cover"
          />
        </Box>

        <Box>
          <Typography variant="h4" component="h1" className="font-semibold">
            {student.name}
          </Typography>

          <Typography variant="body2" color="text.secondary" className="mt-1">
            {student.age} years old · {student.level} · {student.focus} focus
          </Typography>
        </Box>
      </Box>

      <Btn
        text="Edit profile"
        component={Link}
        href={`/students/${student.id}/edit`}
        variant="outlined"
        className="self-start shrink-0 sm:self-auto"
      />
    </Box>
  );
}
