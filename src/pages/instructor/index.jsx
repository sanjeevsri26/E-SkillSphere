import InstructorCourses from "@/components/instructor-view/courses";
import InstructorDashboard from "@/components/instructor-view/dashboard";
import InstructorNotes from "@/components/instructor-view/notes";
import InstructorQuiz from "@/components/instructor-view/quiz";

import { Button } from "@/components/ui/button";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import { fetchInstructorCourseListService } from "@/services";
import { Tabs, TabsContent } from "@radix-ui/react-tabs";
import { BarChart, Book, FileText, ClipboardList, LogOut } from "lucide-react";
import { useContext, useEffect, useState } from "react";

function InstructorDashboardPage() {

    const [activeTab, setActiveTab] = useState("dashboard");

    const { resetCredentials } = useContext(AuthContext);
    const { instructorCoursesList, setInstructorCoursesList } = useContext(InstructorContext);

    async function fetchAllCourses() {
        const response = await fetchInstructorCourseListService();

        if (response?.success) {
            setInstructorCoursesList(response?.data);
        }
    }

    useEffect(() => {
        fetchAllCourses();
    }, []);

    const menuItems = [
        {
            icon: BarChart,
            label: "Dashboard",
            value: "dashboard",
            component: <InstructorDashboard listOfCourses={instructorCoursesList} />,
        },
        {
            icon: Book,
            label: "Courses",
            value: "courses",
            component: <InstructorCourses listOfCourses={instructorCoursesList} />,
        },

        // ✅ NOTES ADDED
        {
            icon: FileText,
            label: "Notes",
            value: "notes",
            component: <InstructorNotes />,
        },

        // ✅ QUIZ ADDED
        {
            icon: ClipboardList,
            label: "Quiz",
            value: "quiz",
            component: <InstructorQuiz />,
        },

        {
            icon: LogOut,
            label: "Logout",
            value: "logout",
            component: null,
        },
    ];

    function handleLogout() {
        resetCredentials();
        sessionStorage.clear();
    }

    return (
        <div className="flex h-full min-h-screen bg-gray-100">

            {/* SIDEBAR */}
            <aside className="w-64 bg-white shadow-md hidden md:block">
                <div className="p-4">
                    <h2 className="text-2xl font-bold mb-4">
                        Instructor View
                    </h2>

                    <nav>
                        {menuItems.map((menuItem) => (
                            <Button
                                key={menuItem.value}
                                className="w-full justify-start mb-2"
                                variant={activeTab === menuItem.value ? "secondary" : "ghost"}
                                onClick={
                                    menuItem.value === "logout"
                                        ? handleLogout
                                        : () => setActiveTab(menuItem.value)
                                }
                            >
                                <menuItem.icon className="mr-2 h-4 w-4" />
                                {menuItem.label}
                            </Button>
                        ))}
                    </nav>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto">

                    <h1 className="text-3xl font-bold mb-8">
                        Instructor Dashboard
                    </h1>

                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        {menuItems.map((menuItem) => (
                            <TabsContent key={menuItem.value} value={menuItem.value}>
                                {menuItem.component}
                            </TabsContent>
                        ))}
                    </Tabs>

                </div>
            </main>
        </div>
    );
}

export default InstructorDashboardPage;