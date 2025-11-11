import courses from "../data/courses.json";
import quiz from "../data/quiz.json";

export const getCourses = async () => {
  await new Promise((r) => setTimeout(r, 1000)); // simulate delay
  return courses;
};

export const getCourseById = async (id: number) => {
  await new Promise((r) => setTimeout(r, 300));
  return courses.find((c) => c.id === id);
};

export const getQuiz = async () => {
  await new Promise((r) => setTimeout(r, 300));
  return quiz;
};
