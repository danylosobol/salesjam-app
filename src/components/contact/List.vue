<script setup>
import { Column, DataTable } from 'primevue'

const props = defineProps({
  contacts: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: () => false,
  },
})
</script>

<template>
  <DataTable :loading="props.loading" :value="props.contacts">
    <Column field="id">
      <template #body="slotProps">
        <RouterLink :to="{ name: 'SingleContact', params: { id: slotProps.data.id } }"
          ><i class="pi pi-user-edit"></i></RouterLink></template
    ></Column>
    <Column field="Email" header="Email"></Column>
    <Column field="First_Name" header="First name"></Column>
    <Column field="Last_Name" header="Last name"></Column>
    <template #empty>
      <div class="flex items-center justify-center min-h-[150px]">
        <p>No contacts founded</p>
      </div>
    </template>
  </DataTable>
</template>
