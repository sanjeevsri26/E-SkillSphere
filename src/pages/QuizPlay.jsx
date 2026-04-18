import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "@/api/axiosInstance";
import html2canvas from "html2canvas";

function QuizPlay() {
  const { category } = useParams();
  
  const [quizList, setQuizList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [downloading, setDownloading] = useState(false);
  const [userData, setUserData] = useState(null);

  const [certificateId] = useState(`CERT-${Date.now()}`);

  // ================= USER =================
  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      setUserData(parsed?.user || parsed);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const username = userData?.userName || "Guest User";
  const userId = userData?._id || "N/A";

  // ================= FETCH =================
  async function fetchQuiz() {
    try {
      const res = await axiosInstance.get("/instructor/quiz");

      if (res.data.success) {
        const filtered = res.data.data.filter(
          (q) => q.category === category
        );
        setQuizList(filtered);
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchQuiz();
  }, [category]);

  // ================= TIMER =================
  useEffect(() => {
    if (showResult) return;

    if (timeLeft <= 0) {
      setShowResult(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showResult]);

  const current = quizList[currentIndex];

  // ================= ACTIONS =================
  function handleSelect(index) {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: index,
    }));
  }

  function handleNext() {
    if (currentIndex < quizList.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }

  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }

  function handleSubmit() {
    setShowResult(true);
  }

  // ================= SCORE =================
  function calculateScore() {
    let score = 0;

    quizList.forEach((q, index) => {
      const selected = selectedAnswers[index];

      if (selected === undefined) return;

      const selectedText = q.options[selected];

      if (
        selected === q.correctAnswer ||
        selected === q.correctAnswer - 1 ||
        selectedText === q.correctAnswer
      ) {
        score++;
      }
    });

    return score;
  }

  // ================= GRADE =================
  function getGrade(p) {
    if (p >= 80) return "A";
    if (p >= 60) return "B";
    if (p >= 40) return "C";
    if (p >= 33) return "D";
    return "F";
  }

  // ================= DOWNLOAD =================
  function downloadCertificate() {
    setShowCertificate(true);
    setDownloading(true);

    setTimeout(() => {
      const cert = document.getElementById("certificate");
      if (!cert) return;

      html2canvas(cert, {
        scale: 3,
        useCORS: true,
      }).then((canvas) => {
        const link = document.createElement("a");
        link.download = `${username}-certificate.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();

        setDownloading(false);
      });
    }, 600);
  }

  // ================= RESULT =================
  if (showResult) {
    const score = calculateScore();
    const total = quizList.length;

    const percentage = total
      ? Math.round((score / total) * 100)
      : 0;

    const grade = getGrade(percentage);

    // 🔥 FIXED LOGIC
    const isPassed = grade !== "F";

    const resultText = isPassed ? "PASS" : "FAIL";

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-green-100 p-6">

        <div className="bg-white p-6 shadow text-center mb-6 w-[350px] rounded-xl">
          <h2 className="text-3xl font-bold mb-3">🎉 Result</h2>

          <p className="text-lg">Score: {score} / {total}</p>

          <p className="text-2xl font-bold text-green-600">
            {percentage}%
          </p>

          <p className="text-lg font-semibold">Grade: {grade}</p>

          <p className={`mt-2 text-lg font-bold ${isPassed ? "text-green-600" : "text-red-500"}`}>
            {resultText}
          </p>
        </div>

        <div className="flex gap-4">
          {isPassed && (
            <button
              onClick={downloadCertificate}
              className="bg-green-600 text-white px-6 py-2 rounded-lg"
            >
              Download Certificate
            </button>
          )}

          <button
            onClick={() => window.location.reload()}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>

        {/* CERTIFICATE */}
{showCertificate && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

    <div
      id="certificate"
      className="w-[900px] h-[600px] bg-white p-4 relative shadow-2xl overflow-hidden"
    >

      {/* BORDER */}
      <div className="absolute inset-0 border-[10px] border-transparent bg-gradient-to-r from-blue-500 via-teal-400 to-green-500"></div>

      <div className="relative bg-white p-6 text-center h-full">

        {/* WATERMARK */}
        <h1 className="absolute text-[80px] font-bold text-gray-100 opacity-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          CERTIFIED
        </h1>

        <img src="/logo.png" className="h-12 mx-auto mb-2" />

        <h2 className="text-3xl font-serif font-bold">
          Certificate of Achievement
        </h2>

        <p className="mt-1 text-sm">Presented to</p>

        <h2 className="text-3xl font-bold text-green-600 my-3">
          {username}
        </h2>

        <p className="text-sm">User ID: {userId}</p>

        <p className="mt-2 text-sm">For successfully completing</p>

        <h3 className="text-xl font-semibold text-green-600">
          {category} Quiz
        </h3>

        {/* GRADE SECTION */}
        <div className="flex justify-between mt-6 text-left text-sm">

          <div className="border p-3 w-[45%] bg-gray-50 rounded-lg">
            <h3 className="font-bold mb-1">GRADE SCALE (%)</h3>
            <p>80% - 100% : A</p>
            <p>60% - 79% : B</p>
            <p>40% - 59% : C</p>
            <p>33% - 39% : D</p>
          </div>

          <div className="w-[45%]">
            <p><strong>RESULT</strong> : {resultText}</p>
            <p><strong>GRADE</strong> : {grade}</p>
            <p><strong>PERCENTAGE</strong> : {percentage}%</p>
            <p>
              <strong>DATE</strong> :{" "}
              {new Date().toLocaleDateString()}
            </p>
          </div>

        </div>

        {/* FOOTER */}
        <div className="flex justify-between items-end mt-6 px-6">

          {/* QR */}
          <div>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${certificateId}`}
              alt="QR"
            />
            <p className="text-xs">{certificateId}</p>
          </div>

          <div className="text-center">
            <p className="italic text-sm">Sanjeev</p>
            <div className="border-t w-32 mx-auto"></div>
            <p className="text-xs">Authorized Signature</p>
          </div>

          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-xl">
            🏅
          </div>

        </div>

        {/* CLOSE BUTTON */}
        {!downloading && (
          <button
            onClick={() => setShowCertificate(false)}
            className="absolute top-2 right-3 text-red-500 text-lg"
          >
            ✖
          </button>
        )}

      </div>
    </div>
  </div>
)}      </div>
    );
  }

  // ================= QUIZ =================
  if (!current) return <p className="text-center mt-10">Loading...</p>;

  const progress = ((currentIndex + 1) / quizList.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-100 p-6">

      <div className="bg-white w-full max-w-2xl p-6 rounded-xl shadow">

        <div className="flex justify-between mb-4">
          <h2 className="font-bold">{category} Quiz</h2>
          <span className="text-red-500 font-bold">{timeLeft}s</span>
        </div>

        <div className="w-full bg-gray-200 h-2 mb-4 rounded">
          <div className="bg-indigo-500 h-2 rounded" style={{ width: `${progress}%` }} />
        </div>

        <p className="font-medium">
          Q{currentIndex + 1}. {current.question}
        </p>

        {current.options.map((opt, i) => (
          <div
            key={i}
            onClick={() => handleSelect(i)}
            className={`p-3 mt-2 border rounded cursor-pointer transition ${
              selectedAnswers[currentIndex] === i
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {opt}
          </div>
        ))}

        <div className="flex justify-between mt-4">
          <button onClick={handlePrev}>Prev</button>

          {currentIndex === quizList.length - 1 ? (
            <button onClick={handleSubmit}>Submit</button>
          ) : (
            <button onClick={handleNext}>Next</button>
          )}
        </div>

      </div>
    </div>
  );
}

export default QuizPlay;