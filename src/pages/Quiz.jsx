import { useEffect, useState } from "react";
import axiosInstance from "@/api/axiosInstance";
import { useNavigate } from "react-router-dom";

function Quiz() {
  const [quizList, setQuizList] = useState([]);
  const navigate = useNavigate();

  async function fetchQuiz() {
    try {
      const res = await axiosInstance.get("/instructor/quiz");
      if (res.data.success) {
        setQuizList(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchQuiz();
  }, []);

  const groupedQuiz = quizList.reduce((acc, quiz) => {
    if (!acc[quiz.category]) acc[quiz.category] = [];
    acc[quiz.category].push(quiz);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 px-6 py-12">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-2">
          🚀 Explore Quiz Categories
        </h2>
        <p className="text-gray-500 text-lg">
          Practice, Learn & Level Up Your Skills
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">

        {Object.keys(groupedQuiz).map((category, index) => (
          <div
            key={category}
            className="relative rounded-2xl p-[1px] bg-gradient-to-r from-indigo-500 to-purple-500 group hover:scale-105 transition duration-300"
          >
            {/* CARD */}
            <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 h-full shadow-md group-hover:shadow-2xl transition">

              {/* ICON */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-2xl font-bold shadow-lg">
                  {category.charAt(0).toUpperCase()}
                </div>
              </div>

              {/* CATEGORY */}
              <h3 className="text-lg font-bold text-gray-800 text-center capitalize">
                {category}
              </h3>

              {/* QUESTIONS */}
              <p className="text-sm text-gray-500 text-center mt-1">
                {groupedQuiz[category].length} Questions
              </p>

              {/* BUTTON */}
              <button
                onClick={() => navigate(`/quiz/${category}`)}
                className="mt-5 w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Start Quiz →
              </button>

              {/* INDEX BADGE */}
              <div className="absolute top-3 right-3 text-xs bg-white shadow px-2 py-1 rounded-full">
                #{index + 1}
              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Quiz;