import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "@/api/axiosInstance";

function InstructorQuiz() {
  const navigate = useNavigate();

  const [quizList, setQuizList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  // ✅ FETCH DATA
  async function fetchQuiz() {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/instructor/quiz");

      if (res.data.success) {
        setQuizList(res.data.data || []);
      } else {
        setQuizList([]);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchQuiz();
  }, []);



  async function handleDelete(id) {
  const confirmDelete = window.confirm("Are you sure you want to delete?");

  if (!confirmDelete) return;

  try {
    const res = await axiosInstance.delete(`/instructor/quiz/${id}`);

    if (res.data.success) {
      alert("✅ Quiz Deleted");

      // 🔥 refresh list
      fetchQuiz();
    } else {
      alert("❌ Delete failed");
    }

  } catch (error) {
    console.log("Delete Error:", error);
    alert("⚠️ Server Error");
  }
}

  // ✅ FILTER
  const filteredQuiz = selectedCategory
    ? quizList.filter((q) => q.category === selectedCategory)
    : quizList;

  // ✅ PAGINATION
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentQuiz = filteredQuiz.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredQuiz.length / itemsPerPage);

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Quiz List</h2>

        <button
          onClick={() => navigate("/instructor/quiz/add")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          + Add New Question
        </button>
      </div>

      {/* CATEGORY FILTER */}
      <div className="mb-4 flex gap-4 items-center">
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1);
          }}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Categories</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="js">JavaScript</option>
          <option value="react">React</option>
          <option value="node">Node</option>
        </select>

        <span className="text-gray-600">
          Total: {filteredQuiz.length}
        </span>
      </div>

      {/* TABLE */}
      <div className="bg-white p-4 rounded shadow">
        <table className="w-full border border-gray-300">

          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">S No</th>
              <th className="border p-2 text-left">Title</th>
              <th className="border p-2">Category</th>
              <th className="border p-2 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center p-4">Loading...</td>
              </tr>
            ) : currentQuiz.length > 0 ? (
              currentQuiz.map((quiz, index) => (
                <tr key={quiz._id}>
                  <td className="border p-2 text-center">
                    {indexOfFirst + index + 1}
                  </td>

                  <td className="border p-2">
                    {quiz.title}
                  </td>

                  <td className="border p-2 text-center capitalize">
                    {quiz.category}
                  </td>

                  <td className="border p-2 text-center">
                    <div className="flex justify-center gap-3">
                      
                      <Pencil
                        size={18}
                        className="text-blue-500 cursor-pointer"
                        onClick={() =>
                          navigate(`/instructor/quiz/edit/${quiz._id}`)
                        }
                      />

                      <Trash2
                        size={18}
                        className="text-red-500 cursor-pointer"
                        onClick={() => handleDelete(quiz._id)}
                      />

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No Quiz Found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center mt-6 gap-2 flex-wrap">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 border rounded ${
              currentPage === i + 1
                ? "bg-blue-500 text-white"
                : "bg-white"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

    </div>
  );
}

export default InstructorQuiz;