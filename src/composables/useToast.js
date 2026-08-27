import { reactive } from 'vue'

export const toastState = reactive({
  message: '',
  show: false,
  timer: null
})

export function showToast(message) {
  toastState.message = message
  toastState.show = true
  clearTimeout(toastState.timer)
  toastState.timer = setTimeout(() => {
    toastState.show = false
  }, 3400)
}
