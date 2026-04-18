
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { courseCurriculumInitialFormData } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { mediaDeleteService, mediaUploadService } from "@/services";
import { useContext, useRef, useState } from "react";
import { Upload } from "lucide-react";

function CourseCurriculum() {

  const { courseCurriculumFormData, setCourseCurriculumFormData } =
    useContext(InstructorContext);

  const bulkUploadInputRef = useRef(null);

  const [bulkUploadProgress, setBulkUploadProgress] = useState(0);
  const [isBulkUploading, setIsBulkUploading] = useState(false);

  // Add Lecture
  const handleNewLecture = () => {
    setCourseCurriculumFormData((prev) => [
      ...prev,
      {
        ...courseCurriculumInitialFormData[0],
        uploadProgress: 0,
        videoUrl: "",
        public_id: "",
        showSuccess: false,
      },
    ]);
  };

  // Delete All
  const handleDeleteAllVideos = () => {
    setCourseCurriculumFormData((prev) =>
      prev.map((lecture) => ({
        ...lecture,
        videoUrl: "",
        public_id: "",
        uploadProgress: 0,
        showSuccess: false,
      }))
    );
  };

  // Title Change
  const handleCourseTitleChange = (e, index) => {
    const value = e.target.value;

    setCourseCurriculumFormData((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], title: value };
      return updated;
    });
  };

  // Free Preview
  const handleFreePreviewChange = (value, index) => {
    setCourseCurriculumFormData((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], freePreview: value };
      return updated;
    });
  };

  // Single Upload
  const handleSingleLectureUpload = async (event, index) => {

    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {

      const response = await mediaUploadService(formData, (progress) => {

        setCourseCurriculumFormData((prev) => {
          const updated = [...prev];
          updated[index] = {
            ...updated[index],
            uploadProgress: progress
          };
          return updated;
        });

      });

      if (response?.success) {

        const { url, public_id } = response.data;

        setCourseCurriculumFormData((prev) => {
          const updated = [...prev];
          updated[index] = {
            ...updated[index],
            videoUrl: url,
            public_id: public_id,
            uploadProgress: 100,
            showSuccess: true
          };
          return updated;
        });

      }

    } catch (error) {
      console.log(error);
    }

    event.target.value = null;
  };

  // Delete Lecture 


 async function handleDeleteLecture(currentIndex) {

  const cpyCourseCurriculumFormdata = [...courseCurriculumFormData];

  const publicId = cpyCourseCurriculumFormdata[currentIndex].public_id;

  // 1️⃣ Remove lecture instantly from UI
  const updatedData = cpyCourseCurriculumFormdata.filter(
    (_, index) => index !== currentIndex
  );

  setCourseCurriculumFormData(updatedData);

  // 2️⃣ Delete video in background
  try {
    await mediaDeleteService(publicId);
  } catch (error) {
    console.log("Delete error:", error);
  }
}
 

  // Open Bulk Dialog
  function handleOpenBulkUploadDialog() {
    bulkUploadInputRef.current?.click();
  }

  // Faster Bulk Upload (Parallel)
  async function handleMediaBulkUpload(event) {

    const selectedFiles = Array.from(event.target.files);
    if (!selectedFiles.length) return;

    setIsBulkUploading(true);
    setBulkUploadProgress(0);

    let cpyCourseCurriculumFormdata = [...courseCurriculumFormData];

    // remove blank first lecture
    if (
      cpyCourseCurriculumFormdata.length === 1 &&
      !cpyCourseCurriculumFormdata[0].videoUrl
    ) {
      cpyCourseCurriculumFormdata = [];
    }

    const startIndex = cpyCourseCurriculumFormdata.length;

    try {

      let uploadedCount = 0;

      const uploadPromises = selectedFiles.map((file, index) => {

        const formData = new FormData();
        formData.append("file", file);

        return mediaUploadService(formData).then((response) => {

          uploadedCount++;

          setBulkUploadProgress(
            Math.round((uploadedCount / selectedFiles.length) * 100)
          );

          if (response?.success) {

            return {
              videoUrl: response.data.url,
              public_id: response.data.public_id,
              title: `Lecture ${startIndex + index + 1}`,
              freePreview: false,
              uploadProgress: 100,
              showSuccess: true
            };
          }

        });

      });

      const uploadedLectures = await Promise.all(uploadPromises);

      setCourseCurriculumFormData([
        ...cpyCourseCurriculumFormdata,
        ...uploadedLectures
      ]);

    } catch (error) {
      console.log("Bulk upload error:", error);
    }

    setIsBulkUploading(false);
    setBulkUploadProgress(0);

    event.target.value = null;
  }

  return (

    <Card>

      <CardHeader className="flex flex-row justify-between">

        <CardTitle>Create Course Curriculum</CardTitle>

        <div>

          <Input
            type="file"
            ref={bulkUploadInputRef}
            accept="video/*"
            multiple
            className="hidden"
            onChange={handleMediaBulkUpload}
          />

          <Button
            variant="outline"
            onClick={handleOpenBulkUploadDialog}
            disabled={isBulkUploading}
          >
            <Upload className="w-4 h-4 mr-2" />
            {isBulkUploading ? "Uploading..." : "Bulk Upload"}
          </Button>

        </div>

      </CardHeader>

      <CardContent>

        {isBulkUploading && (

          <div className="mb-6">

            <div className="w-full bg-gray-200 rounded-full h-4">

              <div
                className="bg-green-500 h-4 rounded-full transition-all"
                style={{ width: `${bulkUploadProgress}%` }}
              />

            </div>

            <p className="text-sm mt-2">
              Uploading videos... {bulkUploadProgress}%
            </p>

          </div>

        )}

        <div className="flex gap-4 flex-wrap">

          <Button onClick={handleNewLecture}>
            Add Lecture
          </Button>

          <Button
            variant="destructive"
            onClick={handleDeleteAllVideos}
          >
            Delete All Videos
          </Button>

        </div>

        <div className="mt-6 space-y-8">

          {courseCurriculumFormData.map((item, index) => (

            <div
              key={index}
              className="border p-6 rounded-xl space-y-6 shadow-sm"
            >

              <div className="flex gap-5 items-center flex-wrap">

                <h3 className="font-semibold text-lg">
                  Lecture {index + 1}
                </h3>

                <input
                  placeholder="Enter lecture title"
                  className="w-96 border rounded-md p-2"
                  value={item.title || ""}
                  onChange={(e) =>
                    handleCourseTitleChange(e, index)
                  }
                />

                <div className="flex items-center space-x-2">

                  <Switch
                    checked={item.freePreview || false}
                    onCheckedChange={(value) =>
                      handleFreePreviewChange(value, index)
                    }
                  />

                  <Label>Free Preview</Label>

                </div>

              </div>

              {!item.videoUrl ? (

                <>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) =>
                      handleSingleLectureUpload(e, index)
                    }
                  />

                  {item.uploadProgress > 0 &&
                    item.uploadProgress < 100 && (

                      <div className="w-full bg-gray-200 rounded-full h-3 mt-3">

                        <div
                          className="bg-green-500 h-3 rounded-full"
                          style={{
                            width: `${item.uploadProgress}%`
                          }}
                        />

                      </div>
                    )}

                </>

              ) : (

                <div className="flex flex-col lg:flex-row gap-6">

                  <video
                    src={item.videoUrl}
                    controls
                    className="w-full lg:w-[600px] rounded-lg"
                  />

                  <div className="flex flex-col gap-4">

                    <label className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md text-center">

                      Replace Video

                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={(e) =>
                          handleSingleLectureUpload(e, index)
                        }
                      />

                    </label>

                    <Button
                      variant="destructive"
                      onClick={() => handleDeleteLecture(index)}
                    >
                      Delete Video
                    </Button>

                  </div>

                </div>

              )}

            </div>

          ))}

        </div>

      </CardContent>

    </Card>

  );
}

export default CourseCurriculum;

