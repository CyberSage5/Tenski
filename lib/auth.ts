export interface User {
  id: string
  name: string
  email: string
  avatar: string
  tier: "free" | "pro" | "team"
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null

  const userStr = localStorage.getItem("tenski_user")
  if (!userStr) return null

  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("tenski_token")
}

export function logout() {
  if (typeof window === "undefined") return
  localStorage.removeItem("tenski_token")
  localStorage.removeItem("tenski_user")
  window.location.href = "/"
}

export function isAuthenticated(): boolean {
  return !!getToken()
}
