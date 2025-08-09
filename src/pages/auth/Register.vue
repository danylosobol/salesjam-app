<script setup>
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Message from 'primevue/message'
import { Form, FormField } from '@primevue/forms'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { z } from 'zod'
import { authRepository } from '@/repositories/auth'
import { useSendRequest } from '@/composables/useSendRequest'
import { useToast } from 'primevue'
import { useRouter } from 'vue-router'
import { TOAST_LIFETIME } from '@/utils/constants'

const toast = useToast()
const router = useRouter()
const authRepo = authRepository()
const { data, error, loading, sendRequest } = useSendRequest()
const formSchema = z
  .object({
    name: z.string().min(3, 'Please enter a valid name'),
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters long'),
    password_confirmation: z.string(),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords don't match",
    path: ['password_confirmation'],
  })

const resolver = zodResolver(formSchema)

const handleSubmit = async (form) => {
  if (!form.valid) {
    return
  }

  await sendRequest(() => authRepo.register(form.values))

  if (error.value) {
    toast.add({
      summary: 'Registration unsuccessful!',
      detail: error.value,
      severity: 'error',
      life: TOAST_LIFETIME,
    })
    return
  }

  if (data.value) {
    toast.add({
      summary: 'Registration successful!',
      detail: 'Now you can login into your account.',
      severity: 'success',
      life: TOAST_LIFETIME,
    })
    router.push({ name: 'Login' })
    return
  }
}
</script>

<template>
  <div class="flex flex-1 items-center justify-center p-4">
    <Card class="w-full max-w-md">
      <template #title>
        <div class="text-center">
          <h1 class="text-2xl font-bold">Create an Account</h1>
          <p class="text-sm text-surface-500 dark:text-surface-400">
            Join us today by filling out the form below.
          </p>
        </div>
      </template>

      <template #content>
        <Form :resolver="resolver" @submit="handleSubmit" class="flex flex-col gap-4">
          <FormField v-slot="$field" name="name">
            <label for="name" class="block mb-2">Name</label>
            <InputText id="name" class="w-full" fluid placeholder="Enter your name" />
            <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
              $field.error?.message
            }}</Message>
          </FormField>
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
            label="Register"
            :loading="loading"
            class="w-full mt-4"
            icon="pi pi-user-plus"
          />
        </Form>
      </template>

      <template #footer>
        <div class="text-center text-sm">
          <span>Already have an account?</span>
          <RouterLink :to="{ name: 'Login' }" class="ml-1 text-primary-500 hover:underline"
            >Login
          </RouterLink>
        </div>
      </template>
    </Card>
  </div>
</template>
