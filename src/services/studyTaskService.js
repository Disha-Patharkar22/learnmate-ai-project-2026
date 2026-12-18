import { supabase } from '../lib/supabaseClient'

const TABLE_NAME = 'study_tasks'

/**
 * Fetches all study tasks belonging to the authenticated user.
 */
export async function getStudyTasks(userId) {
  if (!userId) {
    return { data: [], error: new Error('Authenticated user ID is required.') }
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    return { data: [], error }
  }

  return { data: data ?? [], error: null }
}

/**
 * Inserts a new study task for the authenticated user.
 */
export async function createStudyTask(userId, { title, subject }) {
  if (!userId) {
    return { data: null, error: new Error('Authenticated user ID is required.') }
  }

  const trimmedTitle = typeof title === 'string' ? title.trim() : ''
  if (!trimmedTitle) {
    return { data: null, error: new Error('Please enter a study task.') }
  }

  const payload = {
    user_id: userId,
    task_title: trimmedTitle,
    subject: typeof subject === 'string' && subject.trim() ? subject.trim() : null,
    completed: false,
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

/**
 * Updates the completion status of an existing study task owned by the user.
 */
export async function updateStudyTaskStatus(taskId, userId, completed) {
  if (!userId || !taskId) {
    return { data: null, error: new Error('Task ID and user ID are required.') }
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({ completed: Boolean(completed) })
    .eq('id', taskId)
    .eq('user_id', userId)
    .select()
    .single()

  if (error) {
    return { data: null, error }
  }

  return { data, error: null }
}

/**
 * Deletes a study task owned by the authenticated user.
 */
export async function deleteStudyTask(taskId, userId) {
  if (!userId || !taskId) {
    return { error: new Error('Task ID and user ID are required.') }
  }

  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('id', taskId)
    .eq('user_id', userId)

  return { error: error || null }
}
