const GEMINI_INTERACTIONS_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/interactions'
const DEFAULT_MODEL = 'gemini-3.5-flash-lite'
const MAX_QUESTION_LENGTH = 2000
const ALLOWED_DIFFICULTIES = new Set(['Easy', 'Medium', 'Hard'])
const ALLOWED_QUIZ_COUNTS = new Set([5, 10])

const LEARNING_STYLE_GUIDANCE = {
  Visual:
    'Use clear mental imagery, step-by-step spatial descriptions, structured comparisons, and ASCII/text flow diagrams when helpful.',
  Reading:
    'Provide well-structured definitions, concise explanatory paragraphs, key takeaways, and clear summary bullet points.',
  Practice:
    'Focus on worked step-by-step examples, practical problem-solving tips, and a short practice check question at the end.',
  Interactive:
    'Use an encouraging conversational tone, relatable everyday analogies, intuitive steps, and a thought-provoking follow-up question.',
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body
  }
  if (typeof req.body === 'string') {
    return req.body ? JSON.parse(req.body) : {}
  }

  const chunks = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  return raw ? JSON.parse(raw) : {}
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

function buildSystemInstruction({
  subject,
  learningStyle,
  educationLevel,
  classOrYear,
}) {
  const styleRule =
    LEARNING_STYLE_GUIDANCE[learningStyle] ||
    LEARNING_STYLE_GUIDANCE.Interactive

  const learnerContext = [educationLevel, classOrYear]
    .filter(Boolean)
    .join(' — ')

  return [
    'You are LearnMate AI, a patient, encouraging, and accurate personal AI Concept Tutor for students.',
    learnerContext
      ? `Learner level: ${learnerContext}. Adjust vocabulary and depth appropriately.`
      : 'Keep explanations beginner-friendly, clear, and accessible.',
    `Subject focus: ${subject}.`,
    `Preferred learning style (${learningStyle}): ${styleRule}`,
    'Format every response neatly using short Markdown headings (###), bullet points, and at least one concrete example.',
    'Keep the explanation focused, accurate, and easy to read.',
  ].join('\n')
}

function buildQuizInstructions({
  subject,
  topic,
  difficulty,
  questionCount,
  educationLevel,
  classOrYear,
}) {
  const learnerContext = [educationLevel, classOrYear]
    .filter(Boolean)
    .join(' — ')

  return {
    systemInstruction: [
      'You are LearnMate AI, an educational assessment generator.',
      learnerContext
        ? `Target learner level: ${learnerContext}.`
        : 'Keep questions clear, accurate, and student-friendly.',
      'Return ONLY valid JSON with no markdown code fences, no extra prose, and no trailing commentary.',
      'The JSON object must have a single top-level key "questions" containing an array of multiple-choice objects.',
      'Each item in "questions" must have:',
      '- "question": string (clear question text)',
      '- "options": array of exactly 4 distinct string choices',
      '- "correctAnswer": string that matches one of the 4 strings in "options" verbatim',
      '- "explanation": string (brief 1-2 sentence explanation of why the answer is right)',
    ].join('\n'),
    input: [
      `Generate exactly ${questionCount} multiple-choice questions.`,
      `Subject: ${subject}`,
      `Topic: ${topic}`,
      `Difficulty: ${difficulty}`,
    ].join('\n'),
  }
}

function extractInteractionText(data) {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim()
  }

  if (Array.isArray(data?.steps)) {
    const stepTexts = []
    for (const step of data.steps) {
      if (step?.type !== 'model_output') continue

      if (typeof step.text === 'string' && step.text.trim()) {
        stepTexts.push(step.text.trim())
        continue
      }

      if (Array.isArray(step.content)) {
        const partTexts = step.content
          .filter(
            (part) =>
              (part?.type === 'text' || part?.type == null) &&
              typeof part?.text === 'string' &&
              part.text.trim()
          )
          .map((part) => part.text.trim())

        if (partTexts.length > 0) {
          stepTexts.push(partTexts.join('\n'))
        }
      }
    }

    if (stepTexts.length > 0) {
      return stepTexts.join('\n\n')
    }
  }

  if (Array.isArray(data?.outputs)) {
    const textParts = data.outputs
      .filter((output) => typeof output?.text === 'string' && output.text.trim())
      .map((output) => output.text.trim())

    if (textParts.length > 0) {
      return textParts.join('\n\n')
    }
  }

  return ''
}

function parseAndValidateQuiz(rawText, expectedCount) {
  let cleaned = rawText.trim()
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim()
  }

  const firstBrace = cleaned.indexOf('{')
  const lastBrace = cleaned.lastIndexOf('}')
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1)
  }

  let parsed
  try {
    parsed = JSON.parse(cleaned)
  } catch {
    return null
  }

  if (!Array.isArray(parsed?.questions)) {
    return null
  }

  const validated = []
  for (const item of parsed.questions) {
    const questionText =
      typeof item?.question === 'string' ? item.question.trim() : ''
    const explanationText =
      typeof item?.explanation === 'string' ? item.explanation.trim() : ''
    const rawOptions = Array.isArray(item?.options)
      ? item.options
          .map((opt) => (typeof opt === 'string' ? opt.trim() : ''))
          .filter(Boolean)
      : []

    // Ensure 4 unique non-empty options
    const uniqueOptions = [...new Set(rawOptions)]
    if (!questionText || !explanationText || uniqueOptions.length !== 4) {
      continue
    }

    let correctAnswer =
      typeof item?.correctAnswer === 'string' ? item.correctAnswer.trim() : ''

    if (!uniqueOptions.includes(correctAnswer)) {
      const ciMatch = uniqueOptions.find(
        (opt) => opt.toLowerCase() === correctAnswer.toLowerCase()
      )
      if (ciMatch) {
        correctAnswer = ciMatch
      } else {
        continue
      }
    }

    validated.push({
      question: questionText,
      options: uniqueOptions,
      correctAnswer,
      explanation: explanationText,
    })

    if (validated.length === expectedCount) {
      break
    }
  }

  if (validated.length < expectedCount) {
    return null
  }

  return validated
}

