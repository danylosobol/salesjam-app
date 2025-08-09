<script setup>
import { ContactsForm, ContactsList } from '@/components/contact'
import { useSendRequest } from '@/composables/useSendRequest'
import { contactsRepository } from '@/repositories/contacts'
import { hideLoader, showLoader } from '@/stores/loader'
import { Button, Card, Dialog } from 'primevue'
import { onMounted, ref } from 'vue'

const contactsRepo = contactsRepository()
const { data, loading, sendRequest } = useSendRequest()
const contacts = ref([])
const isMoreContacts = ref(false)
const currentPage = ref(1)
const perPage = ref(5)

const isDialogActive = ref(false)

const loadMoreHandler = async () => {
  currentPage.value += 1
  await getContacts(true)
}

const getContacts = async (loadMore = false) => {
  await sendRequest(() => contactsRepo.getAll({ per_page: perPage.value, page: currentPage.value }))
  if (data.value) {
    contacts.value = !loadMore ? data.value.data : [...contacts.value, ...data.value.data]
    isMoreContacts.value = data.value.meta.more_records
  }
  hideLoader()
}

const formHandler = async () => {
  isDialogActive.value = false
  await getContacts()
}
onMounted(async () => {
  showLoader()
  getContacts()
})
</script>

<template>
  <section class="py-4">
    <div class="flex items-start gap-4 md:items-center justify-between flex-col md:flex-row">
      <h1 class="text-2xl">Contacts</h1>
      <Button
        @click="isDialogActive = true"
        type="button"
        label="Add new contact"
        icon="pi pi-user-plus"
      />
    </div>
    <Card class="mt-8">
      <template #content>
        <ContactsList :contacts="contacts" :loading="loading" />
        <div class="flex justify-center">
          <Button
            type="button"
            class="mt-4"
            label="Load more"
            @click="loadMoreHandler"
            v-if="isMoreContacts"
          />
        </div>
      </template>
    </Card>
  </section>
  <Teleport to="body">
    <Dialog class="max-w-[500px] w-full" v-model:visible="isDialogActive" modal>
      <template #header><p class="text-xl">Add new contact</p></template>
      <ContactsForm @success="formHandler" />
    </Dialog>
  </Teleport>
</template>
