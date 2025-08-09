<script setup>
import { Form, FormField } from '@primevue/forms'
import { z } from 'zod'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { Button, InputText, Message, useToast } from 'primevue'
import { computed, ref } from 'vue'
import { useSendRequest } from '@/composables/useSendRequest'
import { contactsRepository } from '@/repositories/contacts'
import { TOAST_LIFETIME } from '@/utils/constants'

const props = defineProps({
  contact: {
    type: Object,
    default: () => ({}),
  },
})
const emits = defineEmits(['success'])

const { data, error, loading, sendRequest } = useSendRequest()
const isUpdateAction = computed(
  () => props.contact && typeof props.contact === 'object' && Object.keys(props.contact).length > 0,
)
const toast = useToast()
const initialValues = ref(props.contact)
const contactsRepo = contactsRepository()

const formSchema = z.object({
  email: z.email('Please enter a valid email'),
  first_name: z.string('Please enter a first name'),
  last_name: z.string('Please enter a last name'),
  id: z.string().default(props.contact.id),
})
const resolver = zodResolver(formSchema)

const handleSubmit = async (form) => {
  if (!form.valid) {
    return
  }
  await sendRequest(() =>
    isUpdateAction.value
      ? contactsRepo.update(form.values.id, form.values)
      : contactsRepo.create(form.values),
  )

  if (error.value) {
    toast.add({
      severity: 'error',
      detail: error.value,
      summary: isUpdateAction.value
        ? 'Contact updated unsuccessful!'
        : 'Contact created unsuccessful!',
      life: TOAST_LIFETIME,
    })
    return
  }
  if (data.value) {
    emits('success', data.value)
    toast.add({
      severity: 'success',
      summary: isUpdateAction.value ? 'Contact updated successful!' : 'Contact created successful!',
      life: TOAST_LIFETIME,
    })
    return
  }
}
</script>

<template>
  <Form
    :resolver="resolver"
    :initial-values="initialValues"
    @submit="handleSubmit"
    class="flex flex-col gap-4"
  >
    <FormField v-slot="$field" name="email">
      <label for="email" class="block mb-2">Email</label>
      <InputText id="email" class="w-full" fluid placeholder="Enter contact's email" />
      <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
        $field.error?.message
      }}</Message>
    </FormField>
    <FormField v-slot="$field" name="first_name">
      <label for="first_name" class="block mb-2">First name</label>
      <InputText id="first_name" class="w-full" fluid placeholder="Enter contact's first name" />
      <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
        $field.error?.message
      }}</Message>
    </FormField>
    <FormField v-slot="$field" name="last_name">
      <label for="last_name" class="block mb-2">Last name</label>
      <InputText id="last_name" class="w-full" fluid placeholder="Enter contact's last name" />
      <Message v-if="$field?.invalid" severity="error" size="small" variant="simple">{{
        $field.error?.message
      }}</Message>
    </FormField>
    <Button
      type="submit"
      :label="isUpdateAction ? 'Update contact' : 'Add contact'"
      :loading="loading"
      class="w-full mt-4"
      :icon="isUpdateAction ? 'pi pi-refresh' : 'pi pi-plus'"
    />
  </Form>
</template>
