import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Morning meditation', completed: false, time: '08:00' },
    { id: 2, text: 'Team meeting', completed: false, time: '10:00' },
    { id: 3, text: 'Lunch break', completed: false, time: '12:30' },
    { id: 4, text: 'Project work', completed: false, time: '14:00' },
    { id: 5, text: 'Evening workout', completed: false, time: '18:00' }
  ])
  const [newTask, setNewTask] = useState('')
  const [newTime, setNewTime] = useState('')

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        text: newTask,
        completed: false,
        time: newTime || new Date().toTimeString().slice(0, 5)
      }])
      setNewTask('')
      setNewTime('')
    }
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const completedCount = tasks.filter(t => t.completed).length
  const totalCount = tasks.length

  return (
    <>
      <Head>
        <title>Daily Planner</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <div className="header">
          <div className="header-top">
            <div className="icon-circle calendar-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <h1>Daily Planner</h1>
          </div>

          <div className="date-time-card">
            <div className="date-section">
              <div className="icon-small">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <span>{formatDate(currentTime)}</span>
            </div>

            <div className="time-section">
              <div className="icon-small">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <span className="current-time">{formatTime(currentTime)}</span>
            </div>
          </div>

          <div className="progress-card">
            <div className="progress-header">
              <div className="icon-small">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4"></polyline>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
              </div>
              <span>Today's Progress</span>
            </div>
            <div className="progress-stats">
              <div className="stat">{completedCount} / {totalCount} completed</div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${totalCount ? (completedCount / totalCount) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="add-task-card">
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            className="task-input"
          />
          <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            className="time-input"
          />
          <button onClick={addTask} className="add-button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>

        <div className="tasks-container">
          {tasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <button
                className="checkbox"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                )}
              </button>

              <div className="task-content">
                <span className="task-text">{task.text}</span>
                <span className="task-time">{task.time}</span>
              </div>

              <button
                className="delete-button"
                onClick={() => deleteTask(task.id)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
