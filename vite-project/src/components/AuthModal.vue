<template>
  <div class="auth-ov" :class="{ open: authOpen }" @click.self="authOpen = false">
    <div class="auth-box">
      <button class="auth-x" @click="authOpen = false">
        <i class="bi bi-x-lg"></i>
      </button>

      <template v-if="authView !== 'success' && authView !== 'profile'">
        <div class="auth-top">
          <div class="auth-logo"><i class="bi bi-box-seam-fill"></i></div>
          <div class="auth-heading">Join Figure Vault</div>
          <div class="auth-sub">
            {{ authView === 'login' ? 'Sign in to your account' : 'Create your collector account' }}
          </div>
        </div>

        <div class="auth-tabs">
          <button class="auth-tab" :class="{ active: authView === 'login' }" @click="authView = 'login'; clearAuthErrors()">Sign In</button>
          <button class="auth-tab" :class="{ active: authView === 'register' }" @click="authView = 'register'; clearAuthErrors()">Create Account</button>
        </div>

        <div class="auth-body">
          <!-- LOGIN -->
          <div class="auth-form" :class="{ active: authView === 'login' }">
            <form @submit.prevent="handleLogin">
              <div class="fg">
                <label class="fg-label">Email Address</label>
                <input class="fg-input" :class="{ err: authErrors.email }" type="email" v-model="loginForm.email" placeholder="you@example.com">
                <div class="fg-err" v-if="authErrors.email"><i class="bi bi-exclamation-circle-fill"></i> {{ authErrors.email }}</div>
              </div>
              <div class="fg">
                <label class="fg-label">Password</label>
                <div class="fg-pw">
                  <input class="fg-input" :class="{ err: authErrors.password }" :type="showLoginPw ? 'text' : 'password'" v-model="loginForm.password" placeholder="Enter your password">
                  <button type="button" class="fg-pw-toggle" @click="showLoginPw = !showLoginPw"><i :class="showLoginPw ? 'bi bi-eye-slash' : 'bi bi-eye'"></i></button>
                </div>
                <div class="fg-err" v-if="authErrors.password"><i class="bi bi-exclamation-circle-fill"></i> {{ authErrors.password }}</div>
              </div>
              <div class="fg-row">
                <label class="fg-check"><input type="checkbox" v-model="loginForm.remember"> Remember me</label>
                <button type="button" class="fg-link" @click="showToast('Password reset link sent!', 'bi bi-envelope', 'var(--indigo)')">Forgot password?</button>
              </div>
              <button type="submit" class="auth-submit" :disabled="authLoading">
                <div class="spinner" v-if="authLoading"></div>
                <template v-else><i class="bi bi-box-arrow-in-right"></i> Sign In</template>
              </button>
            </form>
            <div class="auth-divider">or continue with</div>
            <div class="auth-social">
              <button class="auth-sb" @click="socialLogin('Google')"><i class="bi bi-google"></i> Google</button>
              <button class="auth-sb" @click="socialLogin('Discord')"><i class="bi bi-discord"></i> Discord</button>
            </div>
            <div class="auth-switch">Don't have an account? <button @click="authView = 'register'; clearAuthErrors()">Create one</button></div>
          </div>

          <!-- REGISTER -->
          <div class="auth-form" :class="{ active: authView === 'register' }">
            <form @submit.prevent="handleRegister">
              <div class="fg">
                <label class="fg-label">Full Name</label>
                <input class="fg-input" :class="{ err: authErrors.name }" type="text" v-model="regForm.name" placeholder="Your full name">
                <div class="fg-err" v-if="authErrors.name"><i class="bi bi-exclamation-circle-fill"></i> {{ authErrors.name }}</div>
              </div>
              <div class="fg">
                <label class="fg-label">Email Address</label>
                <input class="fg-input" :class="{ err: authErrors.email }" type="email" v-model="regForm.email" placeholder="you@example.com">
                <div class="fg-err" v-if="authErrors.email"><i class="bi bi-exclamation-circle-fill"></i> {{ authErrors.email }}</div>
              </div>
              <div class="fg">
                <label class="fg-label">Password</label>
                <div class="fg-pw">
                  <input class="fg-input" :class="{ err: authErrors.password }" :type="showRegPw ? 'text' : 'password'" v-model="regForm.password" placeholder="Min. 6 characters">
                  <button type="button" class="fg-pw-toggle" @click="showRegPw = !showRegPw"><i :class="showRegPw ? 'bi bi-eye-slash' : 'bi bi-eye'"></i></button>
                </div>
                <div class="fg-err" v-if="authErrors.password"><i class="bi bi-exclamation-circle-fill"></i> {{ authErrors.password }}</div>
                <div v-if="regForm.password" style="margin-top:8px;">
                  <div style="height:3px;background:var(--bg3);border-radius:2px;overflow:hidden;">
                    <div :style="{ width: pwStrength.pct + '%', height: '100%', borderRadius: '2px', background: pwStrength.color, transition: 'all .3s' }"></div>
                  </div>
                  <div style="font-size:.65rem;margin-top:3px;" :style="{ color: pwStrength.color }">{{ pwStrength.label }}</div>
                </div>
              </div>
              <div class="fg">
                <label class="fg-label">Confirm Password</label>
                <div class="fg-pw">
                  <input class="fg-input" :class="{ err: authErrors.confirm }" :type="showRegConfPw ? 'text' : 'password'" v-model="regForm.confirm" placeholder="Re-enter your password">
                  <button type="button" class="fg-pw-toggle" @click="showRegConfPw = !showRegConfPw"><i :class="showRegConfPw ? 'bi bi-eye-slash' : 'bi bi-eye'"></i></button>
                </div>
                <div class="fg-err" v-if="authErrors.confirm"><i class="bi bi-exclamation-circle-fill"></i> {{ authErrors.confirm }}</div>
              </div>
              <div class="fg-row" style="justify-content:flex-start;">
                <label class="fg-check">
                  <input type="checkbox" v-model="regForm.terms">
                  I agree to the <button type="button" class="fg-link" style="padding:0;">Terms</button> and <button type="button" class="fg-link" style="padding:0;">Privacy Policy</button>
                </label>
              </div>
              <div class="fg-err" v-if="authErrors.terms" style="margin-top:-10px;margin-bottom:14px;"><i class="bi bi-exclamation-circle-fill"></i> {{ authErrors.terms }}</div>
              <button type="submit" class="auth-submit" :disabled="authLoading">
                <div class="spinner" v-if="authLoading"></div>
                <template v-else><i class="bi bi-person-plus"></i> Create Account</template>
              </button>
            </form>
            <div class="auth-divider">or sign up with</div>
            <div class="auth-social">
              <button class="auth-sb" @click="socialLogin('Google')"><i class="bi bi-google"></i> Google</button>
              <button class="auth-sb" @click="socialLogin('Discord')"><i class="bi bi-discord"></i> Discord</button>
            </div>
            <div class="auth-switch">Already have an account? <button @click="authView = 'login'; clearAuthErrors()">Sign in</button></div>
          </div>
        </div>
      </template>

      <!-- SUCCESS -->
      <div class="auth-success" :class="{ active: authView === 'success' }">
        <div class="auth-success-ico"><i class="bi bi-check-lg"></i></div>
        <h3>{{ authSuccessTitle }}</h3>
        <p>{{ authSuccessMsg }}</p>
        <button class="auth-submit" @click="authOpen = false" style="display:inline-flex;"><i class="bi bi-arrow-right"></i> Continue Shopping</button>
      </div>

      <!-- PROFILE -->
      <div class="auth-form" :class="{ active: authView === 'profile' }" v-if="authView === 'profile' && loggedInUser">
        <div class="auth-top">
          <div class="auth-logo"><i class="bi bi-person-fill"></i></div>
          <div class="auth-heading">My Account</div>
          <div class="auth-sub">Manage your collector profile</div>
        </div>
        <div class="auth-body">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">
            <div style="background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:16px;text-align:center;">
              <div style="font-size:1.3rem;font-weight:800;color:var(--indigo);">{{ cartCount }}</div>
              <div style="font-size:.68rem;color:var(--text3);text-transform:uppercase;letter-spacing:.06em;font-weight:600;">Cart Items</div>
            </div>
            <div style="background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:16px;text-align:center;">
              <div style="font-size:1.3rem;font-weight:800;color:var(--pink);">{{ wishCount }}</div>
              <div style="font-size:.68rem;color:var(--text3);text-transform:uppercase;letter-spacing:.06em;font-weight:600;">Wishlist</div>
            </div>
          </div>
          <div class="fg">
            <label class="fg-label">Full Name</label>
            <input class="fg-input" type="text" v-model="loggedInUser.name">
          </div>
          <div class="fg">
            <label class="fg-label">Email Address</label>
            <input class="fg-input" type="email" v-model="loggedInUser.email" style="opacity:.6;cursor:not-allowed;" readonly>
          </div>
          <div class="fg">
            <label class="fg-label">Member Since</label>
            <input class="fg-input" :value="loggedInUser.joined" style="opacity:.6;cursor:not-allowed;" readonly>
          </div>
          <button class="auth-submit" @click="handleSaveProfile" style="margin-bottom:10px;"><i class="bi bi-check-lg"></i> Save Changes</button>
          <button class="auth-submit" style="background:transparent;color:var(--red);border:1px solid var(--red);" @click="handleLogout"><i class="bi bi-box-arrow-right"></i> Sign Out</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useCart } from '@/composables/useCart'
