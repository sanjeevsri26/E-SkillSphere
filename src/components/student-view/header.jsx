import { GraduationCap, TvMinimalPlay, Menu, X, Search, BookOpen, HelpCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { AuthContext } from "@/context/auth-context";
import { useContext, useState } from "react";

function StudentViewCommonHeader() {
  const navigate = useNavigate();
  const { resetCredentials } = useContext(AuthContext);

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  function handleLogout() {
    resetCredentials();
    sessionStorage.clear();
  }

  function handleSearch(e) {
    if (e.key === "Enter") {
      navigate(`/courses?search=${search}`);
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full flex items-center justify-between px-4 sm:px-6 lg:px-10 py-3 border-b bg-white shadow-sm">

      {/* LEFT */}
      <div className="flex items-center gap-3">
        <Link to="/home">
          <img src="/logo.png" alt="Logo" className="h-12 w-auto"/>
        </Link>

        <Button
          variant="ghost"
          onClick={() => navigate('/courses')}
          className="hidden md:flex font-medium"
        >
          Explore Course
        </Button>
      </div>

      {/* 🔥 NEW: NOTES + QUIZ (BEFORE SEARCH BAR) */}
      <div className="hidden md:flex items-center gap-4">

        <Button
          variant="ghost"
          onClick={() => navigate("/notes")}
          className="flex items-center gap-2"
        >
          <BookOpen size={18}/>
          Notes
        </Button>

        

      </div>

      {/* SEARCH BAR */}
      <div className="hidden md:flex flex-1 justify-center px-6">

        <div className="relative w-full max-w-xl">

          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="w-full border rounded-full py-2 pl-10 pr-4 text-sm text-gray-900  border-black placeholder-black focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"/>

        </div>
      </div>

      {/* RIGHT */}
      <div className="hidden md:flex items-center gap-6">


        <Button
          variant="ghost"
          onClick={() => navigate("/quiz")}
          className="flex items-center gap-2"
        >
          <HelpCircle size={18}/>
          Quiz
        </Button>

        <div
          onClick={()=>navigate("/student-courses")}
          className="flex items-center gap-2 cursor-pointer hover:text-green-600"
        >
          <span className="font-semibold">My Courses</span>
          <TvMinimalPlay className="h-6 w-6"/>
        </div>

        <Button onClick={handleLogout}>
          Log Out
        </Button>




      </div>

      {/* MOBILE MENU */}
      <button className="md:hidden" onClick={()=>setOpen(true)}>
        <Menu size={28}/>
      </button>

      {/* MOBILE SIDEBAR */}
      {open && (
        <div className="fixed inset-0 z-50">

          <div
            className="absolute inset-0 bg-black/40"
            onClick={()=>setOpen(false)}
          />

          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-2xl p-6 flex flex-col gap-6">

            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-7 w-7 text-indigo-600"/>
                <span className="font-bold text-lg">Menu</span>
              </div>

              <X
                size={26}
                className="cursor-pointer"
                onClick={()=>setOpen(false)}
              />
            </div>

            <Button
              variant="ghost"
              onClick={()=>navigate('/courses')}
              className="justify-start text-lg"
            >
              Explore Course
            </Button>

            {/* 🔥 MOBILE NOTES + QUIZ */}
            <Button
              variant="ghost"
              onClick={()=>navigate('/notes')}
              className="justify-start text-lg"
            >
              <BookOpen size={18} className="mr-2"/>
              Notes
            </Button>

            <Button
              variant="ghost"
              onClick={()=>navigate('/quiz')}
              className="justify-start text-lg"
            >
              <HelpCircle size={18} className="mr-2"/>
              Quiz
            </Button>

            <div
              onClick={()=>navigate("/student-courses")}
              className="flex items-center gap-3 cursor-pointer text-lg"
            >
              <TvMinimalPlay className="h-6 w-6"/>
              <span>My Courses</span>
            </div>

            <Button onClick={handleLogout}>
              Log Out
            </Button>

          </div>
        </div>
      )}
    </header>
  );
}

export default StudentViewCommonHeader;