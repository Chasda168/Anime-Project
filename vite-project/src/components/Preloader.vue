<template>
  <div class="preloader" :class="{ hide: !loading }">
    <div class="pre-spinner"></div>
  </div>
</template>

<script setup>
defineProps({ loading: Boolean })
</script>