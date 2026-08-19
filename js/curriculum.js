import { orientation } from "./tracks/t0-orientation.js";
import { values } from "./tracks/t1-values.js";
import { bindings } from "./tracks/t2-bindings.js";
import { control } from "./tracks/t3-control.js";
import { functions } from "./tracks/t4-functions.js";
import { oop } from "./tracks/t5-oop.js";
import { collections } from "./tracks/t6-collections.js";
import { asyncTrack } from "./tracks/t7-async.js";
import { modules } from "./tracks/t8-modules.js";
import { expert } from "./tracks/t9-expert.js";

export const TRACKS = [
  orientation,
  values,
  bindings,
  control,
  functions,
  oop,
  collections,
  asyncTrack,
  modules,
  expert,
].map((track) => ({
  ...track,
  lessons: track.lessons.map((lesson) => ({
    ...lesson,
    trackId: track.id,
    trackTitle: track.title,
  })),
}));

export function allLessons() {
  return TRACKS.flatMap((track) => track.lessons);
}

export function lessonById(id) {
  return allLessons().find((lesson) => lesson.id === id) || null;
}

export function neighbors(id) {
  const list = allLessons();
  const index = list.findIndex((lesson) => lesson.id === id);
  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index >= 0 && index < list.length - 1 ? list[index + 1] : null,
  };
}
