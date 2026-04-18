import { useState, useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { ArrowUpDownIcon, IndianRupee } from "lucide-react";

import { StudentContext } from "@/context/student-context";
import { AuthContext } from "@/context/auth-context";
import { filterOptions, sortOptions } from "@/config";
import {
  fetchStudentViewCourseListService,
  checkCoursePurchaseInfoService,
} from "@/services";

/* ===============================
   HELPER: CREATE QUERY PARAMS
================================ */
function createSearchParamsHelper(filterParams) {
  const queryParams = [];
  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      queryParams.push(`${key}=${encodeURIComponent(value.join(","))}`);
    }
  }
  return queryParams.join("&");
}

/* ===============================
   MAIN COMPONENT
================================ */
function StudentViewCoursesPage() {
  const [sort, setSort] = useState("price-lowtohigh");
  const [filters, setFilters] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);

  const {
    studentViewCourseList,
    setStudentViewCourseList,
    loadingState,
    setLoadingState,
  } = useContext(StudentContext);

  /* ===============================
     HANDLE FILTER CHANGE
  ================================ */
  const handleFilterOnChange = (sectionId, option) => {
    const newFilters = { ...filters };

    if (!newFilters[sectionId]) {
      newFilters[sectionId] = [option.id];
    } else {
      const index = newFilters[sectionId].indexOf(option.id);

      if (index === -1) {
        newFilters[sectionId].push(option.id);
      } else {
        newFilters[sectionId].splice(index, 1);
      }
    }

    setFilters(newFilters);
    sessionStorage.setItem("filters", JSON.stringify(newFilters));
  };

  /* ===============================
     FETCH COURSES
  ================================ */
  const fetchAllStudentViewCourse = async (filters, sort, searchQuery) => {
    setLoadingState(true);

    const query = createSearchParamsHelper(filters);

    try {
      const response = await fetchStudentViewCourseListService(
        `${query}&sortBy=${sort}&search=${searchQuery}`
      );

      if (response?.success) {
        setStudentViewCourseList(response.data);
      } else {
        setStudentViewCourseList([]);
      }
    } catch (err) {
      console.error("Error fetching courses:", err);
      setStudentViewCourseList([]);
    }

    setLoadingState(false);
  };

  /* ===============================
     HANDLE COURSE CLICK (FIXED)
  ================================ */
const handleCourseNavigate = async (courseId) => {
  if (!auth?.user?._id) {
    navigate("/login");
    return;
  }

  try {
    const response = await checkCoursePurchaseInfoService(
      courseId,
      auth.user._id
    );

    console.log("API RESPONSE =>", response);

    // 🔥 UNIVERSAL DETECTION
    let purchased = false;

    if (typeof response === "boolean") {
      purchased = response;
    } else if (response?.purchased !== undefined) {
      purchased = response.purchased;
    } else if (response?.data?.purchased !== undefined) {
      purchased = response.data.purchased;
    } else if (response?.data !== undefined && typeof response.data === "boolean") {
      purchased = response.data;
    }

    console.log("FINAL PURCHASED =>", purchased);

    if (purchased) {
      navigate(`/course-progress/${courseId}`);
    } else {
      navigate(`/course/details/${courseId}`);
    }

  } catch (err) {
    console.error("ERROR:", err);
    navigate(`/course/details/${courseId}`);
  }
};




  /* ===============================
     INITIALIZE FILTERS & SORT
  ================================ */
  useEffect(() => {
    setSort("price-lowtohigh");

    const savedFilters = sessionStorage.getItem("filters");
    if (savedFilters) {
      setFilters(JSON.parse(savedFilters));
    }
  }, []);

  /* ===============================
     UPDATE URL
  ================================ */
  useEffect(() => {
    const query = createSearchParamsHelper(filters);
    const params = new URLSearchParams(query);

    if (searchQuery) {
      params.set("search", searchQuery);
    }

    setSearchParams(params);
  }, [filters, searchQuery]);

  /* ===============================
     FETCH COURSES
  ================================ */
  useEffect(() => {
    fetchAllStudentViewCourse(filters, sort, searchQuery);
  }, [filters, sort, searchQuery]);

  /* ===============================
     CLEANUP
  ================================ */
  useEffect(() => {
    return () => sessionStorage.removeItem("filters");
  }, []);

  /* ===============================
     FILTER BY SEARCH
  ================================ */
  const filteredCourses = studentViewCourseList.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /* ===============================
     UI
  ================================ */
  return (
    <div className="min-h-screen flex flex-col">
      <h1 className="text-3xl font-bold ml-4 mb-6">Explore Courses</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* FILTER SIDEBAR */}
        <aside className="w-full lg:w-64 bg-white shadow rounded-xl p-4 ml-4 lg:ml-6">
          <h2 className="font-bold text-lg mb-4">Filters</h2>

          {Object.keys(filterOptions).map((keyItem, index) => (
            <div
              key={keyItem}
              className={`mb-6 pb-4 ${
                index !== Object.keys(filterOptions).length - 1
                  ? "border-b border-gray-300"
                  : ""
              }`}
            >
              <h3 className="font-semibold mb-2 text-gray-700">
                {keyItem.toUpperCase()}
              </h3>

              <div className="grid gap-2">
                {filterOptions[keyItem].map((option) => (
                  <Label
                    key={option.id}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <Checkbox
                      checked={filters[keyItem]?.includes(option.id) || false}
                      onCheckedChange={() =>
                        handleFilterOnChange(keyItem, option)
                      }
                    />
                    {option.label}
                  </Label>
                ))}
              </div>
            </div>
          ))}
        </aside>

        {/* MAIN */}
        <main className="flex-1 px-4 lg:px-8">
          {/* SORT */}
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <span className="text-gray-600 font-medium">
              {filteredCourses?.length || 0} Courses
            </span>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex gap-2">
                  <ArrowUpDownIcon size={16} />
                  Sort By
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuRadioGroup
                  value={sort}
                  onValueChange={(value) => setSort(value)}
                >
                  {sortOptions.map((item) => (
                    <DropdownMenuRadioItem key={item.id} value={item.id}>
                      {item.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* COURSES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingState &&
              Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <Skeleton className="h-40 w-full" />
                  <CardContent className="p-4">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2 mb-1" />
                    <Skeleton className="h-4 w-1/3" />
                  </CardContent>
                </Card>
              ))}

            {!loadingState && filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <Card
                  key={course._id}
                  onClick={() => handleCourseNavigate(course._id)}
                  className="cursor-pointer hover:shadow-xl transition"
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-40 object-cover"
                  />

                  <CardContent className="p-4">
                    <CardTitle className="text-lg mb-2">
                      {course.title}
                    </CardTitle>

                    <p className="text-sm text-gray-500">
                      Instructor{" "}
                      <span className="font-semibold">
                        {course.instructorName}
                      </span>
                    </p>

                    <p className="text-sm text-gray-500 mb-2">
                      {course.curriculum?.length} Lectures • {course.level}
                    </p>

                    <p className="flex items-center font-bold text-green-600">
                      <IndianRupee size={16} /> {course.pricing}
                    </p>
                  </CardContent>
                </Card>
              ))
            ) : (
              !loadingState && (
                <h1 className="text-xl text-gray-500">No Courses Found</h1>
              )
            )}
          </div>
        </main>
      </div>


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

export default StudentViewCoursesPage;