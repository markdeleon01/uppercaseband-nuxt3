<template>
  <div class="events">
    <h2>Events</h2>
    <EventListing
      v-for="event in eventsStore.events"
      :key="event['id']"
      :event="event"
    />
  </div>
</template>

<script setup lang="ts">
/* c8 ignore start */
import axios from 'axios'
import { useEventsStore as useEventsStoreForMiddleware } from '@/stores/Events'

definePageMeta({
  middleware: async () => {
    const store = useEventsStoreForMiddleware()

    try {
      if (store.events.length === 0) {
        await store.fetchEvents()
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return navigateTo({ name: '404', params: { resource: 'page' } })
      }

      return navigateTo({ name: 'NetworkIssue' })
    }
  }
})
/* c8 ignore stop */
</script>

<script lang="ts">
/* c8 ignore start */
import { useEventsStore } from '@/stores/Events'
import { mapStores } from 'pinia'
import EventListing from '../components/EventListing.vue'

export default {
  name: 'Events',
  components: {
    EventListing
  },
  computed: {
    ...mapStores(useEventsStore)
  }
}
/* c8 ignore stop */
</script>
