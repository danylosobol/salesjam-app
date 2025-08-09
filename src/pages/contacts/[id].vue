<script setup>
import { ContactsForm } from '@/components/contact'
import { useSendRequest } from '@/composables/useSendRequest'
import { contactsRepository } from '@/repositories/contacts'
import { TOAST_LIFETIME } from '@/utils/constants'
import { Button, Card, ConfirmDialog, useConfirm, useToast } from 'primevue'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const confirm = useConfirm()
const toast = useToast()

const { data, sendRequest } = useSendRequest()
const contactsRepo = contactsRepository()
const contactData = ref(route.meta.contact)
const router = useRouter()
const contact = computed(() => ({
  email: contactData.value.Email,
  id: contactData.value.id,
  first_name: contactData.value.First_Name,
  last_name: contactData.value.Last_Name,
}))

const deleteContact = () => {
  confirm.require({
    message: 'Are you sure you want to delete this contact?',
    header: 'Delete Confirmation',
    icon: 'pi pi-exclamation-triangle',
    accept: async () => {
      await sendRequest(() => contactsRepo.remove(contactData.value.id))
      toast.add({
        severity: 'success',
        summary: 'Contact deleted successful!',
        life: TOAST_LIFETIME,
      })
      router.push({ name: 'Contacts' })
    },
    reject: () => {},
  })
}

const formHandler = async () => {
  await sendRequest(() => contactsRepo.get(contactData.value.id))
  if (data.value) {
    contactData.value = data.value
  }
}
</script>

<template>
  <section class="py-4">
    <RouterLink :to="{ name: 'Contacts' }"><i class="pi pi-arrow-left"></i></RouterLink>
    <div class="flex items-start gap-4 md:items-center justify-between flex-col md:flex-row">
      <h1 class="text-2xl">Contact: {{ contactData.Email }}</h1>
      <Button
        @click="deleteContact"
        type="button"
        severity="danger"
        label="Delete contact"
        icon="pi pi-user-minus"
      />
    </div>
    <Card class="mt-8 max-w-[500px] mx-auto">
      <template #content>
        <ContactsForm @success="formHandler" :contact="contact" />
      </template>
    </Card>
  </section>
  <Teleport to="body">
    <ConfirmDialog></ConfirmDialog>
  </Teleport>
</template>
