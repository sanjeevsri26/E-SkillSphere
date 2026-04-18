import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormControls from "@/components/common-form/form-controls";
import { quizFormControls } from "@/config";

function AddEditQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:5000/api";

  const [formData, setFormData] = useState({
    title: "",
    question: "",
    category: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correctAnswer: "", // 1,2,3,4 (UI)
  });

  const [loading, setLoading] = useState(false);

  // ================= FETCH (EDIT MODE FIXED) =================
  async function fetchQuizDetails() {
    try {
      setLoading(true);

      const res = await fetch(`${BASE_URL}/instructor/quiz/${id}`);
      const data = await res.json();

      if (data.success && data.data) {
        const quiz = data.data;

        setFormData({
          title: quiz.title || "",
          question: quiz.question || "",
          category: quiz.category || "",
          option1: quiz.options?.[0] || "",
          option2: quiz.options?.[1] || "",
          option3: quiz.options?.[2] || "",
          option4: quiz.options?.[3] || "",
          correctAnswer:
            quiz.correctAnswer !== undefined
              ? quiz.correctAnswer + 1 // 🔥 convert 0 → 1 for UI
              : "",
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) fetchQuizDetails();
  }, [id]);

  // ================= VALIDATION =================
  const isFormValid =
    formData.title &&
    formData.question &&
    formData.category &&
    formData.option1 &&
    formData.option2 &&
    formData.option3 &&
    formData.option4 &&
    formData.correctAnswer;

  // ================= SUBMIT (FINAL FIX) =================
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const url = id
        ? `${BASE_URL}/instructor/quiz/${id}`
        : `${BASE_URL}/instructor/quiz/add`;

      const method = id ? "PUT" : "POST";

      // 🔥 FIXED PAYLOAD
      const payload = {
        title: formData.title,
        question: formData.question,
        category: formData.category,
        options: [
          formData.option1,
          formData.option2,
          formData.option3,
          formData.option4,
        ],
        correctAnswer: Number(formData.correctAnswer) - 1, // 🔥 1→0 convert
      };

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        alert(id ? "✅ Quiz Updated" : "✅ Quiz Added");
        navigate("/instructor");
      } else {
        alert("❌ Failed");
      }
    } catch (error) {
      console.log(error);
      alert("⚠️ Server Error");
    }
  }

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-indigo-200 p-6">
      <div className="w-full max-w-6xl mx-auto bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">

        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-center text-indigo-600 mb-6">
          {id ? "✏️ Edit Quiz" : "🎯 Create Quiz"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="bg-gray-50 p-4 rounded-xl shadow-inner">
            <FormControls
              formControls={quizFormControls}
              formData={formData}
              setFormData={setFormData}
            />
          </div>

          {/* Correct Answer Guide */}
          <p className="text-sm text-gray-500">
            👉 Enter Correct Answer (1–4)
          </p>

          {/* Button */}
          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full py-3 rounded-xl font-semibold text-lg ${
              isFormValid
                ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                : "bg-gray-300"
            }`}
          >
            {id ? "Update Quiz" : "Save Quiz"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddEditQuiz;