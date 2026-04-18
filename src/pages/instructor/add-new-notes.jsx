import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "@/api/axiosInstance";

function AddEditQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  // ================= FETCH QUIZ BY ID =================
  async function fetchQuizDetails() {
    try {
      setLoading(true);

      const res = await axiosInstance.get(`/instructor/quiz/${id}`);

      if (res.data.success && res.data.data) {
        const quiz = res.data.data;

        setFormData({
          title: quiz.title || "",
          category: quiz.category || "",
        });
      } else {
        console.log("Quiz not found");
      }

    } catch (err) {
      console.log("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }

  // ================= LOAD EDIT =================
  useEffect(() => {
    if (id) {
      fetchQuizDetails();
    }
  }, [id]);

  // ================= HANDLE CHANGE =================
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // ================= VALIDATION =================
  const isFormValid =
    formData.title.trim() !== "" &&
    formData.category !== "";

  // ================= SUBMIT =================
  async function handleSubmit() {
    try {
      const res = await axiosInstance[
        id ? "put" : "post"
      ](
        id
          ? `/instructor/quiz/${id}`
          : "/instructor/quiz",
        formData
      );

      if (res.data.success) {
        alert(id ? "Quiz Updated ✅" : "Quiz Created ✅");

        navigate("/instructor/quiz");
      }

    } catch (err) {
      console.log("Submit Error:", err);
    }
  }

  // ================= LOADING =================
  if (loading) {
    return <p className="p-6">Loading quiz...</p>;
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">

      <h2 className="text-2xl font-bold mb-6">
        {id ? "Edit Quiz" : "Add New Quiz"}
      </h2>

      <div className="bg-white p-6 rounded shadow space-y-4">

        {/* TITLE */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Enter quiz title"
          />
        </div>

        {/* CATEGORY */}
        <div>
          <label className="block mb-1 font-medium">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="">Select Category</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="js">JavaScript</option>
            <option value="react">React</option>
            <option value="node">Node</option>
          </select>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={!isFormValid}
          className={`w-full py-2 rounded ${
            isFormValid
              ? "bg-blue-500 text-white"
              : "bg-gray-300"
          }`}
        >
          {id ? "Update Quiz" : "Create Quiz"}
        </button>

      </div>
    </div>
  );
}

export default AddEditQuiz;