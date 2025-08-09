<script setup>
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Message from 'primevue/message'
import { Form, FormField } from '@primevue/forms'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { z } from 'zod'
import { Checkbox, useToast } from 'primevue'
import { useSendRequest } from '@/composables/useSendRequest'
import { authRepository } from '@/repositories/auth'
import { TOAST_LIFETIME } from '@/utils/constants'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { setAuthTokenToApi } from '@/utils/axios'

const { data, loading, error, sendRequest } = useSendRequest()
const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()
const authRepo = authRepository()
const formSchema = z.object({
  email: z.email('Please enter a valid email'),
  password: z.string('Please enter a password').min(8, 'Password must be at least 8 characters'),
  remember_me: z.boolean().default().optional(),
})

const initialValues = {
  email: '',
  password: '',
  remember_me: false,
}

const resolver = zodResolver(formSchema)

const handleSubmit = async (form) => {
  if (!form.valid) {
    return
  }
  await sendRequest(() => authRepo.login(form.values))

  if (error.value) {
    toast.add({
      severity: 'error',
      detail: error.value,
      summary: 'Login unsuccessful!',
      life: TOAST_LIFETIME,
    })
    return
  }

  if (data.value) {
    setAuthTokenToApi(data.value.token)
    authStore.setToken(data.value.token)
    authStore.setUser(data.value.user)
    toast.add({
      severity: 'success',
      detail: 'Welcome back!',
      summary: 'Login successful!',
      life: TOAST_LIFETIME,
    })
    router.push({ name: 'Contacts' })
    return
  }
}
</script>

<template>
  <div class="flex flex-1 items-center justify-center p-4">
    <Card class="w-full max-w-md">
      <template #title>
        <div class="text-center">
          <h1 class="text-2xl font-bold">Welcome Back!</h1>
          <p class="text-sm text-surface-500 dark:text-surface-400">
            Please enter your credentials to sign in.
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
          <div class="flex items-center justify-between">
            <FormField class="flex items-center gap-2" name="remember_me">
              <Checkbox binary id="remember_me" />
              <label for="remember_me">Remember me</label>
            </FormField>
            <RouterLink class="text-primary-500 hover:underline" :to="{ name: 'ForgotPassword' }"
              >Forgot password?</RouterLink
            >
          </div>
          <Button
            type="submit"
            label="Login"
            :loading="loading"
            class="w-full mt-4"
            icon="pi pi-sign-in"
          />
        </Form>
      </template>

      <template #footer>
        <div class="text-center text-sm">
          <span>Don't have an account?</span>
          <RouterLink :to="{ name: 'Register' }" class="ml-1 text-primary-500 hover:underline">
            Register
          </RouterLink>
        </div>
      </template>
    </Card>
  </div>
</template>
