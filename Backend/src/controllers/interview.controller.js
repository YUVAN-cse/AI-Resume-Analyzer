import pdf from "pdf-parse"; // Standard import for the library
import { generateInterviewReport , generateResumePdf } from "../services/ai.service.js";
import InterviewReport from "../models/interviewReport.model.js";

async function generateInterViewReportController(req, res) {
  try {
    const resumeFile = req.file;
    if (!resumeFile) {
      return res.status(400).json({ message: "No resume file provided" });
    }

    // 1. Correct PDF parsing
    // pdf-parse is a function, not a constructor. 
    // It returns an object containing a 'text' property.
    const resumeData = await pdf(resumeFile.buffer);
    const extractedText = resumeData.text; // Log the first 200 characters for verification
    const { selfDescription, jobDescription } = req.body;

    // 2. Call your AI Service
    // We pass extractedText specifically to ensure the AI has content to read
    const aiReport = await generateInterviewReport({ 
      resume: extractedText, 
      selfDescription, 
      jobDescription 
    });

    // 3. Create the Mongoose document
    // Using the spread operator (...) to pull in all fields from the AI result
    const interViewReport = new InterviewReport({
      jobDescription,
      resume: extractedText,
      selfDescription,
      matchScore: aiReport.matchScore,
      ...aiReport, // This will include technicalQuestions, behavioralQuestions, skillGaps, preparationPlans
      user: req.user.id,
    });

    // 4. Save to MongoDB
    await interViewReport.save();

    res.status(200).json({ 
      message: "Interview report generated successfully", 
      report: interViewReport 
    });

  } catch (error) {
    console.error("Controller Error:", error);
    res.status(500).json({ 
      message: "Error generating interview report", 
      error: error.message || error 
    });
  }
}

async function getInterviewReportControllerById(req, res) {
  try {
    const { interviewId } = req.params;
    const report = await InterviewReport.findOne({ _id: interviewId, user: req.user.id });
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }
    res.status(200).json({ message: "Report found", report });
  } catch (error) {
    res.status(500).json({ message: "Error getting report", error });
  }
}

async function getAllInterviewReportsController(req, res) {
  try {
    const reports = await InterviewReport.find({ user: req.user.id })
  .sort({ createdAt: -1 })
  .select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlans");
   console.log("Fetching all interview reports for user:", req.user.id);
    console.log("results : blah blah in interview.controller.js" , reports);
    res.status(200).json({ message: "Reports found", reports });
  } catch (error) {
    res.status(500).json({ message: "Error getting reports 11", error });
  }
}

import mongoose from "mongoose";

async function generateResumePdfController(req, res) {

  const { interviewReportId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(interviewReportId)) {
    return res.status(400).json({ message: "Invalid report id" });
  }

  const interviewReport = await InterviewReport.findById(interviewReportId);

  if (!interviewReport || interviewReport.user.toString() !== req.user.id) {
    return res.status(404).json({ message: "Interview report not found" });
  }

  const { resume, selfDescription, jobDescription } = interviewReport;

  const pdfBuffer = await generateResumePdf({
    resume,
    selfDescription,
    jobDescription
  });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=interview_report_${interviewReportId}.pdf`
  });

  res.status(200).send(pdfBuffer);
}

export { generateInterViewReportController , getInterviewReportControllerById , getAllInterviewReportsController , generateResumePdfController};