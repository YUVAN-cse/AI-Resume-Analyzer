import express from "express";
import { authUser } from "../middlewares/auth.middleware.js";
import {generateInterViewReportController , getInterviewReportControllerById , getAllInterviewReportsController , generateResumePdfController} from "../controllers/interview.controller.js";
import { upload } from "../middlewares/file.middleware.js";
import { get } from "mongoose";

const interviewRouter = express.Router();

interviewRouter.post("/" , authUser , upload.single("resume") , generateInterViewReportController);

interviewRouter.get("/report/:interviewId" , authUser , getInterviewReportControllerById);


//only the titles
interviewRouter.get("/" , authUser , getAllInterviewReportsController);

interviewRouter.post("/resume/pdf/:interviewReportId" , authUser , generateResumePdfController);

export default interviewRouter