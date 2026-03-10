import React, { useState  , useEffect} from 'react'
import "../style/interview.scss"
import { useInterview } from '../hooks/useInterview.js'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const NAV_ITEMS = [
  { key: 'technical', label: 'Technical Questions' },
  { key: 'behavioral', label: 'Behavioral Questions' },
  { key: 'roadmap', label: 'Roadmap' },
]

const severityClass = (severity) => {
  if (severity === 'High') return 'tag tag--high'
  if (severity === 'Medium') return 'tag tag--medium'
  return 'tag tag--low'
}

const Interview = () => {
  const [active, setActive] = useState('technical')
  const [openIndex, setOpenIndex] = useState(null)
  const { report , getReportById , loading , getResumePdf} = useInterview()
  const { interviewId } = useParams()

  useEffect(() => {
    if(interviewId){
      getReportById(interviewId);
    }
  }, [interviewId])

  if(loading){
    return (
      <main className='loading-screen'>
        <h2>Loading...</h2>
      </main>
    )
  }
    if(!report){
      return (
        <main className='loading-screen'>
          <h2>Report not found</h2>
        </main>
      )
    }

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  const renderContent = () => {
    if (active === 'technical') {
      return (
        <div className="questions-list">
          {report.technicalQuestions.map((q, i) => (
            <div key={i} className={`question-card ${openIndex === i ? 'open' : ''}`}>
              <button className="question-header" onClick={() => toggle(i)}>
                <span className="q-index">Q{i + 1}</span>
                <span className="q-text">{q.question}</span>
                <span className="chevron">{openIndex === i ? '−' : '+'}</span>
              </button>
              {openIndex === i && (
                <div className="question-body">
                  <div className="answer-block">
                    <p className="block-label">Suggested Answer</p>
                    <p>{q.answer}</p>
                  </div>
                  <div className="intention-block">
                    <p className="block-label">Interviewer's Intent</p>
                    <p>{q.intention}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )
    }

    if (active === 'behavioral') {
      return (
        <div className="questions-list">
          {report.behavioralQuestions.map((q, i) => (
            <div key={i} className={`question-card ${openIndex === i ? 'open' : ''}`}>
              <button className="question-header" onClick={() => toggle(i)}>
                <span className="q-index">Q{i + 1}</span>
                <span className="q-text">{q.question}</span>
                <span className="chevron">{openIndex === i ? '−' : '+'}</span>
              </button>
              {openIndex === i && (
                <div className="question-body">
                  <div className="answer-block">
                    <p className="block-label">Suggested Answer</p>
                    <p>{q.answer}</p>
                  </div>
                  <div className="intention-block">
                    <p className="block-label">Interviewer's Intent</p>
                    <p>{q.intention}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )
    }

    if (active === 'roadmap') {
      return (
        <div className="roadmap-timeline">
          {report.preparationPlans.map((plan, i) => (
            <div key={i} className="timeline-entry">

              {/* Left: node + line */}
              <div className="timeline-track">
                <div className="timeline-node">
                  <span>{plan.day}</span>
                </div>
                {i < report.preparationPlans.length - 1 && (
                  <div className="timeline-line" />
                )}
              </div>

              {/* Right: content */}
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="day-badge">Day {plan.day}</span>
                  <h3>{plan.focus}</h3>
                </div>
                <ul className="task-list">
                  {plan.tasks.map((task, j) => (
                    <li key={j} className="task-item">
                      <span className="task-check">✓</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>
      )
    }
  }


  return (
    <div className="interview-report">

      {/* Left — nav */}
      <aside className="report-nav">
        <div className="match-score">
          <span className="score-num">{report.matchScore}</span>
          <span className="score-label">Match Score</span>
        </div>

        <nav>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={`nav-item ${active === item.key ? 'active' : ''}`}
              onClick={() => { setActive(item.key); setOpenIndex(null) }}
            >
              {item.label}
            </button>
          ))}

          
        </nav>
        <button className='download-btn' onClick={() => getResumePdf(interviewId)}>
            Download Resume
        </button>
      </aside>

      {/* Center — main content */}
      <main className="report-main">
        <div className="report-main-header">
          <h2>{NAV_ITEMS.find(n => n.key === active)?.label}</h2>
        </div>
        <div className="report-main-body">
          {renderContent()}
        </div>
      </main>

      {/* Right — skill gaps */}
      <aside className="report-sidebar">
        <p className="sidebar-title">Skill Gaps</p>
        <div className="tags">
          {report.skillGaps.map((gap, i) => (
            <span key={i} className={severityClass(gap.severity)}>
              {gap.skill}
            </span>
          ))}
        </div>
      </aside>

    </div>
  )
}

export default Interview