import { useToast } from '@/composables/useToast'
import { products } from '@/data/products'

const {
  authOpen, authView, authLoading, authErrors,
  authSuccessTitle, authSuccessMsg,
  showLoginPw, showRegPw, showRegConfPw,
  loginForm, regForm, pwStrength,
  loggedInUser,
  clearAuthErrors, handleLogin, handleRegister,
  socialLogin, logout, saveProfile
} = useAuth()

const { cartCount } = useCart()
const { showToast } = useToast()

const wishCount = computed(() => products.filter(p => p.wished).length)

function handleSaveProfile() {
  saveProfile()
  showToast('Profile updated!', 'bi bi-check-circle-fill', 'var(--green)')
}

function handleLogout() {
  logout()
  showToast('Signed out successfully', 'bi bi-box-arrow-right', 'var(--text3)')
}
</script>

<style scoped>
.auth-ov {
  position: fixed; inset: 0; z-index: 99996;
  background: rgba(0,0,0,.45); backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px; opacity: 0; visibility: hidden; transition: all .35s;
}
.auth-ov.open { opacity: 1; visibility: visible; }
.auth-box {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: 20px; max-width: 440px; width: 100%;
  position: relative; box-shadow: var(--sh-xl);
  transform: scale(.92) translateY(20px);
  transition: transform .4s cubic-bezier(.4,0,.2,1); overflow: hidden;
}
.auth-ov.open .auth-box { transform: scale(1) translateY(0); }
.auth-top { padding: 32px 32px 0; text-align: center; }
.auth-logo {
  width: 52px; height: 52px; border-radius: 14px;
  background: var(--grad1);
  display: inline-flex; align-items: center; justify-content: center;
  color: #fff; font-size: 1.3rem; margin-bottom: 14px;
  box-shadow: 0 6px 20px rgba(79,70,229,.3);
}
.auth-heading { font-size: 1.25rem; font-weight: 800; text-transform: uppercase; letter-spacing: -.02em; margin-bottom: 4px; }
.auth-sub { font-size: .82rem; color: var(--text3); }
.auth-tabs { display: flex; margin: 20px 32px 0; border-bottom: 1px solid var(--border); }
.auth-tab {
  flex: 1; padding: 12px; text-align: center;
  font-size: .78rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .04em; color: var(--text3); background: none;
  border: none; cursor: pointer; transition: all .25s;
  position: relative; font-family: inherit;
}
.auth-tab::after {
  content: ''; position: absolute; bottom: -1px; left: 20%; right: 20%;
  height: 2px; background: var(--indigo); border-radius: 1px;
  transform: scaleX(0); transition: transform .3s;
}
.auth-tab.active { color: var(--indigo); }
.auth-tab.active::after { transform: scaleX(1); }
.auth-tab:hover { color: var(--indigo-l); }
.auth-body { padding: 24px 32px 32px; }
.auth-form { display: none; }
.auth-form.active { display: block; animation: fadeUp .35s ease; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.fg { margin-bottom: 16px; }
.fg-label { display: block; font-size: .72rem; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--text2); margin-bottom: 6px; }
.fg-input {
  width: 100%; background: var(--bg2); border: 1px solid var(--border);
  border-radius: 10px; padding: 13px 16px; color: var(--text);
  font-size: .88rem; font-family: inherit; outline: none; transition: all .3s;
}
.fg-input:focus { border-color: var(--indigo); box-shadow: 0 0 0 3px rgba(79,70,229,.08); background: var(--bg); }
.fg-input.err { border-color: var(--red); box-shadow: 0 0 0 3px rgba(220,38,38,.08); }
.fg-input::placeholder { color: var(--text3); }
.fg-pw { position: relative; }
.fg-pw .fg-input { padding-right: 44px; }
.fg-pw-toggle {
  position: absolute; right: 4px; top: 50%; transform: translateY(-50%);
  width: 36px; height: 36px; border-radius: 8px; border: none;
  background: transparent; color: var(--text3); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; transition: color .2s;
}
.fg-pw-toggle:hover { color: var(--text); }
.fg-err { font-size: .7rem; color: var(--red); margin-top: 5px; display: flex; align-items: center; gap: 4px; }
.fg-err i { font-size: .72rem; }
.fg-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
.fg-check { display: flex; align-items: center; gap: 8px; font-size: .78rem; color: var(--text2); cursor: pointer; }
.fg-check input { width: 16px; height: 16px; accent-color: var(--indigo); cursor: pointer; }
.fg-link { font-size: .78rem; color: var(--indigo); text-decoration: none; font-weight: 600; cursor: pointer; background: none; border: none; font-family: inherit; padding: 0; }
.fg-link:hover { text-decoration: underline; }
.auth-submit {
  width: 100%; padding: 15px; border-radius: 10px;
  background: var(--grad1); border: none; color: #fff;
  font-size: .82rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .04em; cursor: pointer; transition: all .3s;
  font-family: inherit; display: flex; align-items: center;
  justify-content: center; gap: 8px; margin-top: 4px;
}
.auth-submit:hover { box-shadow: 0 8px 25px rgba(79,70,229,.3); transform: translateY(-1px); }
.auth-submit:active { transform: translateY(0); }
.auth-submit:disabled { opacity: .6; cursor: not-allowed; transform: none !important; box-shadow: none !important; }
.spinner { width: 18px; height: 18px; border: 2px solid rgba(255,255,255,.3); border-top-color: #fff; border-radius: 50%; animation: spin .6s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.auth-divider {
  display: flex; align-items: center; gap: 14px; margin: 20px 0;
  color: var(--text3); font-size: .72rem; text-transform: uppercase;
  letter-spacing: .1em; font-weight: 600;
}
.auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: var(--border); }
.auth-social { display: flex; gap: 10px; }
.auth-sb {
  flex: 1; padding: 12px; border-radius: 10px; border: 1px solid var(--border);
  background: var(--bg); color: var(--text2); font-size: .78rem; font-weight: 600;
  cursor: pointer; transition: all .25s; font-family: inherit;
  display: flex; align-items: center; justify-content: center; gap: 8px;
}
.auth-sb:hover { border-color: var(--border2); background: var(--bg2); }
.auth-sb i { font-size: 1.05rem; }
.auth-switch { text-align: center; margin-top: 18px; font-size: .82rem; color: var(--text3); }
.auth-switch button { color: var(--indigo); font-weight: 700; background: none; border: none; cursor: pointer; font-family: inherit; font-size: .82rem; }
.auth-switch button:hover { text-decoration: underline; }
.auth-x {
  position: absolute; top: 14px; right: 14px; width: 36px; height: 36px;
  border-radius: 10px; border: 1px solid var(--border); background: var(--bg);
  color: var(--text3); cursor: pointer; display: flex; align-items: center;
  justify-content: center; font-size: .9rem; transition: all .25s; z-index: 2;
}
.auth-x:hover { border-color: var(--red); color: var(--red); background: var(--red-ll); }
.auth-success { text-align: center; padding: 40px 32px; display: none; }
.auth-success.active { display: block; animation: fadeUp .4s ease; }
.auth-success-ico {
  width: 72px; height: 72px; border-radius: 50%; background: var(--green-ll);
  display: inline-flex; align-items: center; justify-content: center;
  color: var(--green); font-size: 2rem; margin-bottom: 16px;
}
.auth-success h3 { font-size: 1.15rem; font-weight: 800; margin-bottom: 6px; }
.auth-success p { font-size: .88rem; color: var(--text3); margin-bottom: 20px; }
@media (max-width: 991px) {
  .auth-top { padding: 24px 24px 0; }
  .auth-tabs { margin: 16px 24px 0; }
  .auth-body { padding: 20px 24px 28px; }
}
</style>