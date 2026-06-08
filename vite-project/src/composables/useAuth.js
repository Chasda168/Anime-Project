import { reactive, ref, computed } from 'vue'

const accounts = reactive([])
const loggedInUser = ref(null)
const authOpen = ref(false)
const authView = ref('login')
const authLoading = ref(false)
const authErrors = reactive({ name: '', email: '', password: '', confirm: '', terms: '' })
const authSuccessTitle = ref('')
const authSuccessMsg = ref('')
const showLoginPw = ref(false)
const showRegPw = ref(false)
const showRegConfPw = ref(false)
const loginForm = reactive({ email: '', password: '', remember: false })
const regForm = reactive({ name: '', email: '', password: '', confirm: '', terms: false })

const pwStrength = computed(() => {
  const p = regForm.password
  if (!p) return { pct: 0, color: 'var(--text3)', label: '' }
  let score = 0
  if (p.length >= 6) score++
  if (p.length >= 10) score++
  if (/[A-Z]/.test(p)) score++
  if (/[0-9]/.test(p)) score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  if (score <= 1) return { pct: 20, color: 'var(--red)', label: 'Weak' }
  if (score <= 2) return { pct: 40, color: 'var(--yellow)', label: 'Fair' }
  if (score <= 3) return { pct: 65, color: '#f59e0b', label: 'Good' }
  if (score <= 4) return { pct: 85, color: 'var(--green)', label: 'Strong' }
  return { pct: 100, color: '#059669', label: 'Very Strong' }
})

function clearAuthErrors() {
  authErrors.name = ''
  authErrors.email = ''
  authErrors.password = ''
  authErrors.confirm = ''
  authErrors.terms = ''
}

function openAuth(view) {
  authView.value = view || 'login'
  clearAuthErrors()
  authOpen.value = true
}

function handleRegister() {
  clearAuthErrors()
  let valid = true
  if (!regForm.name.trim()) { authErrors.name = 'Name is required'; valid = false }
  else if (regForm.name.trim().length < 2) { authErrors.name = 'Name must be at least 2 characters'; valid = false }
  if (!regForm.email.trim()) { authErrors.email = 'Email is required'; valid = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regForm.email)) { authErrors.email = 'Enter a valid email address'; valid = false }
  else if (accounts.find(a => a.email.toLowerCase() === regForm.email.toLowerCase())) { authErrors.email = 'An account with this email already exists'; valid = false }
  if (!regForm.password) { authErrors.password = 'Password is required'; valid = false }
  else if (regForm.password.length < 6) { authErrors.password = 'Password must be at least 6 characters'; valid = false }
  if (!regForm.confirm) { authErrors.confirm = 'Please confirm your password'; valid = false }
  else if (regForm.password !== regForm.confirm) { authErrors.confirm = 'Passwords do not match'; valid = false }
  if (!regForm.terms) { authErrors.terms = 'You must agree to the terms'; valid = false }
  if (!valid) return
  authLoading.value = true
  setTimeout(() => {
    const now = new Date()
    const newUser = {
      id: accounts.length + 1,
      name: regForm.name.trim(),
      email: regForm.email.trim().toLowerCase(),
      password: regForm.password,
      joined: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    }
    accounts.push(newUser)
    loggedInUser.value = { ...newUser }
    authLoading.value = false
    authSuccessTitle.value = 'Account Created!'
    authSuccessMsg.value = 'Welcome to Figure Vault, ' + newUser.name + '!'
    authView.value = 'success'
    regForm.name = ''
    regForm.email = ''
    regForm.password = ''
    regForm.confirm = ''
    regForm.terms = false
  }, 1200)
}

function handleLogin() {
  clearAuthErrors()
  let valid = true
  if (!loginForm.email.trim()) { authErrors.email = 'Email is required'; valid = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginForm.email)) { authErrors.email = 'Enter a valid email address'; valid = false }
  if (!loginForm.password) { authErrors.password = 'Password is required'; valid = false }
  if (!valid) return
  authLoading.value = true
  setTimeout(() => {
    const found = accounts.find(a => a.email.toLowerCase() === loginForm.email.trim().toLowerCase() && a.password === loginForm.password)
    authLoading.value = false
    if (found) {
      loggedInUser.value = { ...found }
      authSuccessTitle.value = 'Welcome Back!'
      authSuccessMsg.value = 'Signed in as ' + found.name
      authView.value = 'success'
      loginForm.email = ''
      loginForm.password = ''
    } else {
      const exists = accounts.find(a => a.email.toLowerCase() === loginForm.email.trim().toLowerCase())
      if (exists) authErrors.password = 'Incorrect password'
      else authErrors.email = 'No account found with this email'
    }
  }, 1000)
}

function socialLogin(provider) {
  authLoading.value = true
  setTimeout(() => {
    const existing = accounts.find(a => a.provider === provider)
    if (existing) {
      loggedInUser.value = { ...existing }
    } else {
      const now = new Date()
      const u = {
        id: accounts.length + 1,
        name: provider + ' User',
        email: provider.toLowerCase() + '.user@figurevault.com',
        password: '',
        provider,
        joined: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
      }
      accounts.push(u)
      loggedInUser.value = { ...u }
    }
    authLoading.value = false
    authSuccessTitle.value = 'Signed in with ' + provider
    authSuccessMsg.value = 'Welcome, ' + loggedInUser.value.name + '!'
    authView.value = 'success'
  }, 1000)
}

function logout() {
  loggedInUser.value = null
  authOpen.value = false
}

function saveProfile() {
  if (loggedInUser.value) {
    const idx = accounts.findIndex(a => a.id === loggedInUser.value.id)
    if (idx > -1) accounts[idx].name = loggedInUser.value.name
  }
}

export function useAuth() {
  return {
    accounts, loggedInUser, authOpen, authView, authLoading, authErrors,
    authSuccessTitle, authSuccessMsg, showLoginPw, showRegPw, showRegConfPw,
    loginForm, regForm, pwStrength,
    openAuth, clearAuthErrors, handleLogin, handleRegister, socialLogin, logout, saveProfile
  }
}