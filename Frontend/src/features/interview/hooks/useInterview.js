import { getAllInterviewReports , getInterviewReportById , generateInterviewReport , generateResumePdf} from "../services/interview.api";
import { useContext } from "react";
import { InterviewContext } from "../interview.context";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

export const useInterview = () => {

    const context = useContext(InterviewContext);
    const { interviewId } = useParams();

    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const {loading , setLoading , report , setReport , reports , setReports} = context;
    const getReports = async()=>{
        let response = null;
        setLoading(true);
        try {
            response= await getAllInterviewReports();
            setReports(response.reports);
        } catch (error) {
            console.error("Error fetching interview reports:", error);
        }
        finally{
            setLoading(false);
        }

        return response.reports;
    }

    const getReportById = async(interviewId)=>{
        setLoading(true);
        let response = null;
        try {
              response = await getInterviewReportById(interviewId);
              setReport(response.report);   
        } catch (error) {
            console.error("Error fetching interview report:", error);
        }
        finally{
            setLoading(false);
        }

        return response.report;
    }

    const generateReport = async({resume, selfDescription, jobDescription})=>{
        setLoading(true);
        let response = null;
        try {
            response = await generateInterviewReport({resume, selfDescription, jobDescription});
             setReport(response.report);
        } catch (error) {
            console.error("Error generating interview report:", error);
        }
        finally{
            setLoading(false);
        }

        return response.report;
    }

    const getResumePdf = async(interviewReportId)=>{
        setLoading(true);
        let response = null;
        try {
            response = await generateResumePdf({interviewReportId});
            const url = window.URL.createObjectURL(new Blob([response]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `resume_${interviewReportId}.pdf`);
            document.body.appendChild(link);
            link.click();
        } catch (error) {
            console.error("Error generating resume pdf:", error);
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        if(interviewId){
            getReportById(interviewId);
        }else{
            getReports();
        }
    }, [interviewId]);

    return {
        loading,
        report,
        reports,
        getReports,
        getReportById,
        generateReport,
        getResumePdf
    }
}