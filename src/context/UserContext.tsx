import { createContext, useContext, useState } from "react";

interface UserData {
  name: string;
  progress: number;
  quizScore: number;
}

interface UserContextProps {
  user: UserData;
  updateProgress: (value: number) => void;
  updateScore: (score: number) => void;
}

const UserContext = createContext<UserContextProps | null>(null);

export const useUser = () => useContext(UserContext)!;

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserData>({ name: "Aryan", progress: 0, quizScore: 0 });

  const updateProgress = (value: number) =>
    setUser((prev) => ({ ...prev, progress: value }));

  const updateScore = (score: number) =>
    setUser((prev) => ({ ...prev, quizScore: score }));

  return (
    <UserContext.Provider value={{ user, updateProgress, updateScore }}>
      {children}
    </UserContext.Provider>
  );
};
