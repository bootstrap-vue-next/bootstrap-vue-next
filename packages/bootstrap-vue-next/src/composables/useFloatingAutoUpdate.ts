import {autoUpdate, type ReferenceElement} from '@floating-ui/vue'
import {type MaybeRefOrGetter, nextTick, onScopeDispose, type Ref, toValue} from 'vue'

/**
 * Keeps a floating element positioned from `start` to `stop`. Unmounting a shown component does not
 * hide it first, so `stop` also runs when the scope is disposed
 */
export const useFloatingAutoUpdate = (
  reference: Readonly<Ref<ReferenceElement | null>>,
  floating: Readonly<Ref<HTMLElement | null>>,
  update: () => void,
  animationFrame: MaybeRefOrGetter<boolean | undefined> = false
) => {
  let cleanup: ReturnType<typeof autoUpdate> | undefined
  /** Changes on every start and stop, so a start still waiting for its tick knows it is outdated */
  let run = 0

  const stop = () => {
    run++
    cleanup?.()
    cleanup = undefined
  }

  const start = () => {
    stop()
    const current = run
    update()
    nextTick(() => {
      if (current !== run) return
      cleanup = autoUpdate(
        reference.value as ReferenceElement,
        floating.value as HTMLElement,
        update,
        {animationFrame: toValue(animationFrame)}
      )
    })
  }

  onScopeDispose(stop)

  return {start, stop}
}
