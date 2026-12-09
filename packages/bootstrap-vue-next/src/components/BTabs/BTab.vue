<template>
  <component
    :is="props.tag"
    :id="computedId"
    ref="_el"
    class="tab-pane"
    :class="computedClasses"
    role="tabpanel"
    :aria-labelledby="computedButtonId"
    v-bind="processedAttrs"
  >
    <slot v-if="showSlot" />
  </component>
</template>

<script setup lang="ts">
import {
  computed,
  inject,
  onBeforeUpdate,
  onUnmounted,
  ref,
  shallowRef,
  type Slot,
  useAttrs,
  useTemplateRef,
  watch,
} from 'vue'
import {useId} from '../../composables/useId'
import {useDefaults} from '../../composables/useDefaults'
import type {TabType} from '../../types/Tab'
import type {BTabProps} from '../../types/ComponentProps'
import {tabsInjectionKey} from '../../utils/keys'
import {deepEqual} from '../../utils/object'
import type {BTabSlots} from '../../types/ComponentSlots'

defineOptions({
  inheritAttrs: false,
})

const _props = withDefaults(defineProps<Omit<BTabProps, 'active'>>(), {
  buttonId: undefined,
  disabled: false,
  id: undefined,
  lazy: undefined,
  unmountLazy: undefined,
  noBody: false,
  tag: 'div',
  title: undefined,
  titleItemClass: undefined,
  titleLinkAttrs: undefined,
  titleLinkClass: undefined,
})
const props = useDefaults(_props, 'BTab')
const slots = defineSlots<BTabSlots>()
const attrs = useAttrs()

const activeModel = defineModel<Exclude<BTabProps['active'], undefined>>('active', {
  default: false,
})

const parentData = inject(tabsInjectionKey, null)

const localId = ref(props.id)
const internalId = useId('', 'tabpane')
const computedId = computed(() => props.id ?? localId.value ?? internalId.value)
const computedButtonId = useId(() => props.buttonId, 'tab')

const lazyRenderCompleted = ref(false)
const el = useTemplateRef('_el')

// BTabs renders from the registration below. With dynamic slots, every BTabs render passes
// new inline handlers, slots and objects to this tab, so the registration has to stay the
// same when nothing really changed, otherwise BTabs renders again in a loop (#2989).
const onTitleClick = (event: Event) => {
  const {onClick} = attrs
  if (typeof onClick === 'function') onClick(event)
}
// BTabs renders the title slot before this tab receives new slots, so keep the latest one
// in a ref: the title renders again when the slot changes, without a new registration.
const titleSlot = shallowRef(slots.title)
onBeforeUpdate(() => {
  titleSlot.value = slots.title
})
const titleComponent: Slot = () => titleSlot.value?.({}) ?? []

const processedAttrs = computed(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {onClick: _, ...tabAttrs} = attrs
  return tabAttrs
})

function updateTab() {
  if (!parentData) return
  const newId = parentData.registerTab(
    computed((previous) => {
      const next = {
        internalId: internalId.value,
        id: computedId.value,
        active: activeModel.value,
        buttonId: computedButtonId.value,
        disabled: props.disabled,
        title: props.title,
        titleComponent: titleSlot.value ? titleComponent : undefined,
        titleItemClass: props.titleItemClass,
        titleLinkAttrs: props.titleLinkAttrs,
        titleLinkClass: props.titleLinkClass,
        onClick: onTitleClick,
        el,
      } as TabType
      return previous && deepEqual(previous, next) ? previous : next
    })
  )
  if (newId !== localId.value) {
    localId.value = newId
  }
}

if (parentData) {
  updateTab()
  if (activeModel.value) {
    parentData.activateTab(internalId.value)
  }
}

onUnmounted(() => {
  if (!parentData) return
  parentData.unregisterTab(internalId.value)
})

const isActive = computed(() => parentData?.activeId.value === computedId.value)
const show = ref(isActive.value)

const computedLazy = computed(() => !!(parentData?.lazy.value || props.lazy))

const computedActive = computed(() => isActive.value && !props.disabled)
const showSlot = computed(
  () =>
    computedActive.value ||
    !computedLazy.value ||
    (computedLazy.value && !props.unmountLazy && lazyRenderCompleted.value)
)

watch(showSlot, (shown) => {
  if (shown && !lazyRenderCompleted.value) lazyRenderCompleted.value = true
})

watch(isActive, (active) => {
  if (active) {
    activeModel.value = true
    setTimeout(() => {
      show.value = true
    }, 0)
    return
  }
  show.value = false
  activeModel.value = false
})

watch(activeModel, (active) => {
  if (props.disabled) {
    activeModel.value = false
    return
  }
  if (!parentData) return
  if (!active) {
    if (isActive.value) {
      parentData.activateTab(undefined)
    }
    return
  }
  if (!isActive.value) {
    parentData.activateTab(internalId.value)
  }
})

const computedClasses = computed(() => [
  {
    'active': isActive.value,
    'show': show.value,
    'card-body': parentData?.card.value && props.noBody === false,
    'fade': !parentData?.noFade.value,
  },
  show.value ? parentData?.activeTabClass.value : parentData?.inactiveTabClass.value,
  parentData?.tabClass.value,
])

defineExpose({
  activate: () => {
    activeModel.value = true
  },
  deactivate: () => {
    activeModel.value = false
  },
})
</script>
