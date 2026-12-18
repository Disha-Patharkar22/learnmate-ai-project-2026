import { supabase } from '../lib/supabaseClient'

const TABLE_NAME = 'student_profiles'

/**
 * Fetches the onboarding profile for the given authenticated user UUID.
 */
export async function getStudentProfile(userId) {
  if (!userId) {
    return { data: null, error: new Error('Authenticated user ID is required.') }
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) {
    return { data: null, error }
  }

  return { data, error: null }
}

/**
 * Creates the initial onboarding profile for the given authenticated user UUID.
 */
export async function createStudentProfile(userId, profileInput) {
  if (!userId) {
    return { data: null, error: new Error('Authenticated user ID is required.') }
  }

  const payload = {
    user_id: userId,
    full_name: profileInput.fullName.trim(),
    education_level: profileInput.educationLevel,
    class_or_year: profileInput.classOrYear.trim(),
    institution_name: profileInput.institutionName.trim() || null,
    subjects_of_interest: profileInput.subjectsOfInterest,
    primary_learning_goal: profileInput.primaryLearningGoal.trim(),
    daily_study_time: profileInput.dailyStudyTime,
    preferred_learning_style: profileInput.preferredLearningStyle,
    onboarding_completed: true,
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert(payload)
    .select()
    .single()

  if (error) {
    return { data: null, error }
  }

  return { data, error: null }
}
