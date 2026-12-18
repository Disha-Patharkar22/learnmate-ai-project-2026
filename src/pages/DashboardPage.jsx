import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import ConceptTutorPanel from '../components/dashboard/ConceptTutorPanel'
import DashboardLayout from '../components/dashboard/DashboardLayout'
import LearningResourcesPanel from '../components/dashboard/LearningResourcesPanel'
import ProfileSummaryCard from '../components/dashboard/ProfileSummaryCard'
import ProgressOverviewCard from '../components/dashboard/ProgressOverviewCard'
import QuizGeneratorPanel from '../components/dashboard/QuizGeneratorPanel'
import StudyPlannerPanel from '../components/dashboard/StudyPlannerPanel'
import WelcomeBanner from '../components/dashboard/WelcomeBanner'
import { useAuth } from '../hooks/useAuth'
import { useStudentProfile } from '../hooks/useStudentProfile'
import {
  createStudyTask,
  deleteStudyTask,
  getStudyTasks,
  updateStudyTaskStatus,
} from '../services/studyTaskService'

function DashboardPage() {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const { profile } = useStudentProfile()

  const [activeSection, setActiveSection] = useState('overview')
  const [tasks, setTasks] = useState([])
  const [loadedUserId, setLoadedUserId] = useState(null)
  const [fetchingTasks, setFetchingTasks] = useState(false)
  const [tasksError, setTasksError] = useState('')
  const [taskActionError, setTaskActionError] = useState('')
  const [addingTask, setAddingTask] = useState(false)
  const [busyTaskIds, setBusyTaskIds] = useState({})
  const [quizHistory, setQuizHistory] = useState([])

  useEffect(() => {
    if (!userId) return

    let isMounted = true

    async function fetchTasks() {
      const { data, error } = await getStudyTasks(userId)
      if (!isMounted) return

      if (error) {
        setTasksError(
          error.message || 'Unable to load your saved study tasks.'
        )
        setTasks([])
      } else {
        setTasksError('')
        setTasks(data)
      }
      setLoadedUserId(userId)
    }

    fetchTasks()

    return () => {
      isMounted = false
    }
  }, [userId])

  const retryLoadTasks = useCallback(async () => {
    if (!userId) return
    setFetchingTasks(true)
    setTasksError('')
    const { data, error } = await getStudyTasks(userId)
    if (error) {
      setTasksError(error.message || 'Unable to load your saved study tasks.')
      setTasks([])
    } else {
      setTasks(data)
    }
    setLoadedUserId(userId)
    setFetchingTasks(false)
  }, [userId])

  const handleAddTask = async ({ title, subject }) => {
    if (!userId) return false
    setTaskActionError('')
    setAddingTask(true)

    const { data, error } = await createStudyTask(userId, { title, subject })
    setAddingTask(false)

    if (error) {
      setTaskActionError(
        error.message || 'Unable to save this task. Please try again.'
      )
      return false
    }

    setTasks((prev) => [data, ...prev])
    return true
  }

  const handleToggleTask = async (taskId, nextCompleted) => {
    if (!userId) return
    setTaskActionError('')
    setBusyTaskIds((prev) => ({ ...prev, [taskId]: true }))

    const { data, error } = await updateStudyTaskStatus(
      taskId,
      userId,
      nextCompleted
    )

    setBusyTaskIds((prev) => {
      const next = { ...prev }
      delete next[taskId]
      return next
    })

    if (error) {
      setTaskActionError(
        error.message || 'Unable to update task status. Please try again.'
      )
      return
    }

    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? data : task))
    )
  }

  const handleDeleteTask = async (taskId) => {
    if (!userId) return
    setTaskActionError('')
    setBusyTaskIds((prev) => ({ ...prev, [taskId]: true }))

    const { error } = await deleteStudyTask(taskId, userId)

    setBusyTaskIds((prev) => {
      const next = { ...prev }
      delete next[taskId]
      return next
    })

    if (error) {
      setTaskActionError(
        error.message || 'Unable to delete task. Please try again.'
      )
      return
    }

    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  const handleQuizCompleted = (summary) => {
    setQuizHistory((prev) => [...prev, summary])
  }

  const tasksLoading =
    Boolean(userId) && (fetchingTasks || loadedUserId !== userId)
  const activeTasks = userId && loadedUserId === userId ? tasks : []
  const activeTasksError = userId && loadedUserId === userId ? tasksError : ''

  const renderPlanner = () => (
    <StudyPlannerPanel
      profile={profile}
      tasks={activeTasks}
      loading={tasksLoading}
      error={activeTasksError}
      actionError={taskActionError}
      adding={addingTask}
      busyTaskIds={busyTaskIds}
      onRetry={retryLoadTasks}
      onAddTask={handleAddTask}
      onToggleTask={handleToggleTask}
      onDeleteTask={handleDeleteTask}
    />
  )

  const renderSection = () => {
    if (activeSection === 'tutor') {
      return <ConceptTutorPanel profile={profile} />
    }
    if (activeSection === 'quiz') {
      return (
        <QuizGeneratorPanel
          profile={profile}
          onQuizCompleted={handleQuizCompleted}
        />
      )
    }
    if (activeSection === 'resources') {
      return <LearningResourcesPanel profile={profile} />
    }
    if (activeSection === 'planner') {
      return renderPlanner()
    }
    if (activeSection === 'progress') {
      return (
        <div className="space-y-6">
          <ProgressOverviewCard
            profile={profile}
            tasks={activeTasks}
            quizHistory={quizHistory}
          />
          <ProfileSummaryCard profile={profile} />
        </div>
      )
    }

    return (
      <div className="space-y-6">
        <WelcomeBanner
          profile={profile}
          onNavigateSection={setActiveSection}
        />

        <ProgressOverviewCard
          profile={profile}
          tasks={activeTasks}
          quizHistory={quizHistory}
        />

        <ProfileSummaryCard profile={profile} />

        <div className="grid gap-6 xl:grid-cols-2">
          <ConceptTutorPanel profile={profile} />
          <QuizGeneratorPanel
            profile={profile}
            onQuizCompleted={handleQuizCompleted}
          />
        </div>

        {renderPlanner()}

        <LearningResourcesPanel profile={profile} />
      </div>
    )
  }

  return (
    <DashboardLayout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
    >
      {activeSection !== 'overview' && (
        <div className="mb-5">
          <button
            type="button"
            onClick={() => setActiveSection('overview')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </button>
        </div>
      )}

      {renderSection()}
    </DashboardLayout>
  )
}

export default DashboardPage
