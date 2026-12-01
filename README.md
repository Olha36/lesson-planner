# Lesson Planner

A Next.js app for managing students, planning lessons, and tracking learning progress.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Student data

Student pages, the roster, and dashboard use the same typed student model in `src/types/student.ts` and read records through the async functions in `src/data/student-repository.ts`.

`src/data/student-fixtures.ts` contains temporary sample records for local development. Replace the repository implementation with MongoDB or API queries when the database is ready, then remove the fixtures file. UI components should not import fixture data directly.

## Project checks

```bash
npm run lint
npx tsc --noEmit
```
