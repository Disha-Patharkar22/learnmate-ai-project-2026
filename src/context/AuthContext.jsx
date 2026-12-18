import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { AuthContext } from './authContextObject'

const REMEMBER_ME_KEY = 'learnmate_remember_me'
const ACTIVE_TAB_KEY = 'learnmate_session_active'

// Capture initial URL callback parameters synchronously on module load before
// GoTrueClient._initialize() asynchronously clears window.location.hash.
let initialCallback = readAuthCallbackParams()
let pendingCallbackExchange = null

/**
 * Parses URL search and hash parameters safely without logging sensitive tokens.
 */
function readAuthCallbackParams() {
  if (typeof window === 'undefined') {
    return {}
  }

  const searchParams = new URLSearchParams(window.location.search)
  const rawHash = window.location.hash.startsWith('#')
    ? window.location.hash.slice(1)
    : window.location.hash
  const hashParams = new URLSearchParams(rawHash)

  const getParam = (key) => searchParams.get(key) || hashParams.get(key)

  const error = getParam('error')
  const errorCode = getParam('error_code')
  const errorDescription = getParam('error_description')
  const type = getParam('type')
  const code = searchParams.get('code')
  const tokenHash = searchParams.get('token_hash')
  const hasAccessToken = Boolean(hashParams.get('access_token'))

  return {
    error,
    errorCode,
    errorDescription,
    type,
    code,
    tokenHash,
    hasAccessToken,
    isRecoveryCallback:
      type === 'recovery' ||
      (Boolean(code) && window.location.pathname === '/reset-password'),
    hasCallbackParams: Boolean(
      error || errorCode || code || tokenHash || hasAccessToken
    ),
  }
}

/**
 * Formats an expired/invalid recovery link error into a user-friendly message.
 */
function formatRecoveryLinkError({ errorCode, errorDescription, fallback }) {
  if (
    errorCode === 'otp_expired' ||
    /expired|invalid/i.test(errorDescription || '')
  ) {
    return 'This password reset link is invalid or has expired. Please request a new password reset link.'
  }
  return (
    errorDescription ||
    fallback ||
    'Unable to verify this password reset link. Please request a new one.'
  )
}

/**
 * Strips auth callback parameters from the browser URL without reloading.
 */
function cleanAuthUrlParams() {
  if (typeof window === 'undefined') return
  const cleanUrl = `${window.location.origin}${window.location.pathname}`
  window.history.replaceState(window.history.state, '', cleanUrl)
}

