export const EDUCATION_LEVELS = [
  'School Student',
  'College Student',
  'Competitive Exam Aspirant',
  'Other',
]

export const SUGGESTED_SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'English',
  'History',
  'Economics',
  'Data Science',
  'Aptitude & Reasoning',
]

export const LEARNING_GOAL_PRESETS = [
  'Build strong conceptual clarity',
  'Prepare for upcoming exams',
  'Improve problem-solving speed',
  'Stay consistent with daily study',
]

export const DAILY_STUDY_TIMES = [
  '30 mins / day',
  '1 hour / day',
  '2 hours / day',
  '3+ hours / day',
]

export const LEARNING_STYLES = [
  {
    value: 'Visual',
    label: 'Visual',
    description: 'Diagrams, step-by-step breakdowns, and concept maps',
  },
  {
    value: 'Reading',
    label: 'Reading',
    description: 'Clear structured notes, summaries, and written guides',
  },
  {
    value: 'Practice',
    label: 'Practice',
    description: 'Quizzes, problem drills, and active recall exercises',
  },
  {
    value: 'Interactive',
    label: 'Interactive',
    description: 'Back-and-forth Q&A, guided hints, and examples',
  },
]

/**
 * Validates all required learner onboarding fields before saving to Supabase.
 */
export function validateOnboardingForm({
  fullName,
  educationLevel,
  classOrYear,
  subjectsOfInterest,
  primaryLearningGoal,
  dailyStudyTime,
  preferredLearningStyle,
}) {
  if (!fullName.trim()) {
    return 'Please enter your full name.'
  }
  if (fullName.trim().length < 2) {
    return 'Full name must be at least 2 characters.'
  }
  if (!EDUCATION_LEVELS.includes(educationLevel)) {
    return 'Please select your education level.'
  }
  if (!classOrYear.trim()) {
    return 'Please enter your class, grade, or college year.'
  }
  if (!Array.isArray(subjectsOfInterest) || subjectsOfInterest.length === 0) {
    return 'Please select or add at least one subject of interest.'
  }
  if (!primaryLearningGoal.trim()) {
    return 'Please enter or select your primary learning goal.'
  }
  if (!dailyStudyTime) {
    return 'Please select your daily available study time.'
  }
  if (!LEARNING_STYLES.some((style) => style.value === preferredLearningStyle)) {
    return 'Please choose your preferred learning style.'
  }
  return ''
}