async function callGeminiInteractions({ apiKey, model, payload }) {
  const geminiRes = await fetch(GEMINI_INTERACTIONS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({ model, ...payload }),
  })

  const data = await geminiRes.json().catch(() => null)
  return { geminiRes, data }
}

function handleUpstreamError(res, geminiRes, data) {
  const upstreamStatus = geminiRes.status
  const message =
    upstreamStatus === 429
      ? 'The AI service is receiving too many requests right now. Please wait a moment and try again.'
      : upstreamStatus === 401 || upstreamStatus === 403
        ? 'The server Gemini API key was rejected. Please verify GEMINI_API_KEY configuration.'
        : data?.error?.message ||
          'Unable to reach the AI service right now. Please try again.'

  return sendJson(res, upstreamStatus >= 500 ? 502 : upstreamStatus, {
    error: message,
  })
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return sendJson(res, 405, {
      error: 'Method not allowed. Please send a POST request.',
    })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return sendJson(res, 500, {
      error:
        'AI service is not configured yet. Please add GEMINI_API_KEY to your server environment variables.',
    })
  }

  let body
  try {
    body = await readJsonBody(req)
  } catch {
    return sendJson(res, 400, {
      error: 'Invalid JSON request body.',
    })
  }

  const mode = body.mode === 'quiz' ? 'quiz' : 'tutor'
  const subject =
    typeof body.subject === 'string' && body.subject.trim()
      ? body.subject.trim()
      : 'General Study'
  const educationLevel =
    typeof body.educationLevel === 'string' ? body.educationLevel.trim() : ''
  const classOrYear =
    typeof body.classOrYear === 'string' ? body.classOrYear.trim() : ''
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL

  if (mode === 'quiz') {
    const topic = typeof body.topic === 'string' ? body.topic.trim() : ''
    const difficulty = ALLOWED_DIFFICULTIES.has(body.difficulty)
      ? body.difficulty
      : 'Medium'
    const requestedCount = Number(body.questionCount)
    const questionCount = ALLOWED_QUIZ_COUNTS.has(requestedCount)
      ? requestedCount
      : 5

    if (!topic) {
      return sendJson(res, 400, {
        error: 'Please enter a topic before generating a quiz.',
      })
    }

    if (topic.length > 200) {
      return sendJson(res, 400, {
        error: 'Topic is too long. Please keep it under 200 characters.',
      })
    }

    const { systemInstruction, input } = buildQuizInstructions({
      subject,
      topic,
      difficulty,
      questionCount,
      educationLevel,
      classOrYear,
    })

    try {
      const { geminiRes, data } = await callGeminiInteractions({
        apiKey,
        model,
        payload: {
          system_instruction: systemInstruction,
          input,
          store: false,
          generation_config: {
            temperature: 0.4,
            max_output_tokens: 3200,
          },
        },
      })

      if (!geminiRes.ok) {
        return handleUpstreamError(res, geminiRes, data)
      }

      const rawText = extractInteractionText(data)
      const questions = parseAndValidateQuiz(rawText, questionCount)

      if (!questions) {
        return sendJson(res, 502, {
          error:
            'The AI returned an invalid quiz format. Please try generating the quiz again.',
        })
      }

      return sendJson(res, 200, {
        quiz: {
          subject,
          topic,
          difficulty,
          questionCount: questions.length,
          questions,
        },
      })
    } catch {
      return sendJson(res, 502, {
        error:
          'Network error while generating your quiz. Please try again shortly.',
      })
    }
  }

  // Default: AI Concept Tutor mode
  const question = typeof body.question === 'string' ? body.question.trim() : ''
  const learningStyle =
    typeof body.learningStyle === 'string' && body.learningStyle.trim()
      ? body.learningStyle.trim()
      : 'Interactive'
  const previousInteractionId =
    typeof body.previousInteractionId === 'string' &&
    body.previousInteractionId.trim()
      ? body.previousInteractionId.trim()
      : ''

  if (!question) {
    return sendJson(res, 400, {
      error: 'Please enter a concept or question before submitting.',
    })
  }

  if (question.length > MAX_QUESTION_LENGTH) {
    return sendJson(res, 400, {
      error: `Question is too long. Please keep it under ${MAX_QUESTION_LENGTH} characters.`,
    })
  }

  const tutorPayload = {
    input: `Subject: ${subject}\nQuestion: ${question}`,
    generation_config: {
      temperature: 0.6,
      max_output_tokens: 1200,
    },
  }

  if (previousInteractionId) {
    tutorPayload.previous_interaction_id = previousInteractionId
  } else {
    tutorPayload.system_instruction = buildSystemInstruction({
      subject,
      learningStyle,
      educationLevel,
      classOrYear,
    })
  }

  try {
    const { geminiRes, data } = await callGeminiInteractions({
      apiKey,
      model,
      payload: tutorPayload,
    })

    if (!geminiRes.ok) {
      return handleUpstreamError(res, geminiRes, data)
    }

    const answer = extractInteractionText(data)

    if (!answer) {
      return sendJson(res, 502, {
        error:
          'The AI tutor could not generate a response for that prompt. Please try rephrasing your question.',
      })
    }

    return sendJson(res, 200, {
      answer,
      subject,
      learningStyle,
      interactionId: data?.id || null,
    })
  } catch {
    return sendJson(res, 502, {
      error:
        'Network error while contacting the AI service. Please try again shortly.',
    })
  }
}
