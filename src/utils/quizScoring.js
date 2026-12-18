/**
 * Calculates final quiz score metrics and per-question review details.
 */
export function calculateQuizScore(questions, selectedAnswers) {
  const totalQuestions = Array.isArray(questions) ? questions.length : 0

  let correctAnswers = 0
  let incorrectAnswers = 0

  const breakdown = (questions || []).map((q, index) => {
    const selectedAnswer = selectedAnswers?.[index] ?? null
    const isCorrect = selectedAnswer === q.correctAnswer

    if (isCorrect) {
      correctAnswers += 1
    } else {
      incorrectAnswers += 1
    }

    return {
      index,
      question: q.question,
      options: q.options,
      selectedAnswer,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      isCorrect,
    }
  })

  const percentage =
    totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0

  return {
    totalQuestions,
    correctAnswers,
    incorrectAnswers,
    percentage,
    breakdown,
  }
}
