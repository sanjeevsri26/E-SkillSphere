import { useContext, useEffect, useState, useMemo } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import VideoPlayer from "@/components/video-player";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { CheckCircle, Globe, PlayCircle, Lock } from "lucide-react";

import { StudentContext } from "@/context/student-context";
import { AuthContext } from "@/context/auth-context";

import {
  fetchStudentViewCourseDetailsService,
  checkCoursePurchaseInfoService,
  createPaymentService,
} from "@/services";

// ================= INR FORMAT =================
const formatINR = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount || 0);
};

function StudentViewCourseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { auth } = useContext(AuthContext);

  const {
    studentViewCourseDetails,
    setStudentViewCourseDetails,
    setCurrentCourseDetailsId,
    loadingState,
    setLoadingState,
  } = useContext(StudentContext);

  const [displayCurrentVideoFreePreview, setDisplayCurrentVideoFreePreview] =
    useState(null);

  const [showFreePreviewDialog, setShowFreePreviewDialog] = useState(false);

  const [videoDurations, setVideoDurations] = useState({});

  const [paymentLoading, setPaymentLoading] = useState(false);

  // ================= LOAD COURSE =================
  async function loadCourseDetails() {
    if (!id || !auth?.user?._id) return;

    setLoadingState(true);

    try {
      const purchaseRes = await checkCoursePurchaseInfoService(
        id,
        auth.user._id
      );

      if (purchaseRes?.data === true) {
        navigate(`/course-progress/${id}`, { replace: true });
        return;
      }

      const response = await fetchStudentViewCourseDetailsService(id);

      if (response?.success) {
        setStudentViewCourseDetails(response.data);
      } else {
        setStudentViewCourseDetails(null);
      }
    } catch (err) {
      console.log("Error:", err);
      setStudentViewCourseDetails(null);
    }

    setLoadingState(false);
  }

  useEffect(() => {
    loadCourseDetails();
    setCurrentCourseDetailsId(id);
  }, [id, auth?.user?._id]);

  // ================= VIDEO DURATION =================
  function getVideoDuration(url, vid) {
    if (!url) return;

    const video = document.createElement("video");
    video.src = url;
    video.preload = "metadata";

    video.onloadedmetadata = () => {
      const duration = video.duration;
      if (!duration) return;

      const formatted = `${Math.floor(duration / 60)}:${String(
        Math.floor(duration % 60)
      ).padStart(2, "0")}`;

      setVideoDurations((prev) => ({
        ...prev,
        [vid]: formatted,
      }));
    };
  }

  useEffect(() => {
    if (!studentViewCourseDetails?.curriculum) return;

    studentViewCourseDetails.curriculum.forEach((item) => {
      if (item?.videoUrl && !videoDurations[item._id]) {
        getVideoDuration(item.videoUrl, item._id);
      }
    });
  }, [studentViewCourseDetails]);

  // ================= FREE PREVIEW =================
  useEffect(() => {
    setShowFreePreviewDialog(!!displayCurrentVideoFreePreview);
  }, [displayCurrentVideoFreePreview]);

  const freePreviewVideo = useMemo(() => {
    return studentViewCourseDetails?.curriculum?.find(
      (item) => item.freePreview
    );
  }, [studentViewCourseDetails]);

  function handleSetFreePreview(videoItem) {
    setDisplayCurrentVideoFreePreview(videoItem);
  }

  // ================= PAYMENT =================
  async function handleCreatePayment() {
    if (!auth?.user) {
      navigate("/login");
      return;
    }

    if (paymentLoading) return;

    setPaymentLoading(true);

    try {
      const payload = {
        userId: auth?.user?._id,
        userName: auth?.user?.userName,
        userEmail: auth?.user?.userEmail,

        orderStatus: "pending",
        paymentMethod: "paypal",
        paymentStatus: "initiated",

        orderDate: new Date(),
        paymentId: "",
        payerId: "",

        instructorId: studentViewCourseDetails?.instructorId,
        instructorName: studentViewCourseDetails?.instructorName,

        courseImage: studentViewCourseDetails?.image,
        courseTitle: studentViewCourseDetails?.title,
        courseId: studentViewCourseDetails?._id,
        coursePricing: studentViewCourseDetails?.pricing,
      };

      const response = await createPaymentService(payload);

      if (response?.success) {
        const { approveUrl, orderId } = response.data;

        sessionStorage.setItem("currentOrderId", JSON.stringify(orderId));

        window.location.href = approveUrl;
      }
    } catch (err) {
      console.log("Payment Error:", err);
    } finally {
      setPaymentLoading(false);
    }
  }

  // ================= CLEANUP =================
  useEffect(() => {
    if (!location.pathname.includes("/course/details")) {
      setStudentViewCourseDetails(null);
      setCurrentCourseDetailsId(null);
    }
  }, [location.pathname]);

  // ================= LOADING =================
  if (loadingState) {
    return (
      <div className="p-6">
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  // ================= UI =================
  return (
    <div className="mx-auto p-4">

      {/* HEADER */}
      <div className="bg-gray-800 text-white p-8 rounded-t-lg">
        <h1 className="text-3xl font-bold mb-4">
          {studentViewCourseDetails?.title}
        </h1>

        <p className="text-xl mb-4">
          {studentViewCourseDetails?.subtitle}
        </p>

        <div className="flex flex-wrap gap-4 text-sm">
          <span>Created By {studentViewCourseDetails?.instructorName}</span>

          <span>{studentViewCourseDetails?.date?.split("T")[0]}</span>

          <span className="flex items-center">
            <Globe className="mr-1 h-4 w-4" />
            {studentViewCourseDetails?.primaryLanguage}
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap- mt-8">

        {/* LEFT */}
        <main className="flex-grow">

          {/* OBJECTIVES */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What Youll Learn</CardTitle>
            </CardHeader>

            <CardContent>
              <ul className="grid md:grid-cols-2 gap-2">
                {studentViewCourseDetails?.objectives
                  ?.split(",")
                  ?.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
                      {item}
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>

          {/* CURRICULUM */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Curriculum</CardTitle>
            </CardHeader>

            <CardContent>
              <ul>
                {studentViewCourseDetails?.curriculum?.map((item) => (
                  <li
                    key={item._id}
                    className={`flex justify-between items-center p-3 mb-2 rounded ${
                      item.freePreview
                        ? "cursor-pointer hover:bg-gray-100"
                        : "opacity-70"
                    }`}
                    onClick={() =>
                      item.freePreview && handleSetFreePreview(item)
                    }
                  >
                    <div className="flex items-center gap-2">
                      {item.freePreview ? (
                        <PlayCircle className="text-green-500" />
                      ) : (
                        <Lock className="text-gray-500" />
                      )}

                      <span>{item.title}</span>

                      <span className="text-xs text-gray-500 ml-2">
                        {videoDurations[item._id] || "Loading..."}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </main>

        {/* RIGHT */}
        <aside className="w-full md:w-[400px]">
          <Card>
            <CardContent className="p-4">
              <VideoPlayer url={freePreviewVideo?.videoUrl || ""} />

              <div className="mt-4">
                <p className="text-gray-500 text-sm">Course Price</p>

                <div className="text-3xl font-bold text-green-600">
                  {formatINR(studentViewCourseDetails?.pricing)}
                </div>
              </div>

              <Button
                disabled={paymentLoading}
                onClick={handleCreatePayment}
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white"
              >
                {paymentLoading ? "Processing..." : "Buy Now"}
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* PREVIEW DIALOG */}
      <Dialog
        open={showFreePreviewDialog}
        onOpenChange={setShowFreePreviewDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Course Preview</DialogTitle>
            <DialogDescription>
              Watch free preview lectures before purchasing.
            </DialogDescription>
          </DialogHeader>

          <VideoPlayer
            url={displayCurrentVideoFreePreview?.videoUrl || ""}
          />
        </DialogContent>
      </Dialog>

      {/* FOOTER */}
      <footer className="text-black bg-blue-400 mt-10">

        <div className="max-w-7xl mx-auto px-4 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold mb-4">E-SkillSphere</h2>
            <p className="text-sm">
              Learn modern skills online and build your career.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/courses")}>Courses</li>
              <li onClick={() => navigate("/student-courses")}>My Courses</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Online Courses</li>
              <li>Certification</li>
              <li>Skill Development</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <p className="text-sm">📧 support@eskillsphere.com</p>
            <p className="text-sm">📞 +91 9999999999</p>
          </div>

        </div>

        <div className="text-center py-4 border-t text-sm">
          © {new Date().getFullYear()} E-SkillSphere
        </div>
      </footer>

    </div>
  );
}

export default StudentViewCourseDetailsPage;