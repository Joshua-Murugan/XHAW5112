import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course } from '@/types';

interface AppContextType {
  selectedCourses: Course[];
  toggleCourse: (course: Course) => void;
  clearSelection: () => void;
  isCourseSelected: (courseId: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedCourses, setSelectedCourses] = useState<Course[]>(() => {
    const stored = localStorage.getItem('selectedCourses');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('selectedCourses', JSON.stringify(selectedCourses));
  }, [selectedCourses]);

  const toggleCourse = (course: Course) => {
    setSelectedCourses((prev) => {
      const exists = prev.find((c) => c.id === course.id);
      if (exists) {
        return prev.filter((c) => c.id !== course.id);
      }
      return [...prev, course];
    });
  };

  const clearSelection = () => {
    setSelectedCourses([]);
  };

  const isCourseSelected = (courseId: string) => {
    return selectedCourses.some((c) => c.id === courseId);
  };

  return (
    <AppContext.Provider value={{ selectedCourses, toggleCourse, clearSelection, isCourseSelected }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
