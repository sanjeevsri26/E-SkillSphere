import axiosInstance from "@/api/axiosInstance";

export async function registerService(formData) {
  const response = await axiosInstance.post("/auth/register", {
    ...formData,
    role: "user",
  });

  return response.data;
}

export async function loginService(formData) {
  const response = await axiosInstance.post("/auth/login", formData);
  return response.data;
}

export async function checkAuthService() {
  const response = await axiosInstance.get("/auth/check-auth");
  return response.data;
}


export async function mediaUploadService(formData, onUploadProgress) {

  const response = await axiosInstance.post(
    "/media/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },

      onUploadProgress: (progressEvent) => {
        if (!progressEvent.total) return;

        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );

        if (onUploadProgress) {
          onUploadProgress(percent);
        }
      },
    }
  );

  return response.data;
}


export async function mediaDeleteService(id) {
  const { data } = await axiosInstance.delete(`/media/delete/${id}`);

  return data;
}


export async function deleteCourseService(id){
  const response = await axiosInstance.delete(`/instructor/course/delete/${id}`);
  return response.data;
}


export async function fetchInstructorCourseListService(){
  const response = await axiosInstance.get("/instructor/course/get");
  return response.data;
}

export async function addNewCourseService(formData){
  const response = await axiosInstance.post("/instructor/course/add", formData);
  return response.data;
}

export async function fetchInstructorCourseDetailsService(id){
  const response = await axiosInstance.get(`/instructor/course/get/details/${id}`);
  return response.data;
}

export async function updateCourseByIdService(id, formData){
  const response = await axiosInstance.put(`/instructor/course/update/${id}`, formData);
  return response.data;
}




// all course delete db

export const allDeleteCourseService = async (id) => {
  const response = await axiosInstance.delete(
    `/instructor/course/delete/${id}`
  );

  return response.data;
};


// bulk upload 

export async function mediaBulkUploadService(formData, onUploadProgress) {

  const response = await axiosInstance.post(
    "/media/bulk-upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },

      onUploadProgress: (progressEvent) => {
        if (!progressEvent.total) return;

        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );

        if (onUploadProgress) {
          onUploadProgress(percent);
        }
      },
    }
  );

  return response.data;
}

// student view data 

export async function fetchStudentViewCourseListService(query){
  const response = await axiosInstance.get(`/student/course/get?${query}`);
  return response.data;
}

export async function fetchStudentViewCourseDetailsService(courseId){
  const response = await axiosInstance.get(`/student/course/get/details/${courseId}`);
  return response.data;
}



export async function checkCoursePurchaseInfoService(courseId, studentId){
  const response = await axiosInstance.get(`/student/course/purchase-info/${courseId}/${studentId}`);
  return response.data;
}



export async function createPaymentService(formData){
  const response = await axiosInstance.post("/student/order/create", formData);
  return response.data;
}


// services/index.js (ya jahan tumhara service hai)



export async function captureAndFinalizePaymentService({ paymentId, payerId, orderId }) {
  const response = await axiosInstance.post("/student/order/capture", {
    paymentId,
    payerId,
    orderId,
  });

  return response.data;
}




export async function fetchStudentBoughtCoursesService(studentId) {
  try {
    const response = await axiosInstance.get(
      `/student/courses-bought/get/${studentId}`
    );
    return response.data;
  } catch (error) {
    console.error("Service Error:", error);
    return { success: false, data: [] };
  }
}



export async function getCurrentCourseProgressService(userId, courseId){
  const response = await axiosInstance.get(`/student/course-progress/get/${userId}/${courseId}`);
  return response.data;
}



// export async function resetCourseProgressService(userId, courseId){
//   const response = await axiosInstance.post(`/student/course-progress/reset-progress`, {userId, courseId});
//   return response.data;
// }


// export async function markLectureViewAsService(userId, courseId, lectureId){
//   const response = await axiosInstance.post(`/student/course-progress/mark-lecture-viewed`, {userId, courseId, lectureId});
//   return response.data;
// }

export async function resetCourseProgressService(userId, courseId) {
  const response = await axiosInstance.post(
    `/student/course-progress/reset-progress`,
    { userId, courseId }
  );
  return response.data;
}

export async function markLectureViewAsService(userId, courseId, lectureId) {
  const response = await axiosInstance.post(
    `/student/course-progress/mark-lecture-viewed`,
    { userId, courseId, lectureId }
  );
  return response.data;
}









// ============================
// ➤ CREATE NOTE
// ============================
export async function createNoteService(formData) {
  const response = await axiosInstance.post("/notes", formData);
  return response.data;
}


// ============================
// ➤ GET ALL NOTES
// ============================
export async function fetchNotesService() {
  const response = await axiosInstance.get("/notes");
  return response.data;
}


// ============================
// ➤ UPDATE NOTE
// ============================
export async function updateNoteService(id, formData) {
  const response = await axiosInstance.put(`/notes/${id}`, formData);
  return response.data;
}


// ============================
// ➤ DELETE NOTE
// ============================
export async function deleteNoteService(id) {
  const response = await axiosInstance.delete(`/notes/${id}`);
  return response.data;
}