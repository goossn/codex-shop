<script setup>
import { toastState } from '../composables/useToast'
</script>

<template>
  <div class="toast" :class="{ show: toastState.show }" role="status" aria-live="polite">
    {{ toastState.message }}
  </div>
</template>
