const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validates whether the provided string is a properly formatted email address.
 */
export function isValidEmail(email) {
  return EMAIL_REGEX.test(email.trim())
}

/**
 * Validates registration form fields before calling Supabase signUp.
 */
export function validateSignupForm({
  fullName,
  email,
  password,
  confirmPassword,
}) {
  if (!fullName.trim()) {
    return 'Please enter your full name.'
  }
  if (fullName.trim().length < 2) {
    return 'Full name must be at least 2 characters.'
  }
  if (!email.trim()) {
    return 'Please enter your email address.'
  }
  if (!isValidEmail(email)) {
    return 'Please enter a valid email address.'
  }
  if (!password) {
    return 'Please enter a password.'
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.'
  }
  if (!confirmPassword) {
    return 'Please confirm your password.'
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.'
  }
  return ''
}

/**
 * Validates login form fields before calling Supabase signInWithPassword.
 */
export function validateLoginForm({ email, password }) {
  if (!email.trim()) {
    return 'Please enter your email address.'
  }
  if (!isValidEmail(email)) {
    return 'Please enter a valid email address.'
  }
  if (!password) {
    return 'Please enter your password.'
  }
  return ''
}

/**
 * Validates new password fields for completing a password reset.
 */
export function validateNewPasswordForm({ password, confirmPassword }) {
  if (!password) {
    return 'Please enter a new password.'
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.'
  }
  if (!confirmPassword) {
    return 'Please confirm your new password.'
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.'
  }
  return ''
}