/**
 * Provides Supabase authentication state and auth actions to the app.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false)
  const [recoveryStatus, setRecoveryStatus] = useState('idle')
  const [recoveryError, setRecoveryError] = useState('')

  useEffect(() => {
    let isMounted = true
    const currentParams = readAuthCallbackParams()
    const callback = currentParams.hasCallbackParams
      ? currentParams
      : initialCallback

    async function initSession() {
      try {
        if (callback.error || callback.errorCode || callback.errorDescription) {
          const message = formatRecoveryLinkError(callback)
          if (!isMounted) return
          setRecoveryStatus('error')
          setRecoveryError(message)
          setError(message)
          cleanAuthUrlParams()
          setLoading(false)
          return
        }

        if (callback.isRecoveryCallback) {
          setRecoveryStatus('verifying')
          setRecoveryError('')
        }

        // Wait for GoTrueClient's internal URL detection & initialization first.
        const initResult = supabase.auth.initializePromise
          ? await supabase.auth.initializePromise.catch((err) => ({ error: err }))
          : null

        if (!isMounted) return

        if (initResult?.error && callback.isRecoveryCallback) {
          const initErr = initResult.error
          const message = formatRecoveryLinkError({
            errorCode: initErr.code,
            errorDescription: initErr.message,
            fallback: initErr.message,
          })
          setRecoveryStatus('error')
          setRecoveryError(message)
          setError(message)
          cleanAuthUrlParams()
          setSession(null)
          setUser(null)
          setLoading(false)
          return
        }

        const { data, error: sessionError } = await supabase.auth.getSession()
        if (!isMounted) return

        if (sessionError) {
          setError(sessionError.message)
          if (callback.isRecoveryCallback) {
            setRecoveryStatus('error')
            setRecoveryError(
              formatRecoveryLinkError({ fallback: sessionError.message })
            )
          }
          setSession(null)
          setUser(null)
          setLoading(false)
          return
        }

        let activeSession = data.session ?? null

        // Handle email templates using token_hash query parameters (single-flight for StrictMode).
        if (callback.tokenHash && callback.type === 'recovery') {
          if (!pendingCallbackExchange) {
            pendingCallbackExchange = supabase.auth
              .verifyOtp({
                token_hash: callback.tokenHash,
                type: 'recovery',
              })
              .finally(() => {
                cleanAuthUrlParams()
              })
          }

          const { data: verifyData, error: verifyError } =
            await pendingCallbackExchange

          if (!isMounted) return

          if (verifyError) {
            const message = formatRecoveryLinkError({
              errorCode: verifyError.code,
              fallback: verifyError.message,
            })
            setRecoveryStatus('error')
            setRecoveryError(message)
            setError(message)
            setLoading(false)
            return
          }

          activeSession = verifyData.session ?? null
        }

        // Handle PKCE ?code=... callbacks if not already exchanged during init (single-flight).
        if (!activeSession && callback.code) {
          if (!pendingCallbackExchange) {
            pendingCallbackExchange = supabase.auth
              .exchangeCodeForSession(callback.code)
              .finally(() => {
                cleanAuthUrlParams()
              })
          }

          const { data: exchangeData, error: exchangeError } =
            await pendingCallbackExchange

          if (!isMounted) return

          if (exchangeError) {
            const message = formatRecoveryLinkError({
              errorCode: exchangeError.code,
              fallback: exchangeError.message,
            })
            setRecoveryStatus('error')
            setRecoveryError(message)
            setError(message)
            setLoading(false)
            return
          }

          activeSession = exchangeData.session ?? null
        }

        const rememberMePref = localStorage.getItem(REMEMBER_ME_KEY)
        const hasActiveTabSession = sessionStorage.getItem(ACTIVE_TAB_KEY)

        // Only apply "Remember me = false" auto-signout to normal restored
        // sessions — never sign out an incoming recovery or URL callback session.
        if (
          activeSession &&
          !callback.hasCallbackParams &&
          !callback.isRecoveryCallback &&
          rememberMePref === 'false' &&
          !hasActiveTabSession
        ) {
          await supabase.auth.signOut()
          if (!isMounted) return
          localStorage.removeItem(REMEMBER_ME_KEY)
          setSession(null)
          setUser(null)
          setLoading(false)
          return
        }

        if (activeSession) {
          localStorage.setItem(REMEMBER_ME_KEY, rememberMePref || 'true')
          sessionStorage.setItem(ACTIVE_TAB_KEY, 'true')

          if (callback.isRecoveryCallback) {
            setIsPasswordRecovery(true)
            setRecoveryStatus('ready')
            setRecoveryError('')
          }
        } else if (callback.isRecoveryCallback) {
          setRecoveryStatus('error')
          setRecoveryError(
            'This password reset link is invalid or has expired. Please request a new password reset link.'
          )
        }

        setSession(activeSession)
        setUser(activeSession?.user ?? null)
      } catch (err) {
        if (isMounted) {
          const message =
            err.message || 'Failed to verify authentication session.'
          setError(message)
          if (callback.isRecoveryCallback) {
            setRecoveryStatus('error')
            setRecoveryError(formatRecoveryLinkError({ fallback: message }))
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    initSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return

      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true)
        setRecoveryStatus('ready')
        setRecoveryError('')
        sessionStorage.setItem(ACTIVE_TAB_KEY, 'true')
      } else if (event === 'SIGNED_OUT') {
        setIsPasswordRecovery(false)
        setRecoveryStatus('idle')
        sessionStorage.removeItem(ACTIVE_TAB_KEY)
      } else if (nextSession) {
        sessionStorage.setItem(ACTIVE_TAB_KEY, 'true')
      }

      setSession(nextSession ?? null)
      setUser(nextSession?.user ?? null)
      if (event !== 'INITIAL_SESSION') {
        setLoading(false)
      }
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  const signup = useCallback(async ({ fullName, email, password }) => {
    setError(null)
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    })

    if (signUpError) {
      setError(signUpError.message)
      return { data: null, error: signUpError }
    }

    if (data.session) {
      localStorage.setItem(REMEMBER_ME_KEY, 'true')
      sessionStorage.setItem(ACTIVE_TAB_KEY, 'true')
    }

    return { data, error: null }
  }, [])

  const login = useCallback(async ({ email, password, rememberMe = true }) => {
    setError(null)
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (signInError) {
      setError(signInError.message)
      return { data: null, error: signInError }
    }

    localStorage.setItem(REMEMBER_ME_KEY, rememberMe ? 'true' : 'false')
    sessionStorage.setItem(ACTIVE_TAB_KEY, 'true')

    return { data, error: null }
  }, [])

  const logout = useCallback(async () => {
    setError(null)
    const { error: signOutError } = await supabase.auth.signOut()

    localStorage.removeItem(REMEMBER_ME_KEY)
    sessionStorage.removeItem(ACTIVE_TAB_KEY)

    if (signOutError) {
      setError(signOutError.message)
      return { error: signOutError }
    }

    setSession(null)
    setUser(null)
    setIsPasswordRecovery(false)
    setRecoveryStatus('idle')
    initialCallback = {}
    pendingCallbackExchange = null
    return { error: null }
  }, [])

  const resetPassword = useCallback(async (email) => {
    setError(null)
    setRecoveryError('')
    setRecoveryStatus('idle')
    initialCallback = {}
    pendingCallbackExchange = null
    const { data, error: resetError } =
      await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      })

    if (resetError) {
      setError(resetError.message)
      return { data: null, error: resetError }
    }

    return { data, error: null }
  }, [])

  const updatePassword = useCallback(async (newPassword) => {
    setError(null)

    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession()

    if (sessionError || !sessionData?.session) {
      const missingError = new Error(
        'Your password reset session is missing or has expired. Please request a new password reset link.'
      )
      setError(missingError.message)
      return { data: null, error: missingError }
    }

    const { data, error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    })

    if (updateError) {
      setError(updateError.message)
      return { data: null, error: updateError }
    }

    setIsPasswordRecovery(false)
    setRecoveryStatus('idle')
    setRecoveryError('')
    initialCallback = {}
    pendingCallbackExchange = null
    return { data, error: null }
  }, [])

  const value = {
    user,
    session,
    loading,
    error,
    isAuthenticated: Boolean(user && session),
    isPasswordRecovery,
    recoveryStatus,
    recoveryError,
    clearError,
    signup,
    login,
    logout,
    resetPassword,
    updatePassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
