import { useEffect, useState } from "react";
import { notesCategories } from "@/config";
import { FileText, Download, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [filters, setFilters] = useState({});
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  /* ===================== FETCH NOTES ===================== */
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5000/api/notes");
        const data = await res.json();

        let notesData = [];
        if (Array.isArray(data)) notesData = data;
        else if (Array.isArray(data.data)) notesData = data.data;

        setNotes(notesData);
        setFilteredNotes(notesData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  /* ===================== FILTER ===================== */
  const handleFilterChange = (categoryId) => {
    let updated = { ...filters };

    if (!updated.category) updated.category = [categoryId];
    else {
      const i = updated.category.indexOf(categoryId);
      i === -1
        ? updated.category.push(categoryId)
        : updated.category.splice(i, 1);
    }

    setFilters(updated);
  };

  useEffect(() => {
    let temp = [...notes];

    if (filters.category?.length) {
      temp = temp.filter((n) =>
        filters.category.includes(n.category)
      );
    }

    if (search.trim() !== "") {
      temp = temp.filter((n) =>
        n.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredNotes(temp);
  }, [filters, notes, search]);

  /* ===================== OPEN FILE ===================== */
  const handleOpenFile = (fileUrl) => {
    const url = `http://localhost:5000/${fileUrl.replace(/\\/g, "/")}`;
    window.open(url, "_blank");
  };

  /* ===================== UI ===================== */
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* MAIN CONTENT */}
      <div className="flex-1 px-4 py-6">

        <h1 className="text-3xl font-bold mb-6">📘 Notes Library</h1>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* SIDEBAR */}
          <aside className="w-full lg:w-64 bg-white shadow-lg rounded-2xl p-5">
            <h2 className="font-bold text-lg mb-4">Filters</h2>

            <p className="text-sm text-gray-500 mb-2">CATEGORY</p>

            <div className="space-y-2">
              {notesCategories.map((cat) => (
                <label
                  key={cat.id}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 rounded-lg"
                >
                  <input
                    type="checkbox"
                    checked={filters.category?.includes(cat.id) || false}
                    onChange={() => handleFilterChange(cat.id)}
                  />
                  {cat.label}
                </label>
              ))}
            </div>
          </aside>

          {/* MAIN */}
          <main className="flex-1">

            {/* SEARCH */}
            <div className="mb-6 relative w-full lg:w-[300px]">
              <Search className="absolute left-3 top-3 text-gray-800" size={18} />
              <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-xl border-black focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* COUNT */}
            <div className="mb-4 text-gray-600 font-medium">
              {filteredNotes.length} Notes Found
            </div>

            {/* LOADING */}
            {loading && <p>Loading...</p>}

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {!loading && filteredNotes.length > 0 ? (
                filteredNotes.map((note) => (
                  <div
                    key={note._id}
                    className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition"
                  >
                    <div className="flex justify-between mb-2">
                      <FileText className="text-blue-500" />
                      <span className="text-xs bg-blue-100 px-2 py-1 rounded">
                        {note.category}
                      </span>
                    </div>

                    <h2 className="font-semibold text-lg">{note.title}</h2>

                    <p className="text-sm text-gray-500 mb-3">
                      {note.description}
                    </p>

                    <button
                      onClick={() => handleOpenFile(note.fileUrl)}
                      className="flex items-center justify-center gap-2 w-full bg-blue-500 text-white py-2 rounded-lg"
                    >
                      <Download size={16} />
                      View File
                    </button>
                  </div>
                ))
              ) : (
                !loading && <p>No Notes Found</p>
              )}
            </div>

          </main>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="text-black bg-blue-400">
        <div className="max-w-7xl mx-auto px-4 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold mb-4">E-SkillSphere</h2>
            <p className="text-sm opacity-90">
              Learn modern skills online and build your career.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li onClick={() => navigate("/")} className="cursor-pointer">Home</li>
              <li onClick={() => navigate("/courses")} className="cursor-pointer">Courses</li>
              <li onClick={() => navigate("/student-courses")} className="cursor-pointer">My Courses</li>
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
            <p className="text-sm">📧 support@eskillsphere.com</p>
            <p className="text-sm">📞 +91 9999999999</p>
          </div>

        </div>

        <div className="text-center py-4 border-t border-white/30 text-sm">
          © {new Date().getFullYear()} E-SkillSphere
        </div>
      </footer>

    </div>
  );
}

export default Notes;