export function validateEmail(email: string): string | null {
  if (!email) {
    return "Email is required"
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address"
  }

  if (email.length > 254) {
    return "Email address is too long"
  }

  return null
}

export function validatePassword(password: string): string | null {
  if (!password) {
    return "Password is required"
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters long"
  }

  if (password.length > 128) {
    return "Password is too long"
  }

  // Check for at least one uppercase letter
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter"
  }

  // Check for at least one lowercase letter
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter"
  }

  // Check for at least one number
  if (!/\d/.test(password)) {
    return "Password must contain at least one number"
  }

  // Check for at least one special character
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return "Password must contain at least one special character"
  }

  return null
}

export function validateName(name: string, fieldName: string): string | null {
  if (!name) {
    return `${fieldName} is required`
  }

  if (name.trim().length < 2) {
    return `${fieldName} must be at least 2 characters long`
  }

  if (name.length > 50) {
    return `${fieldName} is too long`
  }

  // Check for valid characters (letters, spaces, hyphens, apostrophes)
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    return `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`
  }

  return null
}
