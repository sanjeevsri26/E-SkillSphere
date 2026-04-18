import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";

import { InstructorContext } from "@/context/instructor-context";

import { Trash, Edit } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { allDeleteCourseService } from "@/services";

function InstructorCourses({ listOfCourses = [] }) {
  const navigate = useNavigate();

  const {
    setCurrentEditedCourseId,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
  } = useContext(InstructorContext);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    try {
      const response = await allDeleteCourseService(id);

      if (response?.success) {
        alert("Course deleted successfully");
        window.location.reload(); // refresh page
      }
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  return (
    <Card>
      <CardHeader className="flex justify-between flex-row items-center">
        <CardTitle className="text-2xl font-extrabold">
          All Courses
        </CardTitle>

        <Button
          onClick={() => {
            setCurrentEditedCourseId(null);
            setCourseLandingFormData(courseLandingInitialFormData);
            setCourseCurriculumFormData(courseCurriculumInitialFormData);

            navigate("/instructor/create-new-course");
          }}
          className="p-6"
        >
          Create New Course
        </Button>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableCaption>
              A list of your recent courses.
            </TableCaption>

            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead className="text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {listOfCourses.length > 0 ? (
                listOfCourses.map((course) => (
                  <TableRow key={course._id}>
                    <TableCell className="font-medium">
                      {course?.title}
                    </TableCell>

                    <TableCell>
                      {course?.students?.length || 0}
                    </TableCell>

                    <TableCell>
                      ₹{course?.students?.length * course?.pricing}
                    </TableCell>

                    <TableCell className="text-right space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:text-blue-600"
                        onClick={() =>
                          navigate(
                            `/instructor/edit-course/${course?._id}`
                          )
                        }
                      >
                        <Edit className="h-5 w-5" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:text-red-600 hover:bg-red-100"
                        onClick={() => handleDelete(course._id)}
                      >
                        <Trash className="h-5 w-5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center text-gray-500"
                  >
                    No Courses Found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>

          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default InstructorCourses;