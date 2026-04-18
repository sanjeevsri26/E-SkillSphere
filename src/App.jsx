import { Route, Routes } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/auth-context";

import RouteGuard from "./components/route-guard";

// Auth
import AuthPage from "./pages/auth";

// Instructor
import InstructorDashboardPage from "./pages/instructor";
import AddNewCoursePage from "./pages/instructor/add-new-course";

// Notes
import InstructorNotes from "./pages/instructor/add-new-notes";
import AddEditNote from "./pages/instructor/add-new-notes";

// ✅ QUIZ (FIXED)
import InstructorQuiz from "./pages/quiz";
import AddEditQuiz from "./pages/instructor/add-new-question";

import QuizPlay from "./pages/QuizPlay";

// Student
import StudentViewCommonLayout from "./components/student-view/Common-layout";
import StudentHomePage from "./pages/student/home";
import StudentViewCoursesPage from "./pages/student/courses";
import StudentViewCourseDetailsPage from "./pages/student/course-details";
import StudentCoursesPage from "./pages/student/student-courses";
import StudentViewCourseProgressPage from "./pages/student/course-progress";
import PaypalPaymentReturnPage from "./pages/student/payment-return/insex";

// Extra
import Notes from "./pages/Notes";
import Quiz from "./pages/Quiz";
import NotFoundPage from "./pages/not-found";

import "./index.css";

function App() {
  const { auth } = useContext(AuthContext);

  return (
    <Routes>

      {/* ================= AUTH ================= */}
      <Route
        path="/auth"
        element={
          <RouteGuard
            element={<AuthPage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      {/* ================= INSTRUCTOR ================= */}

      <Route
        path="/instructor"
        element={
          <RouteGuard
            element={<InstructorDashboardPage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      {/* COURSE */}
      <Route
        path="/instructor/create-new-course"
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      <Route
        path="/instructor/edit-course/:courseId"
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      {/* ================= NOTES ================= */}

      <Route
        path="/instructor/notes"
        element={
          <RouteGuard
            element={<InstructorNotes />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      <Route
        path="/instructor/notes/create"
        element={
          <RouteGuard
            element={<AddEditNote />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      <Route
        path="/instructor/notes/edit/:id"
        element={
          <RouteGuard
            element={<AddEditNote />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      {/* ================= QUIZ (FIXED) ================= */}

      <Route
        path="/instructor/quiz"
        element={
          <RouteGuard
            element={<InstructorQuiz />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      <Route
        path="/instructor/quiz/add"
        element={
          <RouteGuard
            element={<AddEditQuiz />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      <Route
        path="/instructor/quiz/edit/:id"
        element={
          <RouteGuard
            element={<AddEditQuiz />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      />

      {/* ================= STUDENT ================= */}

      <Route
        path="/"
        element={
          <RouteGuard
            element={<StudentViewCommonLayout />}
            authenticated={auth?.authenticate}
            user={auth?.user}
          />
        }
      >

        <Route path="/quiz/:category" element={<QuizPlay />} />
        <Route index element={<StudentHomePage />} />
        <Route path="home" element={<StudentHomePage />} />
        <Route path="courses" element={<StudentViewCoursesPage />} />
        <Route path="course/details/:id" element={<StudentViewCourseDetailsPage />} />
        <Route path="payment-return" element={<PaypalPaymentReturnPage />} />
        <Route path="student-courses" element={<StudentCoursesPage />} />
        <Route path="course-progress/:id" element={<StudentViewCourseProgressPage />} />

        {/* Extra */}
        <Route path="notes" element={<Notes />} />
        <Route path="quiz" element={<Quiz />} />
      </Route>

      {/* ================= 404 ================= */}
      <Route path="*" element={<NotFoundPage />} />

    </Routes>
  );
}

export default App;