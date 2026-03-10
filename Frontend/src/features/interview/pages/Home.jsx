import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'

const Home = () => {
  const { loading, generateReport , reports} = useInterview()

  const [jobDescription, setJobDescription] = useState("")
  const [selfDescription, setSelfDescription] = useState("")
  const resumeInputRef = useRef()

  const navigate = useNavigate()

  const handleGenerateReport = async () => {
    if (!jobDescription) {
      alert("Please enter a job description")
      return
    }
    if (!selfDescription) {
      alert("Please enter a self description")
      return
    }
    if (!resumeInputRef.current.files[0]) {
      alert("Please upload a resume")
      return
    }

    const resume = resumeInputRef.current.files[0]
    const data = await generateReport({ resume, selfDescription, jobDescription })
    navigate(`/interview/${data._id}`)
  }

  if(loading){
    return (
      <main className='loading-screen'>
        <h1>Loading your interview plan...</h1>
      </main>
    )
  }

  return (
    <main className='home'>

      <div className="page-header">
        <h1 style={{ marginTop: "1rem" }}>Generate Your Interview Plan</h1>
        <p>Generate a tailored interview report from your resume and job description.</p>
      </div>

      <div className="interview-input-group">

        <div className="left">
          <label htmlFor="jobDescription">Job Description</label>
          <textarea
            onChange={(e) => setJobDescription(e.target.value)}
            name="jobDescription"
            id="jobDescription"
            placeholder='Paste the job description here...'
          />
        </div>

        <div className="right">
          <div className="input-group">
            <p>Resume <small className='highlight'>(use with self description for best results)</small></p>
            <label htmlFor="resume" className='file-label'>Upload Resume</label>
            <input type="file" ref={resumeInputRef} hidden name="resume" id="resume" accept='.pdf' />
          </div>

          <div className="input-group">
            <label htmlFor="selfDescription">Self Description</label>
            <textarea
              onChange={(e) => setSelfDescription(e.target.value)}
              name="selfDescription"
              id="selfDescription"
              placeholder='A short blurb about yourself, your strengths, experience...'
            />
          </div>

          <button onClick={handleGenerateReport} className='generate-btn' disabled={loading}>
            {loading ? 'Generating...' : 'Generate Interview Report'}
          </button>
        </div>

      </div>

        {reports.length > 0 && (
          <div className="interview-list">
            <h1>Previous Interviews</h1>
            <div className="interview-list-container">
              {reports.map((report) => (
                <div key={report._id} className="interview-card" onClick={() => navigate(`/interview/${report._id}`)}>
                  <h3>{report.title}</h3>
                  <p>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                  <p className='match-score'>Match Score: {report.matchScore}%</p>
                </div>
              ))}
            </div>
          </div>
        )}
    </main>
  )
}

export default Home