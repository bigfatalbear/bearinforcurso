import test from "node:test";
import assert from "node:assert/strict";
import { getLessonProgress, getOverallProgress, saveLessonProgress } from "../../js/state.js";

test("lesson progress can resume and complete", async () => {
  const id = `lesson-${Date.now()}`;
  await saveLessonProgress(id, 1, 4);
  assert.equal((await getLessonProgress(id)).percent, 50);
  await saveLessonProgress(id, 3, 4, true);
  assert.equal((await getLessonProgress(id)).completed, true);
});

test("overall progress summarizes started lessons", async () => {
  const lessons = [
    { lesson: { id: `sum-a-${Date.now()}` } },
    { lesson: { id: `sum-b-${Date.now()}` } },
  ];
  await saveLessonProgress(lessons[0].lesson.id, 0, 2, true);
  const summary = await getOverallProgress(lessons);
  assert.equal(summary.started, 1);
  assert.equal(summary.completed, 1);
});
