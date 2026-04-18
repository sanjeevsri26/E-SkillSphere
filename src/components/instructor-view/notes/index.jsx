import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash2, FileText } from "lucide-react";
import axios from "axios";

function InstructorNotes() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_URL = "http://localhost:5000";

  // FETCH DATA
  async function fetchNotes() {
    try {
      const res = await axios.get(`${BASE_URL}/api/notes`);
      setNotes(res.data?.data || []);
    } catch (error) {
      console.error(error);
      setNotes([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  // DELETE
  async function deleteNote(id) {
    try {
      await axios.delete(`${BASE_URL}/api/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Notes</h2>

        <button
          onClick={() => navigate("/instructor/notes/create")}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          + Create Notes
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded overflow-hidden">
        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">Title</th>
              <th className="text-left p-3">Category</th>
              <th className="text-left p-3">Description</th>
              <th className="text-center p-3">File Type</th>
              <th className="text-center p-3">File</th>
              <th className="text-center p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center p-4">
                  Loading...
                </td>
              </tr>
            ) : notes.length > 0 ? (
              notes.map((note) => (
                <tr key={note._id} className="border-t hover:bg-gray-50">

                  <td className="p-3 font-medium">{note.title}</td>
                  <td className="p-3">{note.category}</td>
                  <td className="p-3">{note.description}</td>

                  {/* FILE TYPE */}
                  <td className="p-3 text-center">
                      {note.fileType?.includes("pdf")
                      ? "PDF"
                      : note.fileType?.includes("image")
                      ? "Image"
                      : note.fileType?.includes("word") || note.fileType?.includes("msword")
                      ? "DOC"
                      : note.fileType?.includes("presentation") || note.fileType?.includes("powerpoint")
                      ? "PPT"
                      : "File"}
                  </td>

                  {/* FILE VIEW */}
                  <td className="p-3 text-center">
                    <a
                      href={`${BASE_URL}/${note.fileUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline flex justify-center items-center gap-1"
                    >
                      <FileText size={16} />
                      View
                    </a>
                  </td>

                  {/* ACTIONS */}
                  <td className="p-3">
                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() =>
                          navigate(`/instructor/notes/edit/${note._id}`)
                        }
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => deleteNote(note._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-4">
                  No Notes Found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default InstructorNotes;