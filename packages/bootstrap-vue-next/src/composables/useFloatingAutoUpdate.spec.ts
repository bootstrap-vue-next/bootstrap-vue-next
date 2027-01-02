import {enableAutoUnmount, mount} from '@vue/test-utils'
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {type Component, h, nextTick} from 'vue'
import BDropdown from '../components/BDropdown/BDropdown.vue'
import BPopover from '../components/BPopover/BPopover.vue'

/**
 * `autoUpdate` creates a ResizeObserver when it starts and disconnects it in its cleanup, so the
 * observers that are still connected tell whether its listeners are still attached
 */
const connected = new Set<object>()
let created = 0

class CountingResizeObserver {
  constructor() {
    created++
    connected.add(this)
  }
  observe() {}
  unobserve() {}
  disconnect() {
    connected.delete(this)
  }
}

const settle = async () => {
  await nextTick()
  await new Promise((resolve) => {
    setTimeout(resolve, 0)
  })
}

enableAutoUnmount(afterEach)

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe.each<[string, Component]>([
  ['BDropdown', BDropdown],
  ['BPopover', BPopover],
])('floating auto update of %s', (_name, component) => {
  beforeEach(() => {
    connected.clear()
    created = 0
    vi.stubGlobal('ResizeObserver', CountingResizeObserver)
  })

  const mountShown = (props: Record<string, unknown> = {}) =>
    mount(component, {
      attachTo: document.body,
      props: {modelValue: true, ...props},
      slots: {target: () => h('button', 'target'), default: () => 'content'},
    })

  it('stops when hidden', async () => {
    const wrapper = mountShown()
    await settle()
    expect(connected.size).toBeGreaterThan(0)

    await wrapper.setProps({modelValue: false})
    await vi.waitFor(() => expect(connected.size).toBe(0))
  })

  it('stops when unmounted while shown', async () => {
    const wrapper = mountShown()
    await settle()
    expect(connected.size).toBeGreaterThan(0)

    wrapper.unmount()
    expect(connected.size).toBe(0)
  })

  it('does not start when unmounted before the next tick', async () => {
    const wrapper = mountShown()
    wrapper.unmount()
    await settle()
    expect(created).toBe(0)
  })

  it('leaves nothing running when shown again before the hide finished', async () => {
    const wrapper = mountShown({delay: 50})
    await settle()
    await wrapper.setProps({modelValue: false})
    await wrapper.setProps({modelValue: true})
    await vi.waitFor(() => expect(created).toBeGreaterThan(1))

    await wrapper.setProps({modelValue: false})
    await vi.waitFor(() => expect(connected.size).toBe(0))
  })
})

it('stops the realtime frame loop of a popover unmounted while shown', async () => {
  const frame = vi.spyOn(window, 'requestAnimationFrame')
  const wrapper = mount(BPopover, {
    attachTo: document.body,
    props: {modelValue: true, realtime: true},
    slots: {target: () => h('button', 'target')},
  })
  await vi.waitFor(() => expect(frame.mock.calls.length).toBeGreaterThan(2))

  wrapper.unmount()
  await settle()
  frame.mockClear()
  await new Promise((resolve) => {
    setTimeout(resolve, 100)
  })
  expect(frame).not.toHaveBeenCalled()
})
