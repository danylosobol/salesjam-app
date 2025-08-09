import { reactive } from 'vue'

export const loadingState = reactive({
  isLoading: false,
})

export const showLoader = () => {
  loadingState.isLoading = true
}

export const hideLoader = () => {
  loadingState.isLoading = false
}
