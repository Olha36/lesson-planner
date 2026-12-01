"use client";
import { formatDate } from "@/lib/formatters";
import type { StudentNote } from "@/types/student";
import { Box, Card, CardContent, Typography } from "@mui/material";

import NoteAltOutlinedIcon from "@mui/icons-material/NoteAltOutlined";
import AddIcon from "@mui/icons-material/Add";
import OptionsMenu from "@/app/ui/optionsMenu/optionsmenu";
import Btn from "@/app/ui/button/Button";

type StudentNotesProps = {
  notes: StudentNote[];
};

export default function StudentsNotes({ notes }: StudentNotesProps) {
  return (
    <Card variant="outlined" className="rounded-2xl">
      <CardContent className="p-6">
        <Box className="mb-5 flex items-center justify-between gap-4">
          <Box className="flex items-center gap-3">
            <Box className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
              <NoteAltOutlinedIcon className="text-purple-600" />
            </Box>

            <Typography variant="h6" className="font-semibold">
              Student Notes
            </Typography>
          </Box>

          <Btn text="Add note" startIcon={<AddIcon fontSize="small" />} />
        </Box>

        <Box className="flex flex-col gap-3">
          {notes.map((note) => (
            <Box
              key={note.id}
              className="grid grid-cols-1 items-center gap-3 rounded-xl bg-purple-50/80 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-4"
            >
              <Typography variant="body2" className="leading-5 text-gray-800">
                {note.description}
              </Typography>

              <Typography
                component="time"
                dateTime={note.createdAt}
                variant="caption"
                color="text.secondary"
                className="whitespace-nowrap"
              >
                {formatDate(note.createdAt)}
              </Typography>

              <OptionsMenu />
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
