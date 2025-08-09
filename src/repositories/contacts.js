import { api } from '@/utils/axios'

export const contactsRepository = () => ({
  async get(id) {
    return api.get(`/contacts/${id}`)
  },
  async create(data) {
    return api.post('/contacts', {
      ...data,
    })
  },
  async update(id, data) {
    return api.put(`/contacts/${id}`, {
      ...data,
    })
  },
  async remove(id) {
    return api.delete(`/contacts/${id}`)
  },
  async getAll(params) {
    return api.get('/contacts', {
      params: params,
    })
  },
})
