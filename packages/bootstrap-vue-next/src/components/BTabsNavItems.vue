<template>
  <li
    v-for="(tab, idx) in props.tabs()"
    :key="tab.id ?? tab.internalId"
    class="nav-item"
    :class="tab.titleItemClass"
    role="presentation"
  >
    <button
      :id="tab.buttonId"
      class="nav-link"
      :class="[
        tab.navItemClasses,
        tab.titleLinkClass,
        tab.active ? props.activeNavLinkClass : props.inactiveNavLinkClass,
      ]"
      role="tab"
      :aria-controls="tab.id"
      :aria-selected="tab.active"
      :disabled="tab.disabled"
      :tabindex="props.noKeyNav ? undefined : tab.active ? undefined : -1"
      type="button"
      v-bind="tab.titleLinkAttrs"
      @keydown.left.exact="!props.vertical && emit('keynav', $event, -1)"
      @keydown.left.shift="!props.vertical && emit('keynav', $event, -999)"
      @keydown.up.exact="props.vertical && emit('keynav', $event, -1)"
      @keydown.up.shift="props.vertical && emit('keynav', $event, -999)"
      @keydown.right.exact="!props.vertical && emit('keynav', $event, 1)"
      @keydown.right.shift="!props.vertical && emit('keynav', $event, 999)"
      @keydown.down.exact="props.vertical && emit('keynav', $event, 1)"
      @keydown.down.shift="props.vertical && emit('keynav', $event, 999)"
      @keydown.page-up="emit('keynav', $event, -999)"
      @keydown.page-down="emit('keynav', $event, 999)"
      @keydown.home="emit('keynav', $event, -999)"
      @keydown.end="emit('keynav', $event, 999)"
      @click.stop="emit('tab-click', $event, idx)"
    >
      <component :is="tab.titleComponent" v-if="tab.titleComponent" />
      <template v-else>
        {{ tab.title }}
      </template>
    </button>
  </li>
</template>

<script setup lang="ts">
import type {Slot} from 'vue'
import type {ClassValue} from '../types/AnyValuedAttributes'

/**
 * The nav items of BTabs (internal).
 *
 * BTabs renders its default slot, which creates the BTab children, and the nav items read what those
 * children registered (their classes, attrs, title slot). Rendering the nav items in their own
 * component keeps those reads out of BTabs' render: a child prop that is a new object on every render
 * (common with render functions or JSX) then only re-renders this component, instead of re-rendering
 * BTabs, which would render the slot again and loop.
 */
export interface TabsNavItem {
  id?: string
  internalId: string
  buttonId?: string
  title?: string
  titleComponent?: Slot | unknown
  titleItemClass?: ClassValue
  titleLinkClass?: ClassValue
  titleLinkAttrs?: Record<string, unknown>
  navItemClasses?: ClassValue
  disabled?: boolean
  active: boolean
}

const props = defineProps<{
  /** Read in this component's render, so BTabs' own render does not depend on the tabs */
  tabs: () => readonly TabsNavItem[]
  vertical: boolean
  noKeyNav: boolean
  activeNavLinkClass?: ClassValue
  inactiveNavLinkClass?: ClassValue
}>()

const emit = defineEmits<{
  'keynav': [event: KeyboardEvent, direction: number]
  'tab-click': [event: MouseEvent, index: number]
}>()
</script>
