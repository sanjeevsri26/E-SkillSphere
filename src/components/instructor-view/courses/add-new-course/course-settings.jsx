import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { InstructorContext } from "@/context/instructor-context";
import { mediaUploadService } from "@/services";
import { useContext, useState } from "react";

function CourseSettings() {

  const { courseLandingFormData, setCourseLandingFormData } =
    useContext(InstructorContext);

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [successMessage, setSuccessMessage] = useState(false);

  async function handleImageUploadChange(event) {
    const selectedImage = event.target.files[0];
    if (!selectedImage) return;

    const imageFormData = new FormData();
    imageFormData.append("file", selectedImage);

    try {
      setUploading(true);
      setSuccessMessage(false);
      setProgress(0);

      // Fake progress animation (if backend doesn't return real progress)
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const response = await mediaUploadService(imageFormData);

      clearInterval(progressInterval);
      setProgress(100);

      if (response.success) {
        setCourseLandingFormData({
          ...courseLandingFormData,
          image: response.data.url
        });

        setSuccessMessage(true);

        // Auto hide success after 3 sec
        setTimeout(() => {
          setSuccessMessage(false);
        }, 3000);
      }

    } catch (e) {
      console.log(e);
    } finally {
      setUploading(false);
    }
  }

  // ❌ Remove Image
  function handleRemoveImage() {
    setCourseLandingFormData({
      ...courseLandingFormData,
      image: ""
    });
  }

    console.log("Landing:", courseLandingFormData);
  return (
    <Card className="shadow-xl border rounded-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">
          Course Settings
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        {/* Image Preview */}
        {courseLandingFormData?.image && (
          <div className="space-y-4">
            <img
              src={courseLandingFormData.image}
              alt="Course"
              className="w-72 rounded-xl shadow-md border"
            />

            <div className="flex gap-3">
              {/* 🔁 Replace */}
              <label className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer text-sm">
                Replace Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUploadChange}
                  className="hidden"
                />
              </label>

              {/* ❌ Remove */}
              <button
                onClick={handleRemoveImage}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        )}

        {/* Upload Section (Only if no image) */}
        {!courseLandingFormData?.image && (
          <div className="flex flex-col gap-3 border-2 border-dashed p-6 rounded-xl text-center">
            <Label className="font-medium">
              Upload Course Image
            </Label>

            <input
              onChange={handleImageUploadChange}
              type="file"
              accept="image/*"
              className="mx-auto"
            />
          </div>
        )}

        {/* 🔄 Progress Bar */}
        {uploading && (
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}

        {uploading && (
          <p className="text-blue-500 text-sm">
            Uploading Image... {progress}%
          </p>
        )}

        {/* ✅ Success Message */}
        {successMessage && (
          <p className="text-green-600 text-sm font-medium">
            Image Uploaded Successfully ✔
          </p>
        )}

      </CardContent>
    </Card>
  );
}

export default CourseSettings;