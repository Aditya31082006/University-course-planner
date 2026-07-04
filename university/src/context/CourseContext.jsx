import { createContext, useState } from "react";

export const CourseContext = createContext();

function CourseProvider({ children }) {
  const [courses, setCourses] = useState([]);

  const addCourse = (course) => {
    setCourses((prev) => [...prev, course]);
  };

  const deleteCourse = (index) => {
    const updated = [...courses];
    updated.splice(index, 1);
    setCourses(updated);
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        addCourse,
        deleteCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export default CourseProvider;