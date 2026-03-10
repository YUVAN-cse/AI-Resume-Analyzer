import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/",
    withCredentials: true,
});

 const generateInterviewReport = async ({ resume, selfDescription, jobDescription }) => {
    try {
       
        const formData = new FormData();
        formData.append("resume", resume);
        formData.append("selfDescription", selfDescription);
        formData.append("jobDescription", jobDescription);

        const response = await api.post("/api/interview/", formData);

        console.log("AI report generated blah blah :", response.data);
       
        return response.data;
    } catch (error) {
        throw error;
    }
};

 const getInterviewReportById = async (interviewId) => {
    try {
        const response = await api.get(`/api/interview/report/${interviewId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

 const getAllInterviewReports = async () => {
    try {
        const response = await api.get("/api/interview/");
        console.log("All interview reports: blah blah", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

const generateResumePdf = async (interviewReportId) => {
    try {
        console.log("Generating resume PDF for interview report ID:", interviewReportId.interviewReportId);
        const response = await api.post(`/api/interview/resume/pdf/${interviewReportId.interviewReportId}`, null, {
            responseType: "blob",
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export { generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePdf };