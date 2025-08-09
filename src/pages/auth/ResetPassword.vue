<script setup>
import Card from 'primevue/card'
import Password from 'primevue/password'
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
import { computed } from 'vue'

const { data, loading, error, sendRequest } = useSendRequest()
const router = useRouter()
const toast = useToast()
const authRepo = authRepository()
const token = computed(() => {
  const secret = router.currentRoute.value.query.secret

  if (Array.isArray(secret)) {
    return secret[0] ?? ''
  }

  return secret ?? ''
})

const formSchema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters long'),
    password_confirmation: z.string(),
    token: z.string().default(token.value),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords don't match",
    path: ['password_confirmation'],
  })

const initialValues = {
  password: '',
  password_confirmation: '',
  token: token.value,
}

const resolver = zodResolver(formSchema)

const handleSubmit = async (form) => {
  if (!form.valid) {
    return
  }
  await sendRequest(() => authRepo.resetPassword(form.values))

  if (error.value) {
    toast.add({
      severity: 'error',
      detail: error.value,
      summary: 'Unable to reset password!',
      life: TOAST_LIFETIME,
    })
    return
  }

  if (data.value) {
    router.push({ name: 'Login' })
    toast.add({
      severity: 'success',
      detail: 'You can now log in with your new password.',
      summary: 'Password reset successful!',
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
          <h1 class="text-2xl font-bold">Set a New Password</h1>
          <p class="text-sm text-surface-500 dark:text-surface-400">
            Enter a new password below to regain access to your account.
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
          <FormField v-slot="$field" name="password">
            <label for="password" class="block mb-2">Password</label>
            <Password
              id="password"
              :feedback="false"
              toggleMask
              fluid
              class="w-full"
              placeholder="Enter your password"
            />
            <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
              $field.error?.message
            }}</Message>
          </FormField>

          <FormField v-slot="$field" name="password_confirmation">
            <label for="password_confirmation" class="block mb-2">Confirm password</label>
            <Password
              id="password_confirmation"
              :feedback="false"
              toggleMask
              fluid
              class="w-full"
              placeholder="Enter your password"
            />
            <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
              $field.error?.message
            }}</Message>
          </FormField>
          <Button
            type="submit"
            label="Set new password"
            :loading="loading"
            class="w-full mt-4"
            icon="pi pi-key"
          />
        </Form>
      </template>
    </Card>
  </div>
</template>
