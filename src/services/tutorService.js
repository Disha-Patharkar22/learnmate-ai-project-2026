/**
 * Sends a student's concept question to the secure /api/gemini backend endpoint.
 */
export async function askConceptTutor({
  subject,
  question,
  learningStyle,
  educationLevel,
  classOrYear,
  previousInteractionId,
}) {
  const response = await fetch('/api/gemini', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      subject,
      question,
      learningStyle,
      educationLevel,
      classOrYear,
      previousInteractionId: previousInteractionId || undefined,
    }),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.error ||
        `Unable to reach AI Concept Tutor (HTTP ${response.status}). Please try again.`
    )
  }

  if (!data?.answer) {
    throw new Error('Received an empty response from the AI Concept Tutor.')
  }

  return data
}
