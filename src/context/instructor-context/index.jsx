import { courseCurriculumInitialFormData, courseLandingInitialFormData } from "@/config";
import { createContext, useState } from "react";

export const InstructorContext = createContext(null);

export function InstructorProvider({ children }) {

  const [courseLandingFormData, setCourseLandingFormData] = useState(
    courseLandingInitialFormData
  );

  const [courseCurriculumFormData, setCourseCurriculumFormData] = useState(
    courseCurriculumInitialFormData
  );

  const [mediaUploadProgress, setMediaUploadProgress] = useState(false);

  const [instructorCoursesList, setInstructorCoursesList] = useState([]);

  const [currentEditedCourseId, setCurrentEditedCourseId] = useState(null);



  return (
    <InstructorContext.Provider
      value={{
        courseLandingFormData,
        setCourseLandingFormData,
        courseCurriculumFormData,
        setCourseCurriculumFormData,
        mediaUploadProgress,
        setMediaUploadProgress,
        instructorCoursesList, 
        setInstructorCoursesList,
        currentEditedCourseId, 
        setCurrentEditedCourseId
      }}
    >
      {children}
    </InstructorContext.Provider>
  );
}