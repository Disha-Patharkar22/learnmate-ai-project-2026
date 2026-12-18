import { useContext } from 'react'
import { ProfileContext } from '../context/profileContextObject'

/**
 * Accesses the authenticated learner's profile and onboarding status.
 */
export function useStudentProfile() {
  const context = useContext(ProfileContext)
  if (!context) {
    throw new Error('useStudentProfile must be used within a ProfileProvider')
  }
  return context
}
