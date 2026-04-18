import FormControls from "@/components/common-form/form-controls";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courseLandingPageFormControls } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { useContext } from "react";

function CourseLanding(){

    const {courseLandingFormData, setCourseLandingFormData} = useContext(InstructorContext)

      console.log("Landing:", courseLandingFormData);
    return(
        <Card className="shadow-xl rounded-2xl border border-gray-200 bg-white">
  <CardHeader className="border-b pb-4">
    <CardTitle className="text-2xl font-bold text-gray-800">
      Course Landing Page
    </CardTitle>
    <p className="text-sm text-gray-500 mt-1">
      Provide essential details about your course to attract students.
    </p>
  </CardHeader>

  <CardContent className="pt-6 space-y-6">
    <div className="bg-gray-50 p-6 rounded-xl border">
      <FormControls
        formControls={courseLandingPageFormControls}
        formData={courseLandingFormData}
        setFormData={setCourseLandingFormData}
      />
    </div>
  </CardContent>
</Card>
    )
}

export default CourseLanding;