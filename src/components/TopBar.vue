<template>
  <div class="top-bar">
    <div class="container-main">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="top-info hide-mobile" style="display:flex;gap:20px;">
          <a href="#"><i class="bi bi-telephone-fill"></i> (+855)12 34 5678</a>
          <a href="#"><i class="bi bi-envelope-fill"></i> hello@figurevault.com</a>
        </div>
        <div class="top-right" style="display:flex;gap:16px;align-items:center;">
          <template v-if="!loggedInUser">
            <a href="#" @click.prevent="openAuth('login')"><i class="bi bi-box-arrow-in-right"></i> Sign In</a>
            <div class="top-sep hide-mobile"></div>
            <a href="#" @click.prevent="openAuth('register')" class="hide-mobile"><i class="bi bi-person-plus"></i> Create Account</a>
          </template>
          <template v-else>
            <a href="#" class="top-user" @click.prevent="openAuth('profile')"><i class="bi bi-person-circle"></i> {{ loggedInUser.name }}</a>
            <div class="top-sep hide-mobile"></div>
            <a href="#" @click.prevent="handleLogout" class="hide-mobile"><i class="bi bi-box-arrow-right"></i> Logout</a>
          </template>
          <div class="top-sep hide-mobile"></div>
          <a href="#" @click.prevent="$router.push('/wishlist')"><i class="bi bi-heart"></i> Wishlist</a>
          <div class="top-sep hide-mobile"></div>
          <a href="#" class="hide-mobile"><i class="bi bi-twitter-x"></i></a>
          <a href="#" class="hide-mobile"><i class="bi bi-instagram"></i></a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const { loggedInUser, openAuth, logout } = useAuth()
const { showToast } = useToast()

function handleLogout() {
  logout()
  showToast('Signed out successfully', 'bi bi-box-arrow-right', 'var(--text3)')
}
</script>

<style scoped>
.top-bar { background: var(--text); padding: 10px 0; font-size: .72rem; color: rgba(112, 143, 229, 0.55); }
.top-bar a { color: rgba(142, 149, 230, 0.55); text-decoration: none; transition: color .2s; }
.top-bar a:hover { color: #fff; }
.top-info i, .top-right a i { margin-right: 5px; color: var(--indigo-l); }
.top-right a { display: flex; align-items: center; gap: 5px; }
.top-sep { width: 1px; height: 14px; background: rgba(255,255,255,.15); }
.top-user { display: flex; align-items: center; gap: 6px; color: rgba(255,255,255,.8) !important; font-weight: 600; }
.top-user i { color: var(--indigo-l); }
</style>