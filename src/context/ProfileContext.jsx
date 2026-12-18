import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getStudentProfile } from '../services/profileService'
import { ProfileContext } from './profileContextObject'

/**
 * Loads and caches the authenticated learner's onboarding profile.
 */
export function ProfileProvider({ children }) {
  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const userId = user?.id ?? null

  const [profile, setProfile] = useState(null)
  const [loadedUserId, setLoadedUserId] = useState(null)
  const [fetchingUserId, setFetchingUserId] = useState(null)
  const [profileError, setProfileError] = useState('')

  const loadProfile = useCallback(async (targetUserId) => {
    setFetchingUserId(targetUserId)
    setProfileError('')

    const { data, error } = await getStudentProfile(targetUserId)

    if (error) {
      setProfileError(
        error.message || 'Unable to load your learner profile right now.'
      )
      setProfile(null)
    } else {
      setProfile(data ?? null)
    }

    setLoadedUserId(targetUserId)
    setFetchingUserId(null)
  }, [])

  useEffect(() => {
    if (authLoading || !isAuthenticated || !userId) return

    let isMounted = true

    async function fetchForUser() {
      const { data, error } = await getStudentProfile(userId)
      if (!isMounted) return

      if (error) {
        setProfileError(
          error.message || 'Unable to load your learner profile right now.'
        )
        setProfile(null)
      } else {
        setProfileError('')
        setProfile(data ?? null)
      }

      setLoadedUserId(userId)
    }

    fetchForUser()

    return () => {
      isMounted = false
    }
  }, [authLoading, isAuthenticated, userId])

  const refreshProfile = useCallback(async () => {
    if (!userId) return
    await loadProfile(userId)
  }, [loadProfile, userId])

  const saveProfileLocally = useCallback(
    (savedProfile) => {
      setProfile(savedProfile)
      setLoadedUserId(savedProfile?.user_id || userId)
      setProfileError('')
    },
    [userId]
  )

  const hasCurrentUserResult = Boolean(
    isAuthenticated && userId && loadedUserId === userId
  )
  const activeProfile = hasCurrentUserResult ? profile : null
  const activeError = hasCurrentUserResult ? profileError : ''
  const profileLoading =
    authLoading ||
    (Boolean(isAuthenticated && userId) &&
      (fetchingUserId === userId || loadedUserId !== userId))

  const value = {
    profile: activeProfile,
    profileLoading,
    profileError: activeError,
    hasCompletedOnboarding: Boolean(activeProfile?.onboarding_completed),
    refreshProfile,
    saveProfileLocally,
  }

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  )
}
