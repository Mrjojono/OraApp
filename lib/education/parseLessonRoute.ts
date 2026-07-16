export function parseLessonRoute(id: string | undefined): {
  pathId: string;
  lessonId: string;
} {
  const parts = id?.split("_") ?? [];
  return { pathId: parts[0] ?? "", lessonId: parts[1] ?? "" };
}
