<template>
  <div class="discography">
    <h2>Discography</h2>
    <DiscographyListing
      v-for="release in discographyStore.releases"
      :key="release['title']"
      :release="release"
    />
  </div>
</template>

<script setup lang="ts">
/* c8 ignore start */
import axios from 'axios'
import { useDiscographyStore as useDiscographyStoreForMiddleware } from '@/stores/Discography'

definePageMeta({
  middleware: async () => {
    const store = useDiscographyStoreForMiddleware()

    try {
      if (store.releases.length === 0) {
        await store.fetchReleases()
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
import { useDiscographyStore } from '@/stores/Discography'
import { mapStores } from 'pinia'
import DiscographyListing from '@/components/DiscographyListing.vue'

export default {
  name: 'Discography',
  components: {
    DiscographyListing
  },
  computed: {
    ...mapStores(useDiscographyStore)
  }
}
/* c8 ignore stop */
</script>
