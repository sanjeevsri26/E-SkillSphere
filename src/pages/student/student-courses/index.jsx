import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import { fetchStudentBoughtCoursesService } from "@/services";
import { Watch } from "lucide-react";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StudentCoursesPage() {
  const { auth } = useContext(AuthContext);
  const { studentBoughtCoursesList, setStudentBoughtCoursesList } =
    useContext(StudentContext);

  const navigate = useNavigate();

  async function fetchStudentBoughtCourses() {
    try {
      if (!auth?.user?._id) return;

      const response = await fetchStudentBoughtCoursesService(
        auth.user._id
      );

      if (response?.success) {
        setStudentBoughtCoursesList(response?.data || []);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
      setStudentBoughtCoursesList([]);
    }
  }

  useEffect(() => {
    if (auth?.user?._id) {
      fetchStudentBoughtCourses();
    }
  }, [auth]);

  return (
    <div className="min-h-screen flex flex-col">

      {/* ================= MAIN CONTENT ================= */}
      <div className="p-6 flex-grow">

        <h1 className="text-4xl font-bold mb-10 text-center">
          🎓 My Courses
        </h1>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

          {studentBoughtCoursesList && studentBoughtCoursesList.length > 0 ? (

            studentBoughtCoursesList.map((course) => (
              <Card
                key={course._id}
                className="flex flex-col rounded-2xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-4 flex-grow">

                  <img
                    src={course?.courseImage}
                    alt={course?.title}
                    className="h-48 w-full rounded-lg mb-4 object-cover"
                  />

                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                    {course?.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {course?.instructorName}
                  </p>
                </CardContent>

                <CardFooter>
                  <Button
                    onClick={() =>
                      navigate(`/course-progress/${course?.courseId}`)
                    }
                    className="w-full"
                  >
                    <Watch className="mr-2 h-4 w-4" />
                    Start Watching
                  </Button>
                </CardFooter>
              </Card>
            ))

          ) : (

            <div className="w-full flex justify-center items-center">
              <h1 className="text-2xl font-semibold text-gray-500 text-center">
                😕 No Courses Found
              </h1>
            </div>

          )}
        </div>

      </div>

      {/* ================= FOOTER ================= */}
      <footer className="text-black bg-blue-400 mt-auto">

        <div className="max-w-7xl mx-auto px-4 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* LOGO */}
          <div>
            <h2 className="text-2xl font-bold mb-4 tracking-wide">
              E-SkillSphere
            </h2>
            <p className="text-sm opacity-90 leading-relaxed">
              Learn modern skills online and build your career with top instructors.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>

            <ul className="flex flex-col gap-2 text-sm">

              <li
                onClick={() => navigate("/")}
                className="hover:translate-x-1 transition cursor-pointer"
              >
                Home
              </li>

              <li
                onClick={() => navigate("/courses")}
                className="hover:translate-x-1 transition cursor-pointer"
              >
                Explore Courses
              </li>

              <li
                onClick={() => navigate("/student-courses")}
                className="hover:translate-x-1 transition cursor-pointer"
              >
                My Courses
              </li>

            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Services</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li className="hover:translate-x-1 transition cursor-pointer">Online Courses</li>
              <li className="hover:translate-x-1 transition cursor-pointer">Certification</li>
              <li className="hover:translate-x-1 transition cursor-pointer">Skill Development</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Contact</h3>
            <p className="text-sm mb-2">📧 support@eskillsphere.com</p>
            <p className="text-sm mb-4">📞 +91 9999999999</p>

            <div className="flex gap-3 mt-3">
              <span className="bg-white/20 p-2 rounded-full hover:bg-white hover:text-black cursor-pointer transition">
                🌐
              </span>
              <span className="bg-white/20 p-2 rounded-full hover:bg-white hover:text-black cursor-pointer transition">
                📘
              </span>
              <span className="bg-white/20 p-2 rounded-full hover:bg-white hover:text-black cursor-pointer transition">
                🐦
              </span>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="text-center py-4 border-t border-white/30 text-sm opacity-90">
          © {new Date().getFullYear()} E-SkillSphere. All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default StudentCoursesPage;