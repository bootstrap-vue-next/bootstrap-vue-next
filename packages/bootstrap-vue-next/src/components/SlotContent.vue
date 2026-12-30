<script lang="ts">
import {defineComponent, type PropType, renderSlot, type Slot} from 'vue'

/**
 * Renders a slot in a component of its own.
 *
 * Vue updates everything inside a `<Transition>` slot on each render of its owner. An owner that
 * renders on every transition step and position change would update the user's content each time.
 * Here the content is updated only when the slot itself or something that it reads changes
 */
export default defineComponent({
  name: 'SlotContent',
  inheritAttrs: false,
  props: {
    content: {
      type: Function as PropType<Slot>,
      default: undefined,
    },
    /** Slot props. Pass a reactive object, so the content depends only on the ones it reads */
    scope: {
      type: Object as PropType<Record<string, unknown>>,
      default: () => ({}),
    },
  },
  // `renderSlot` keeps the key of a `v-if` branch, so switching the slot template remounts the content
  setup: (props) => () => renderSlot({default: props.content}, 'default', props.scope),
})
</script>
