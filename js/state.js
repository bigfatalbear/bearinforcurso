import { preferences, storage } from "./storage.js";

const EMPTY_PROGRESS = Object.freeze({ lessons: {}, updatedAt: null });

export async function getProgress() {
  const saved = await storage.get("progress");
  return saved && typeof saved.lessons === "object" ? saved : structuredClone(EMPTY_PROGRESS);
}

export async function saveLessonProgress(lessonId, cardIndex, totalCards, completed = false) {
  const progress = await getProgress();
  const previous = progress.lessons[lessonId] ?? {};
  const percent = totalCards ? Math.round((Math.min(cardIndex + 1, totalCards) / totalCards) * 100) : 0;
  progress.lessons[lessonId] = {
    card: completed ? Math.max(totalCards - 1, 0) : Math.max(0, cardIndex),
    percent: completed ? 100 : percent,
    completed: completed || Boolean(previous.completed),
    startedAt: previous.startedAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  progress.updatedAt = new Date().toISOString();
  await storage.set("progress", progress);
  return progress.lessons[lessonId];
}

export async function getLessonProgress(lessonId) {
  const progress = await getProgress();
  return progress.lessons[lessonId] ?? null;
}

export async function getOverallProgress(lessons) {
  const progress = await getProgress();
  const entries = lessons.map(({ lesson }) => progress.lessons[lesson.id]).filter(Boolean);
  const total = lessons.length;
  const completed = entries.filter((entry) => entry.completed).length;
  const percent = total ? Math.round((entries.reduce((sum, entry) => sum + (entry.percent ?? 0), 0) / total)) : 0;
  return { total, started: entries.length, completed, percent };
}

export function getLearnerProfile() {
  return preferences.get("profile", { name: "", level: "" });
}

export function saveLearnerProfile(profile) {
  const name = String(profile.name ?? "").trim().slice(0, 60);
  const level = ["iniciante", "intermediario", "entusiasta"].includes(profile.level) ? profile.level : "";
  preferences.set("profile", { name, level, updatedAt: new Date().toISOString() });
}
