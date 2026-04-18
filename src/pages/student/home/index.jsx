import { Button } from '@/components/ui/button';
import { courseCategories } from "@/config";
import { useContext, useEffect, useState } from 'react';
import { StudentContext } from '@/context/student-context';
import { fetchInstructorCourseListService } from '@/services';
import { IndianRupee, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from "react-router-dom"; 




/* ===============================
   HERO SLIDER COMPONENT
================================ */
function HeroSlider() {
  const images = ["/banner1.png", "/banner2.jpeg", "/banner3.jpeg"];
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden">

  {/* SLIDER TRACK */}
  <div
    className="flex transition-transform duration-700 ease-in-out"
    style={{ transform: `translateX(-${current * 100}%)` }}
  >
    {images.map((img, i) => (
      <img
        key={i}
        src={img}
        className="w-full flex-shrink-0 h-[220px] sm:h-[320px] md:h-[450px] lg:h-[600px] object-cover"
      />
    ))}
  </div>

  {/* LEFT BUTTON */}
  <button
    onClick={prevSlide}
    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full hover:bg-white"
  >
    <ChevronLeft />
  </button>

  {/* RIGHT BUTTON */}
  <button
    onClick={nextSlide}
    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full hover:bg-white"
  >
    <ChevronRight />
  </button>

  {/* DOTS */}
  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
    {images.map((_, i) => (
      <div
        key={i}
        onClick={() => setCurrent(i)}
        className={`w-3 h-3 rounded-full cursor-pointer ${
          current === i ? "bg-white" : "bg-gray-400"
        }`}
      />
    ))}
  </div>

</section>
  );
}

/* ===============================
   MAIN PAGE
================================ */
function StudentHomePage() {

  const { studentViewCourseList, setStudentViewCourseList } = useContext(StudentContext);
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  async function fetchAllStudentViewCourse() {
    const response = await fetchInstructorCourseListService();
    if (response?.success) setStudentViewCourseList(response?.data);
  }

  function handleNavigateToCoursesPage(getCurrentId) {
    sessionStorage.removeItem('filters');

    const currentFilter = {
      category: [getCurrentId]
    };

    sessionStorage.setItem('filters', JSON.stringify(currentFilter));
    navigate('/courses');
  }

  useEffect(() => {
    fetchAllStudentViewCourse();
  }, []);

  const coursesToShow = showAll
    ? studentViewCourseList
    : studentViewCourseList.slice(0, 8);



    
  return (
    <div className="min-h-screen bg-gray-50">

      {/* 🔥 HERO SLIDER */}
      <HeroSlider />

      {/* COURSE CATEGORY */}
      <section className="py-12 px-4 lg:px-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Course Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {courseCategories.map((categoryItem) => (
            <Button
              key={categoryItem.id}
              onClick={() => handleNavigateToCoursesPage(categoryItem.id)}
              variant="outline"
              className="py-6 font-semibold hover:bg-green-400 hover:text-white transition"
            >
              {categoryItem.label}
            </Button>
          ))}
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="py-12 px-4 lg:px-16 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Courses
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {coursesToShow && coursesToShow.length > 0 ? (
            coursesToShow.map((courseItem) => (
              <div
                key={courseItem._id}
                className="bg-white rounded-xl overflow-hidden shadow-md 
                hover:scale-[1.02] hover:shadow-xl transition duration-300 cursor-pointer"
              >
                <img
                  src={courseItem?.image}
                  className="w-full h-44 object-cover"
                />

                <div className="p-5">
                  <h3 className="font-bold text-lg mb-2">
                    {courseItem?.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-3">
                    Instructor: {courseItem?.instructorName}
                  </p>

                  <div className="flex items-center justify-between">
                    <p className="flex items-center font-bold text-[18px] text-green-600 gap-1">
                      <IndianRupee size={16} />
                      {courseItem?.pricing}
                    </p>

                    <Button
                      size="sm"
                      onClick={() => navigate(`/course/details/${courseItem._id}`)}
                    >
                      View
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h1>No Courses Found</h1>
          )}
        </div>

        {!showAll && studentViewCourseList.length > 8 && (
          <div className="flex justify-center mt-10">
            <Button
              className="px-8 py-5 text-lg"
              onClick={() => setShowAll(true)}
            >
              View All Courses
            </Button>
          </div>
        )}
      </section>

    
     {/* FOOTER */}
<footer className="text-black bg-blue-400">

  <div className="max-w-7xl mx-auto px-4 lg:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

    {/* LOGO + ABOUT */}
    <div>
      <h2 className="text-2xl font-bold mb-4 tracking-wide">
        E-SkillSphere
      </h2>
      <p className="text-sm opacity-90 leading-relaxed">
        Learn modern skills online and build your career with top instructors.
      </p>
    </div>

    {/* QUICK LINKS */}
   <div>
  <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>

  <ul className="flex flex-col gap-2 text-sm">

    <li
      onClick={() => navigate("/")}
      className="hover:translate-x-1 transition cursor-pointer"
    >
      Home
    </li>

    <li
      onClick={() => navigate("/courses")}
      className="hover:translate-x-1 transition cursor-pointer"
    >
      Explore Courses
    </li>

    <li
      onClick={() => navigate("/student-courses")}
      className="hover:translate-x-1 transition cursor-pointer"
    >
      My Courses
    </li>

  </ul>
</div>

    {/* SERVICES */}
    <div>
      <h3 className="font-semibold mb-4 text-lg">Services</h3>
      <ul className="flex flex-col gap-2 text-sm">
        <li className="hover:translate-x-1 transition cursor-pointer">Online Courses</li>
        <li className="hover:translate-x-1 transition cursor-pointer">Certification</li>
        <li className="hover:translate-x-1 transition cursor-pointer">Skill Development</li>
      </ul>
    </div>

    {/* CONTACT */}
    <div>
      <h3 className="font-semibold mb-4 text-lg">Contact</h3>
      <p className="text-sm mb-2">📧 support@eskillsphere.com</p>
      <p className="text-sm mb-4">📞 +91 9999999999</p>

      {/* SOCIAL ICONS */}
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

  {/* BOTTOM */}
  <div className="text-center py-4 border-t border-white/30 text-sm opacity-90">
    © {new Date().getFullYear()} E-SkillSphere. All rights reserved.
  </div>

</footer>
    </div>
  );
}

export default StudentHomePage;