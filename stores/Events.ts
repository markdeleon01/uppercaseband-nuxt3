import { defineStore } from 'pinia'
import EventService from '@/services/EventService.js'

export const useEventsStore = defineStore('events', {
  state: () => ({
    events: []
  }),
  getters: {
    //Getters are exactly the equivalent of computed values for the state of a Store.  They receive the state as the first parameter to encourage the usage of arrow function
    getEvents: (state) => state.events //getter to retrieve the events from the store
  },
  actions: {
    /* c8 ignore start */
    async fetchEvents() {
      const response = await EventService.getEvents()
      this.events = await response.data
    }
    /* c8 ignore stop */
  }
})
