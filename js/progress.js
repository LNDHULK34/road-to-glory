const KEY = "rtg.progress.v1";

const empty = () => ({
  completed: {},
  predicts: {},
  quizzes: {},
  challenges: {},
  notes: {},
  lastLesson: null,
  startedAt: Date.now(),
});

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

export function saveProgress(next) {
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function updateProgress(mutator) {
  const current = loadProgress();
  const next = mutator({ ...current });
  return saveProgress(next);
}

export function lessonScore(lesson, progress) {
  const predicts = (lesson.sections || []).filter((s) => s.type === "predict");
  const quizzes = (lesson.sections || []).filter((s) => s.type === "quiz");
  const challenge = (lesson.sections || []).find((s) => s.type === "challenge");

  let needed = 0;
  let got = 0;

  predicts.forEach((section, i) => {
    needed += 1;
    if (progress.predicts[`${lesson.id}:${i}`] === section.answer) got += 1;
  });

  quizzes.forEach((quiz, qi) => {
    (quiz.questions || []).forEach((question, qn) => {
      needed += 1;
      if (progress.quizzes[`${lesson.id}:${qi}:${qn}`] === question.answer) got += 1;
    });
  });

  if (challenge) {
    needed += 1;
    if (progress.challenges[lesson.id]) got += 1;
  }

  if (needed === 0) {
    return {
      needed: 1,
      got: progress.completed[lesson.id] ? 1 : 0,
      done: !!progress.completed[lesson.id],
    };
  }

  return { needed, got, done: got === needed };
}

export function trackScore(track, progress) {
  const parts = track.lessons.map((lesson) => lessonScore(lesson, progress));
  const needed = parts.reduce((a, p) => a + p.needed, 0);
  const got = parts.reduce((a, p) => a + p.got, 0);
  const doneLessons = parts.filter((p) => p.done).length;
  return {
    needed,
    got,
    doneLessons,
    totalLessons: track.lessons.length,
    done: doneLessons === track.lessons.length && track.lessons.length > 0,
  };
}
