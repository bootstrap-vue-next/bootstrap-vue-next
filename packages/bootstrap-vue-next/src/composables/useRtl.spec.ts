import {enableAutoUnmount, mount} from '@vue/test-utils'
import {afterEach, beforeEach, describe, expect, it} from 'vitest'
import {nextTick, ref} from 'vue'
import BFormRating from '../components/BFormRating/BFormRating.vue'
import {rtlRegistryKey} from '../utils/keys'

describe('useRtl', () => {
  enableAutoUnmount(afterEach)

  const page = document.documentElement
  const mountWith = (isRtl = false, locale?: string) => {
    const registry = {isRtl: ref(isRtl), locale: ref(locale)}
    mount(BFormRating, {global: {provide: {[rtlRegistryKey as symbol]: registry}}})
    return registry
  }

  beforeEach(() => {
    page.setAttribute('lang', 'ar')
    page.setAttribute('dir', 'rtl')
  })
  afterEach(() => {
    page.removeAttribute('lang')
    page.removeAttribute('dir')
  })

  it('keeps the lang and dir of the page without a registry', () => {
    mount(BFormRating)
    expect(page.lang).toBe('ar')
    expect(page.dir).toBe('rtl')
  })

  it('keeps the lang and dir of the page when neither is configured', () => {
    mountWith()
    expect(page.lang).toBe('ar')
    expect(page.dir).toBe('rtl')
  })

  it('sets the configured locale and direction', () => {
    page.removeAttribute('dir')
    mountWith(true, 'he')
    expect(page.lang).toBe('he')
    expect(page.dir).toBe('rtl')
  })

  it('follows later changes', async () => {
    const {isRtl, locale} = mountWith(true, 'he')
    isRtl.value = false
    locale.value = 'en'
    await nextTick()
    expect(page.lang).toBe('en')
    expect(page.dir).toBe('ltr')
  })
})
