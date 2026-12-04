import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { useDiscographyStore } from '@/stores/Discography'
import apiClient from '@/utils/apiClient'
import database from '../db.json'
import Discography from '../pages/Discography.vue'

afterEach(() => {
	vi.restoreAllMocks()
})

describe('Discography.vue', () => {
	it('ensures the Discography page is rendered containing key sections', async () => {
		vi.spyOn(apiClient, 'get').mockResolvedValue({
			data: database.discography
		} as Awaited<ReturnType<typeof apiClient.get>>)

		const wrapper = mount(Discography, {
			global: {
				plugins: [
					createTestingPinia({
						createSpy: vi.fn,
						initialState: {
							discography: {
								releases: []
							}
						},
						stubActions: false
					})
				]
			}
		})

		expect(wrapper.find('.discography').exists()).to.equal(true)

		const store = useDiscographyStore()

		store.releases = []
		store.$patch({ releases: [] })

		expect(wrapper.findAll('.release-item')).to.have.lengthOf(0)

		await store.fetchReleases()
		await nextTick()

		expect(store.fetchReleases).toHaveBeenCalledTimes(1)
		expect(store.fetchReleases).toHaveBeenLastCalledWith()
		expect(store.releases).to.have.lengthOf(6)

		expect(wrapper.findAll('.release-item')).to.have.lengthOf(6)
		expect(wrapper.findAll('.release-thumbnail')).to.have.lengthOf(6)
		expect(wrapper.findAll('.release-title')).to.have.lengthOf(6)
		expect(wrapper.findAll('.release-date')).to.have.lengthOf(6)
		expect(wrapper.findAll('.release-url')).to.have.lengthOf(6)
	})
})
