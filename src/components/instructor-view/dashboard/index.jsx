import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TableHeader,
  Table,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { IndianRupee, User } from "lucide-react";

function InstructorDashboard({ listOfCourses }) {

  // 🔥 Calculate Data
  function calculateTotalStudentsAndProfit() {
    const { totalStudents, totalProfit, studentList } = listOfCourses.reduce(
      (acc, course) => {
        const studentCount = course.students.length;
        acc.totalStudents += studentCount;
        acc.totalProfit += course.pricing * studentCount;

        course.students.forEach((student) => {
          acc.studentList.push({
            courseTitle: course.title,
            studentName: student.studentName,
            studentEmail: student.studentEmail,
          });
        });

        return acc;
      },
      {
        totalStudents: 0,
        totalProfit: 0,
        studentList: [],
      }
    );

    return { totalStudents, totalProfit, studentList };
  }

  // ✅ optimize
  const { totalStudents, totalProfit, studentList } =
    calculateTotalStudentsAndProfit();

  // 🔥 Pagination Logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = studentList.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalPages = Math.ceil(studentList.length / itemsPerPage);

  // 🔥 Cards Config
  const config = [
    {
      icon: User,
      label: "Total Students",
      value: totalStudents,
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: IndianRupee,
      label: "Total Revenue",
      value: `₹${totalProfit}`,
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* 🔥 Title */}
      <h1 className="text-2xl font-bold mb-6">
        Instructor Dashboard
      </h1>

      {/* 🔥 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {config.map((item, index) => (
          <Card
            key={index}
            className={`bg-gradient-to-r ${item.color} text-white shadow-lg hover:scale-105 transition-transform duration-300`}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">
                {item.label}
              </CardTitle>
              <item.icon className="h-5 w-5 opacity-80" />
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">
                {item.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 🔥 Table */}
      <Card className="shadow-lg border-none">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            Student List
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto rounded-lg border">

            <Table className="w-full">
              <TableHeader>
                <TableRow className="bg-gray-100">
                  <TableHead>Course</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {currentData.map((studentItem, index) => (
                  <TableRow
                    key={index}
                    className="hover:bg-gray-50 transition"
                  >
                    <TableCell className="font-medium text-blue-600">
                      {studentItem.courseTitle}
                    </TableCell>

                    <TableCell>
                      {studentItem.studentName}
                    </TableCell>

                    <TableCell className="text-gray-500">
                      {studentItem.studentEmail}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

          </div>

          {/* 🔥 Pagination Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-3">

            {/* Prev */}
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Prev
            </button>

            {/* Page Numbers */}
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded ${
                    currentPage === i + 1
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {/* Next */}
            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>

          </div>

        </CardContent>
      </Card>

    </div>
  );
}

export default InstructorDashboard;