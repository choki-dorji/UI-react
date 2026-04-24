import { createContext, useContext, useMemo, useState, useEffect } from "react";
import data from "../data/courses.json";

const AppContext = createContext(null);

const ROLE_TO_USER = { student: "u1", instructor: "i1", admin: "a1" };

export function AppProvider({ children }) {
  const [users, setUsers] = useState(data.users);
  const [courses, setCourses] = useState(data.courses);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId]
  );

  const value = {
    users, courses, currentUser, theme,
    loginAs: (role) => setCurrentUserId(ROLE_TO_USER[role]),
    logout: () => setCurrentUserId(null),
    toggleTheme: () => setTheme(prev => prev === 'dark' ? 'light' : 'dark'),
    enroll: (courseId) => {
      if (!currentUser) return;
      setCourses((prev) => prev.map((c) =>
        c.id === courseId && !c.enrolledStudents.includes(currentUser.id)
          ? { ...c, enrolledStudents: [...c.enrolledStudents, currentUser.id] }
          : c
      ));
    },
    unenroll: (courseId) => {
      if (!currentUser) return;
      setCourses((prev) => prev.map((c) =>
        c.id === courseId
          ? { ...c, enrolledStudents: c.enrolledStudents.filter((id) => id !== currentUser.id) }
          : c
      ));
    },
    addCourse: (c) => setCourses((prev) => [
      ...prev,
      { ...c, id: `c${Date.now()}`, enrolledStudents: [], progress: 0 }
    ]),
    updateCourse: (id, patch) => setCourses((prev) => prev.map((c) => c.id === id ? { ...c, ...patch } : c)),
    deleteCourse: (id) => setCourses((prev) => prev.filter((c) => c.id !== id)),
    deleteUser: (id) => setUsers((prev) => prev.filter((u) => u.id !== id)),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
