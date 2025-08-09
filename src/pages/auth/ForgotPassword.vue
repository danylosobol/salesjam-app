<script setup>
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Message from 'primevue/message'
import { Form, FormField } from '@primevue/forms'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { z } from 'zod'
import { useToast } from 'primevue'
import { useSendRequest } from '@/composables/useSendRequest'
import { authRepository } from '@/repositories/auth'
import { TOAST_LIFETIME } from '@/utils/constants'
import { useRouter } from 'vue-router'

const { data, loading, error, sendRequest } = useSendRequest()
const router = useRouter()
const toast = useToast()
const authRepo = authRepository()
const currentUrl = window.location
const reset = router.resolve({
  name: 'ResetPassword',
})
const formSchema = z.object({
  email: z.email('Please enter a valid email address'),
  endpoint: z.string().default(`${currentUrl.protocol}//${currentUrl.host}${reset.fullPath}`),
})

const initialValues = {
  email: '',
  endpoint: `${currentUrl.protocol}//${currentUrl.host}${reset.fullPath}`,
}

const resolver = zodResolver(formSchema)

const handleSubmit = async (form) => {
  if (!form.valid) {
    return
  }
  await sendRequest(() => authRepo.forgotPassword(form.values))

  if (error.value) {
    toast.add({
      severity: 'error',
      detail: error.value,
      summary: 'Unable to send request!',
      life: TOAST_LIFETIME,
    })
    return
  }

  if (data.value) {
    form.reset()
    toast.add({
      severity: 'success',
      detail: 'Check your inbox to reset your password.',
      summary: 'Request successfully send!',
      life: TOAST_LIFETIME,
    })
    return
  }
}
</script>

<template>
  <div class="flex flex-1 items-center justify-center p-4">
    <Card class="w-full max-w-md">
      <template #title>
        <div class="text-center">
          <h1 class="text-2xl font-bold">Forgot password?</h1>
          <p class="text-sm text-surface-500 dark:text-surface-400">
            Enter your email address and we’ll send you a link to reset your password.
          </p>
        </div>
      </template>

      <template #content>
        <Form
          :resolver="resolver"
          :initialValues="initialValues"
          @submit="handleSubmit"
          class="flex flex-col gap-4"
        >
          <FormField v-slot="$field" name="email">
            <label for="email" class="block mb-2">Email</label>
            <InputText id="email" class="w-full" fluid placeholder="Enter your email" />
            <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
              $field.error?.message
            }}</Message>
          </FormField>

          <Button
            type="submit"
            label="Send request"
            :loading="loading"
            class="w-full mt-4"
            icon="pi pi-send"
          />
        </Form>
      </template>
    </Card>
  </div>
</template>
