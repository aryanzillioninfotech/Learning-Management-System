export interface Lesson {
  id: number;
  title: string;
  completed?: boolean;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}
