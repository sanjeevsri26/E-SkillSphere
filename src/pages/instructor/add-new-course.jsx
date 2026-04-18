import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum";
import CourseLanding from "@/components/instructor-view/courses/add-new-course/course-landing-page";
import CourseSettings from "@/components/instructor-view/courses/add-new-course/course-settings";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { addNewCourseService, fetchInstructorCourseDetailsService, updateCourseByIdService } from "@/services";
import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";

import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";




import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddNewCoursePage() {
  const {
    courseLandingFormData,
    courseCurriculumFormData,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
    currentEditedCourseId,
    setCurrentEditedCourseId,
  } = useContext(InstructorContext);

  const { auth } = useContext(AuthContext);

  const navigate = useNavigate();
  const params = useParams();

  console.log(params);

  // ================= FETCH COURSE DETAILS =================
  async function fetchCurrentCourseDetails() {
    try {
      const response = await fetchInstructorCourseDetailsService(
        currentEditedCourseId
      );

      if (response?.success) {
        const courseFormData = Object.keys(
          courseLandingInitialFormData
        ).reduce((acc, key) => {
          acc[key] =
            response?.data?.[key] || courseLandingInitialFormData[key];
          return acc;
        }, {});

        setCourseLandingFormData(courseFormData);

        setCourseCurriculumFormData(response?.data?.curriculum || []);

        console.log(courseFormData);
      }

      console.log(response, "response");
    } catch (error) {
      console.log(error);
    }
  }

  // ================= LOAD EDIT COURSE =================
  useEffect(() => {
    if (params?.courseId) {
      setCurrentEditedCourseId(params.courseId);
    }
  }, [params.courseId]);

  useEffect(() => {
    if (currentEditedCourseId) {
      fetchCurrentCourseDetails();
    }
  }, [currentEditedCourseId]);

  // ================= FORM VALIDATION =================
  function isEmpty(value) {
    if (Array.isArray(value)) {
      return value.length === 0;
    }
    return value === "" || value === null || value === undefined;
  }

  function validateFormData() {
    for (const key in courseLandingFormData) {
      if (isEmpty(courseLandingFormData[key])) {
        return false;
      }
    }

    if (courseCurriculumFormData.length === 0) {
      return false;
    }

    let hasFreePreview = false;

    for (const item of courseCurriculumFormData) {
      if (
        isEmpty(item.title) ||
        isEmpty(item.videoUrl) ||
        isEmpty(item.public_id)
      ) {
        return false;
      }

      if (item.freePreview) {
        hasFreePreview = true;
      }
    }

    return hasFreePreview;
  }

  // ================= CREATE COURSE =================
  async function handleCreateCourse() {
    const courseFinalFormData = {
      instructorId: auth?.user?._id,
      instructorName: auth?.user?.userName,
      date: new Date(),

      ...courseLandingFormData,

      students: [],

      curriculum: courseCurriculumFormData,

      isPublished: true,
    };

    const response =
    currentEditedCourseId !== null ? await updateCourseByIdService(currentEditedCourseId, courseFinalFormData) :
    await addNewCourseService(courseFinalFormData);

    if (response?.success) {
      setCourseLandingFormData(courseLandingInitialFormData);
      setCourseCurriculumFormData(courseCurriculumInitialFormData);
      navigate(-1);

      setCurrentEditedCourseId(null)
    }

    console.log(courseFinalFormData, "courseFinalFormData");
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-extrabold mb-5">
          {currentEditedCourseId ? "Edit Course" : "Create New Course"}
        </h1>

        <Button
          disabled={!validateFormData()}
          className="text-sm tracking-widest font-bold px-8"
          onClick={handleCreateCourse}
        >
          SUBMIT
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <Tabs defaultValue="curriculum" className="space-y-4">
            <TabsList>
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>

              <TabsTrigger value="course-landing-page">
                Course Landing Page
              </TabsTrigger>

              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="curriculum">
              <CourseCurriculum />
            </TabsContent>

            <TabsContent value="course-landing-page">
              <CourseLanding />
            </TabsContent>

            <TabsContent value="settings">
              <CourseSettings />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

export default AddNewCoursePage;