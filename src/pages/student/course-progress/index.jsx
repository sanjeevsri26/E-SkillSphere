import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogHeader,
} from "@/components/ui/dialog";

import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";

import {
  getCurrentCourseProgressService,
  markLectureViewAsService,
  resetCourseProgressService,
} from "@/services";

import Confetti from "react-confetti";
import { Check, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import VideoPlayer from "@/components/video-player";

function StudentViewCourseProgressPage() {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const { studentCurrentCourseProgress, setStudentCurrentCourseProgress } =
    useContext(StudentContext);

  const [lockCourse, setLockCourse] = useState(false);
  const [currentLecture, setCurrentLecture] = useState(null);
  const [showCourseCompleteDialog, setShowCourseCompleteDialog] =
    useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);

  const [showAutoNext, setShowAutoNext] = useState(false);
  const [countdown, setCountdown] = useState(10);

  const { id } = useParams();

  async function fetchCurrentCourseProgress() {
    try {
      const response = await getCurrentCourseProgressService(
        auth?.user?._id,
        id
      );

      if (!response) return;

      if (!response?.data?.isPurchased) {
        setLockCourse(true);
        return;
      }

      const courseDetails = response?.data?.courseDetails;
      const progress = response?.data?.progress || [];

      setStudentCurrentCourseProgress({
        courseDetails,
        progress,
      });

      const curriculum = courseDetails?.curriculum || [];

      const lastIndex =
        progress?.reduceRight((acc, obj, index) => {
          if (acc === -1 && obj.viewed) return index;
          return acc;
        }, -1) ?? -1;

      setCurrentLecture(curriculum[lastIndex + 1] || curriculum[0]);

      if (response?.data?.completed) {
        setShowCourseCompleteDialog(true);
        setShowConfetti(true);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function updateCourseProgress() {
    if (!currentLecture) return;

    const response = await markLectureViewAsService(
      auth?.user?._id,
      studentCurrentCourseProgress?.courseDetails?._id,
      currentLecture._id
    );

    if (response?.success) {
      fetchCurrentCourseProgress();
    }
  }

  async function handleRewatchCourse() {
    const response = await resetCourseProgressService(
      auth?.user?._id,
      studentCurrentCourseProgress?.courseDetails?._id
    );

    if (response?.success) {
      setCurrentLecture(null);
      setShowCourseCompleteDialog(false);
      setShowConfetti(false);
      fetchCurrentCourseProgress();
    }
  }

  useEffect(() => {
    fetchCurrentCourseProgress();
  }, [id]);

  useEffect(() => {
    if (showConfetti) {
      const t = setTimeout(() => setShowConfetti(false), 15000);
      return () => clearTimeout(t);
    }
  }, [showConfetti]);

  const curriculum =
    studentCurrentCourseProgress?.courseDetails?.curriculum || [];

  const currentIndex = curriculum.findIndex(
    (lec) => lec._id === currentLecture?._id
  );

  const handleNextLecture = () => {
    if (currentIndex < curriculum.length - 1) {
      setCurrentLecture(curriculum[currentIndex + 1]);
    }
  };

  const handleVideoEnd = () => {
    updateCourseProgress();

    if (currentIndex < curriculum.length - 1) {
      setShowAutoNext(true);
      setCountdown(10);
    }
  };

  useEffect(() => {
    if (!showAutoNext) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          handleNextLecture();
          setShowAutoNext(false);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showAutoNext]);

  const videoUrl =
    currentLecture?.videoUrl?.replace("http://", "https://") || "";
  
  return (
    <div className="flex flex-col  bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] text-white">

      {showConfetti && <Confetti />}

      {/* HEADER */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700 bg-white/5 h-[64px]">
        <div className="flex items-center gap-3">
          <Button onClick={() => navigate("/student-courses")}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <h1 className="font-semibold truncate">
            {studentCurrentCourseProgress?.courseDetails?.title}
          </h1>
        </div>

        <Button onClick={() => setIsSideBarOpen(!isSideBarOpen)}>
          {isSideBarOpen ? <ChevronRight /> : <ChevronLeft />}
        </Button>
      </div>

      {/* MAIN WRAPPER */}
      <div className="flex flex-1 overflow-hidden h-[calc(100vh-64px)]">

        {/* VIDEO AREA */}
        <div className="flex-1 transition-all duration-300 overflow-hidden">
          <div className="h-full p-4">

            <div className="h-full bg-[#0f172a] rounded-xl overflow-hidden flex flex-col">

              {/* VIDEO */}
              <div className="flex-1 bg-black relative">
                <div className="w-full h-full">
                  <VideoPlayer url={videoUrl} onEnded={handleVideoEnd} />
                </div>

                {/* AUTO NEXT OVERLAY */}
                {showAutoNext && (
                  <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center">
                    <h2 className="text-2xl font-bold mb-2">
                      Next Lecture Starting...
                    </h2>

                    <p className="text-lg mb-4">{countdown}s</p>

                    <div className="w-64 h-2 bg-gray-700 rounded-full overflow-hidden mb-4">
                      <div
                        className="h-full bg-blue-500"
                        style={{
                          width: `${(countdown / 10) * 100}%`,
                        }}
                      />
                    </div>

                    <div className="flex gap-3">
                      <Button onClick={handleNextLecture}>
                        Play Now
                      </Button>

                      <Button
                        variant="destructive"
                        onClick={() => setShowAutoNext(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* TITLE */}
              <div className="p-4">
                <h2 className="text-lg">
                  {currentLecture?.title}
                </h2>
              </div>

            </div>

          </div>
        </div>

        {/* SIDEBAR */}
        <div
          className={`h-full bg-[#020617] border-l border-gray-800 transition-all duration-300 overflow-hidden ${
            isSideBarOpen ? "w-[400px]" : "w-0"
          }`}
        >
          <div className={`${isSideBarOpen ? "w-[400px]" : "w-0"} p-5`}>

            <h2 className="text-lg font-semibold mb-4">
              Course Content
            </h2>

            <div className="space-y-3">
              {curriculum.map((lecture, index) => {
                const viewed =
                  studentCurrentCourseProgress?.progress?.find(
                    (p) => (p.lectureId || p._id) === lecture._id
                  )?.viewed;

                return (
                  <div
                    key={lecture._id}
                    onClick={() => setCurrentLecture(lecture)}
                    className={`p-3 rounded-lg cursor-pointer ${
                      currentLecture?._id === lecture._id
                        ? "bg-blue-600"
                        : "bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {viewed ? (
                        <Check className="text-green-500 h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}

                      <p>
                        {index + 1}. {lecture.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>

      {/* LOCK DIALOG */}
      <Dialog open={lockCourse}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Purchase Required</DialogTitle>
            <DialogDescription>
              Please purchase this course
            </DialogDescription>
          </DialogHeader>

          <Button onClick={() => navigate("/student-courses")}>
            Go Back
          </Button>
        </DialogContent>
      </Dialog>

      {/* COMPLETE DIALOG */}
      <Dialog
        open={showCourseCompleteDialog}
        onOpenChange={setShowCourseCompleteDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>🎉 Completed</DialogTitle>
            <DialogDescription>
              You completed the course
            </DialogDescription>
          </DialogHeader>

          <div className="flex gap-3">
            <Button onClick={() => navigate("/student-courses")}>
              My Courses
            </Button>

            <Button onClick={handleRewatchCourse}>
              Rewatch
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* FOOTER */}
      <footer className="text-black bg-blue-400">

        <div className="max-w-7xl mx-auto px-4 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold mb-4 tracking-wide">
              E-SkillSphere
            </h2>
            <p className="text-sm opacity-90 leading-relaxed">
              Learn modern skills online and build your career with top instructors.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-sm">

              <li onClick={() => navigate("/")} className="hover:translate-x-1 transition cursor-pointer">
                Home
              </li>

              <li onClick={() => navigate("/courses")} className="hover:translate-x-1 transition cursor-pointer">
                Explore Courses
              </li>

              <li onClick={() => navigate("/student-courses")} className="hover:translate-x-1 transition cursor-pointer">
                My Courses
              </li>

            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Services</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Online Courses</li>
              <li>Certification</li>
              <li>Skill Development</li>
            </ul>
          </div>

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

        <div className="text-center py-4 border-t border-white/30 text-sm opacity-90">
          © {new Date().getFullYear()} E-SkillSphere. All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default StudentViewCourseProgressPage;