import { defineStore } from 'pinia'
import DiscographyService from '@/services/DiscographyService.js'

export const useDiscographyStore = defineStore('discography', {
  state: () => ({
    releases: []
  }),
  getters: {
    //Getters are exactly the equivalent of computed values for the state of a Store.  They receive the state as the first parameter to encourage the usage of arrow function
    getReleases: (state) => state.releases //getter to retrieve the releases from the store
  },
  actions: {
    /* c8 ignore start */
    async fetchReleases() {
      const response = await DiscographyService.getReleases()
      this.releases = await response.data
    }
    /* c8 ignore stop */
  }
})
