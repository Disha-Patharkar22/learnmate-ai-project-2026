/**
 * Requests a multiple-choice quiz from the secure /api/gemini endpoint.
 */
export async function generateQuiz({
  subject,
  topic,
  difficulty,
  questionCount,
  educationLevel,
  classOrYear,
}) {
  const response = await fetch('/api/gemini', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      mode: 'quiz',
      subject,
      topic,
      difficulty,
      questionCount,
      educationLevel,
      classOrYear,
    }),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.error ||
        `Unable to generate quiz (HTTP ${response.status}). Please try again.`
    )
  }

  const questions = data?.quiz?.questions
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error('Received an invalid quiz response. Please try again.')
  }

  return data.quiz
}
