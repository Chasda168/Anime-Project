<template>
  <div class="feat-strip">
    <div class="container-main">
      <div class="row g-4">
        <div class="col-lg-3 col-sm-6" v-for="(f, i) in features" :key="f.title">
          <div
            class="feat-item reveal"
            :class="'rd' + (i + 1)"
            @click="$emit('open-detail', f)"
            style="cursor:pointer;"
          >
            <div class="feat-ico" :class="f.cls">
              <i :class="f.icon"></i>
            </div>
            <div>
              <div class="feat-title">{{ f.title }}</div>
              <div class="feat-desc">{{ f.desc }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { features } from '@/data/features'

defineEmits(['open-detail'])
</script>

<style scoped>
.feat-strip {
  background: var(--bg2);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 36px 0;
}
.feat-item {
  display: flex; align-items: center; gap: 16px;
  padding: 8px; border-radius: 12px; transition: all .25s;
}
.feat-item:hover { background: var(--bg); box-shadow: var(--sh); }
.feat-ico {
  width: 52px; height: 52px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.15rem; flex-shrink: 0; border: 1px solid var(--border);
}
.feat-ico.i1 { background: var(--indigo-ll); color: var(--indigo); border-color: rgba(79,70,229,.12); }
.feat-ico.i2 { background: var(--purple-ll); color: var(--purple); border-color: rgba(124,58,237,.12); }
.feat-ico.i3 { background: var(--cyan-ll); color: var(--cyan); border-color: rgba(6,182,212,.1); }
.feat-ico.i4 { background: var(--green-ll); color: var(--green); border-color: rgba(22,163,74,.1); }
.feat-title { font-size: .85rem; font-weight: 700; margin-bottom: 2px; }
.feat-desc { font-size: .72rem; color: var(--text3); line-height: 1.5; }
</style>