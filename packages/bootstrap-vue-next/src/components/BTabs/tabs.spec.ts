import {enableAutoUnmount, flushPromises, mount} from '@vue/test-utils'
import {h, nextTick, ref} from 'vue'
import {afterEach, describe, expect, it, vi} from 'vitest'
import BTabs from './BTabs.vue'
import BTab from './BTab.vue'
import BFormInput from '../BFormInput/BFormInput.vue'
import BFormGroup from '../BFormGroup/BFormGroup.vue'

describe('tabs', () => {
  enableAutoUnmount(afterEach)

  it('tag is default div', () => {
    const wrapper = mount(BTabs)
    expect(wrapper.element.tagName).toBe('DIV')
  })

  it('tag is prop tag', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    expect(wrapper.element.tagName).toBe('SPAN')
  })

  it('attr id is undefined by default', () => {
    const wrapper = mount(BTabs)
    expect(wrapper.attributes('id')).toBeUndefined()
  })

  it('attr id is prop id', () => {
    const wrapper = mount(BTabs, {
      props: {id: 'foobar'},
    })
    expect(wrapper.attributes('id')).toBe('foobar')
  })

  it('has static class tabs', () => {
    const wrapper = mount(BTabs)
    expect(wrapper.classes()).toContain('tabs')
  })

  it('has class d-flex if prop vertical', async () => {
    const wrapper = mount(BTabs, {
      props: {vertical: true},
    })
    expect(wrapper.classes()).toContain('d-flex')
    await wrapper.setProps({vertical: false})
    expect(wrapper.classes()).not.toContain('d-flex')
  })

  it('has class align-items-start if prop vertical', async () => {
    const wrapper = mount(BTabs, {
      props: {vertical: true},
    })
    expect(wrapper.classes()).toContain('align-items-start')
    await wrapper.setProps({vertical: false})
    expect(wrapper.classes()).not.toContain('align-items-start')
  })

  // start beginning end div

  it('has first child div when prop end', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
    })
    const $div = wrapper.find('div')
    expect($div.exists()).toBe(true)
  })

  it('first child div has static class tab-content', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
    })
    const $div = wrapper.get('div')
    expect($div.classes()).toContain('tab-content')
  })

  it('first child div has classes from prop contentClass', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true, contentClass: ['foo']},
    })
    const $div = wrapper.get('div')
    expect($div.classes()).toContain('foo')
  })

  it('first child div has another div child when tabs empty', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
    })
    const $div = wrapper.get('div')
    const $div2 = $div.find('div')
    expect($div2.exists()).toBe(true)
  })

  it('first child div nested div child has static class tab-pane', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
    })
    const $div = wrapper.get('div')
    const $div2 = $div.get('div')
    expect($div2.classes()).toContain('tab-pane')
  })

  it('first child div nested div child has static class active', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
    })
    const $div = wrapper.get('div')
    const $div2 = $div.get('div')
    expect($div2.classes()).toContain('active')
  })

  it('first child div nested div child class card-body when prop card', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true, card: true},
    })
    const $div = wrapper.get('div')
    const $div2 = $div.get('div')
    expect($div2.classes()).toContain('card-body')
    await wrapper.setProps({card: false})
    expect($div2.classes()).not.toContain('card-body')
  })

  it('first child div nested div child renders slot empty', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
      slots: {empty: 'foobar'},
    })
    const $div = wrapper.get('div')
    const $div2 = $div.get('div')
    expect($div2.text()).toBe('foobar')
  })

  it('first child div has tab component when default slot', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
      slots: {default: () => h(BTab, {tag: 'small'}, () => 'foobar')},
    })
    await nextTick()
    const $div = wrapper.get('.tab-content')
    const $small = $div.find('small')
    expect($small.exists()).toBe(true)
  })

  it('first child div does not have empty div when default slot has tab', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', end: true},
      slots: {default: () => h(BTab, {tag: 'small'}, () => 'foobar')},
    })
    await nextTick()
    const $div = wrapper.get('.tab-content')
    // Verify no empty tab-pane divs are rendered when tabs have actual content
    const $emptyDiv = $div.findAll('div.tab-pane.active')
    expect($emptyDiv.length).toBe(0)
  })

  // end div

  it('first child div is next div if not prop end', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const $div = wrapper.find('div')
    expect($div.exists()).toBe(true)
  })

  it('next div has class card-header if prop card', async () => {
    const wrapper = mount(BTabs, {
      props: {card: true, tag: 'span'},
    })
    const $div = wrapper.get('div')
    expect($div.classes()).toContain('card-header')
    await wrapper.setProps({card: false})
    expect($div.classes()).not.toContain('card-header')
  })

  it('next div has class ms-auto when prop vertical and prop end', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', vertical: true},
    })
    const $div = wrapper.get('div')
    await wrapper.setProps({end: true})
    expect($div.classes()).toContain('ms-auto')
    await wrapper.setProps({end: false})
    expect($div.classes()).not.toContain('ms-auto')
    await wrapper.setProps({end: true, vertical: false})
    expect($div.classes()).not.toContain('ms-auto')
  })

  it('next div has classes from prop navWrapperClass', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', navWrapperClass: ['foo']},
    })
    const $div = wrapper.get('div')
    expect($div.classes()).toContain('foo')
  })

  it('next div has child ul', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const $div = wrapper.get('div')
    const $ul = $div.find('ul')
    expect($ul.exists()).toBe(true)
  })

  it('next div child ul has static class nav', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('nav')
  })

  it('next div child ul has class from prop navClass', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', navClass: ['foo']},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('foo')
  })

  it('next div child ul has static attr tablist', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.attributes('role')).toBe('tablist')
  })

  it('next div child ul has class nav-pills when prop pills', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', pills: true},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('nav-pills')
    await wrapper.setProps({pills: false})
    expect($ul.classes()).not.toContain('nav-pills')
  })

  it('next div child ul has class flex-column when prop vertical', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', vertical: true},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('flex-column')
    await wrapper.setProps({vertical: false})
    expect($ul.classes()).not.toContain('flex-column')
  })

  it('next div child ul has class me-3 when prop vertical', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', vertical: true},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('me-3')
    await wrapper.setProps({vertical: false})
    expect($ul.classes()).not.toContain('me-3')
  })

  it('next div child ul has class justify-content-{type} when prop align', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', align: 'end'},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('justify-content-end')
    await wrapper.setProps({align: undefined})
    expect($ul.classes()).not.toContain('justify-content-end')
  })

  it('next div child ul has class nav-fill when prop fill', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', fill: true},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('nav-fill')
    await wrapper.setProps({fill: false})
    expect($ul.classes()).not.toContain('nav-fill')
  })

  it('next div child ul has class card-header-tabs when prop card', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', card: true},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('card-header-tabs')
    await wrapper.setProps({card: false})
    expect($ul.classes()).not.toContain('card-header-tabs')
  })

  it('next div child ul has class nav-justified when prop justified', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', justified: true},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('nav-justified')
    await wrapper.setProps({justified: false})
    expect($ul.classes()).not.toContain('nav-justified')
  })

  it('next div child ul has class small when prop small', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', small: true},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('small')
    await wrapper.setProps({small: false})
    expect($ul.classes()).not.toContain('small')
  })

  it('next div child ul has class nav-tabs when not prop noNavStyle and not prop pills', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', noNavStyle: false, pills: false},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.classes()).toContain('nav-tabs')
    await wrapper.setProps({noNavStyle: true})
    expect($ul.classes()).not.toContain('nav-tabs')
    await wrapper.setProps({noNavStyle: false, pills: true})
    expect($ul.classes()).not.toContain('nav-tabs')
    await wrapper.setProps({noNavStyle: true, pills: true})
    expect($ul.classes()).not.toContain('nav-tabs')
  })

  it('next div child ul renders slot tabs-start', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', noNavStyle: false, pills: false},
      slots: {'tabs-start': 'foobar'},
    })
    const $div = wrapper.get('div')
    const $ul = $div.get('ul')
    expect($ul.text()).toBe('foobar')
  })

  // start beginning end div test duplication
  it('second child div is end div', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const [, $div] = wrapper.findAll('div')
    expect($div.exists()).toBe(true)
  })

  it('end div has static class tab-content', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const [, $div] = wrapper.findAll('div')
    expect($div.classes()).toContain('tab-content')
  })

  it('end div has classes from prop contentClass', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', contentClass: ['foo']},
    })
    const [, $div] = wrapper.findAll('div')
    expect($div.classes()).toContain('foo')
  })

  it('end div has another div child when tabs empty', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const [, $div] = wrapper.findAll('div')
    const $div2 = $div.find('div')
    expect($div2.exists()).toBe(true)
  })

  it('end div nested div child has static class tab-pane', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const [, $div] = wrapper.findAll('div')
    const $div2 = $div.get('div')
    expect($div2.classes()).toContain('tab-pane')
  })

  it('end div nested div child has static class active', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
    })
    const [, $div] = wrapper.findAll('div')
    const $div2 = $div.get('div')
    expect($div2.classes()).toContain('active')
  })

  it('end div nested div child class card-body when prop card', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', card: true},
    })
    const [, $div] = wrapper.findAll('div')
    const $div2 = $div.get('div')
    expect($div2.classes()).toContain('card-body')
    await wrapper.setProps({card: false})
    expect($div2.classes()).not.toContain('card-body')
  })

  it('end div nested div child renders slot empty', () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
      slots: {empty: 'foobar'},
    })
    const [, $div] = wrapper.findAll('div')
    const $div2 = $div.get('div')
    expect($div2.text()).toBe('foobar')
  })

  it('end div has tab component when default slot', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
      slots: {default: () => h(BTab, {tag: 'small'}, () => 'foobar')},
    })
    await nextTick()
    const $div = wrapper.get('.tab-content')
    const $small = $div.find('small')
    expect($small.exists()).toBe(true)
  })

  it('end div does not have empty div when default slot has tab', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span'},
      slots: {default: () => h(BTab, {tag: 'small'}, () => 'foobar')},
    })
    await nextTick()
    const $div = wrapper.get('.tab-content')
    const $emptyDiv = $div.findAll('div.tab-pane.active')
    expect($emptyDiv.length).toBe(0)
  })
  // end div

  it('renders in correct order when prop end', () => {
    const wrapper = mount(BTabs, {
      props: {end: true},
      slots: {'empty': 'empty', 'tabs-start': 'start'},
    })
    expect(wrapper.text()).toBe('emptystart')
  })

  it('renders in correct order when not prop end', () => {
    const wrapper = mount(BTabs, {
      props: {end: false},
      slots: {'empty': 'empty', 'tabs-start': 'start'},
    })
    expect(wrapper.text()).toBe('startempty')
  })

  it('renders content passed via', async () => {
    const msg = 'foobar'

    const HelloWorld = {
      template: ` 
      <BFormGroup label="msg">
        <BFormInput v-model="msg" />
        <slot :msg="msg"/>      
      </BFormGroup>`,
      data() {
        return {
          msg,
        }
      },
      components: {
        BFormInput,
        BFormGroup,
      },
    }

    const ComplexComponent = {
      template: `
      <HelloWorld v-slot="{msg}" class="mt-3">
        out of tabs: {{ msg }}
        <BTabs>
          <BTab title="First" active><p>{{msg}}</p></BTab>
        </BTabs>
      </HelloWorld>
      `,
      data() {
        return {}
      },
      components: {
        BTab,
        BTabs,
        HelloWorld,
      },
    }

    const wrapper = mount(ComplexComponent, {})
    const HelloWorldComponent = wrapper.findComponent({name: 'HelloWorld'})

    await HelloWorldComponent.setData({msg: 'bar'})

    expect(wrapper.findComponent({name: 'b-tab'}).find('p').text()).toBe('bar')
  })

  it('emits activate-tab with an object payload', async () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'first', title: 'First'}, () => 'one'),
          h(BTab, {id: 'second', title: 'Second'}, () => 'two'),
        ],
      },
    })

    const buttons = wrapper.findAll('button')
    await buttons[1].trigger('click')

    const payload = wrapper.emitted('activate-tab')?.[0]?.[0]
    expect(payload).toEqual({
      newTabId: 'second',
      prevTabId: 'first',
      newTabIndex: 1,
      prevTabIndex: 0,
      event: expect.any(Object),
    })
  })

  const ChildComp = {
    template: ` 
    <BTab :title="title" :id="id">
      {{ content }}
    </BTab>`,
    props: {
      title: {
        type: String,
        default: '',
      },
      content: {
        type: String,
        default: '',
      },
      id: {
        type: String,
        default: '',
      },
    },
    components: {
      BTab,
    },
  }
  const ParentComp = {
    template: ` 
    <BTabs>
      <slot />
    </BTabs>`,
    components: {
      BTabs,
    },
  }

  const ComplexComponent = {
    template: `
    <ParentComp v-model:index="index" v-model="id">
      <ChildComp v-for="tab in tabs" :id="tab.id" :key="tab.title" :title="tab.title" :content="tab.content" />
      <BTab id="i3" :title="'t3'" >c3</BTab>
    </ParentComp>
    <a href="#" id="add" @click="tabs.unshift({title: 't0', content: 'c0', id: 'i0'})">add</a>
    <a href="#" id="change" @click="id = 'i3'">change</a>
    <a href="#" id="change2" @click="index = 1">change2</a>
    `,
    data() {
      return {
        tabs: [
          {id: 'i1', title: 't1', content: 'c1'},
          {id: 'i2', title: 't2', content: 'c2'},
        ],
        index: 0,
        id: 'i1',
      }
    },
    components: {
      ParentComp,
      ChildComp,
      BTab,
    },
  }

  it('renders in complex structure', async () => {
    const wrapper = await mount(ComplexComponent, {})
    expect(wrapper.findComponent({name: 'b-tab'}).text()).toBe('c1')
    const $panes = wrapper.findAll('div.tab-pane')
    expect($panes[0].text()).toBe('c1')
    expect($panes[1].text()).toBe('c2')
    expect($panes[2].text()).toBe('c3')
    const $buttons = wrapper.findAll('button')
    expect($buttons[0].text()).toBe('t1')
    expect($buttons[0].classes()).toContain('active')
    expect($buttons[1].text()).toBe('t2')
    expect($buttons[1].classes()).not.toContain('active')
    expect($buttons[2].text()).toBe('t3')
    expect($buttons[2].classes()).not.toContain('active')
  })

  it('reactive in v-for and active to stay the same tab', async () => {
    const wrapper = await mount(ComplexComponent, {})
    expect(wrapper.findComponent({name: 'b-tab'}).text()).toBe('c1')
    await wrapper.find('#add').trigger('click')
    const $buttons = wrapper.findAll('button')
    expect($buttons[0].text()).toBe('t0')
    expect($buttons[0].classes()).not.toContain('active')
    expect($buttons[1].text()).toBe('t1')
    expect($buttons[1].classes()).toContain('active')
    expect(wrapper.vm.index).toBe(1)
  })

  it('active tab follow v-models', async () => {
    const wrapper = await mount(ComplexComponent, {})
    expect(wrapper.findComponent({name: 'b-tab'}).text()).toBe('c1')
    await wrapper.find('#change').trigger('click')

    let $buttons = wrapper.findAll('button')
    expect($buttons[0].classes()).not.toContain('active')
    expect($buttons[1].classes()).not.toContain('active')
    expect($buttons[2].classes()).toContain('active')
    expect(wrapper.vm.index).toBe(2)
    expect(wrapper.vm.id).toBe('i3')
    await wrapper.find('#change2').trigger('click')
    $buttons = wrapper.findAll('button')
    expect($buttons[0].classes()).not.toContain('active')
    expect($buttons[1].classes()).toContain('active')
    expect($buttons[2].classes()).not.toContain('active')
    expect(wrapper.vm.index).toBe(1)
    expect(wrapper.vm.id).toBe('i2')
  })

  it('selects correct tab with v-model:index and no explicit IDs', async () => {
    const TestComponent = {
      template: `
        <BTabs v-model:index="activeIndex">
          <BTab title="Tab 1">Content 1</BTab>
          <BTab title="Tab 2">Content 2</BTab>
          <BTab title="Tab 3">Content 3</BTab>
        </BTabs>
      `,
      data() {
        return {
          activeIndex: 1,
        }
      },
      components: {
        BTabs,
        BTab,
      },
    }

    const wrapper = mount(TestComponent)

    // Wait for children to register
    await nextTick()
    await nextTick()

    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBe(3)

    // Tab at index 1 (second tab) should be active
    expect(buttons[0].classes()).not.toContain('active')
    expect(buttons[1].classes()).toContain('active')
    expect(buttons[2].classes()).not.toContain('active')

    expect(wrapper.vm.activeIndex).toBe(1)
  })

  it('selects correct tab with v-model:index=0 and no explicit IDs', async () => {
    const TestComponent = {
      template: `
        <BTabs v-model:index="activeIndex">
          <BTab title="Tab 1">Content 1</BTab>
          <BTab title="Tab 2">Content 2</BTab>
          <BTab title="Tab 3">Content 3</BTab>
        </BTabs>
      `,
      data() {
        return {
          activeIndex: 0,
        }
      },
      components: {
        BTabs,
        BTab,
      },
    }

    const wrapper = mount(TestComponent)

    // Wait for children to register
    await nextTick()
    await nextTick()

    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBe(3)

    // Tab at index 0 (first tab) should be active
    expect(buttons[0].classes()).toContain('active')
    expect(buttons[1].classes()).not.toContain('active')
    expect(buttons[2].classes()).not.toContain('active')

    expect(wrapper.vm.activeIndex).toBe(0)
  })

  it('selects correct tab with v-model:index when only some tabs have explicit IDs', async () => {
    // Regression for #2773. A single ID-bearing sibling used to make the whole
    // list look as though it had explicit IDs, which skipped the
    // delayed-selection path the ID-less target tab needed. Its generated ID
    // was then read before the child registered, failed to match afterwards,
    // and the selection fell back to the first tab.
    const TestComponent = {
      template: `
        <BTabs v-model:index="activeIndex">
          <BTab title="Tab 1">Content 1</BTab>
          <BTab id="explicit-tab" title="Tab 2">Content 2</BTab>
          <BTab title="Tab 3">Content 3</BTab>
        </BTabs>
      `,
      data() {
        return {
          activeIndex: 2,
        }
      },
      components: {
        BTabs,
        BTab,
      },
    }

    const wrapper = mount(TestComponent)

    await nextTick()
    await nextTick()

    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBe(3)

    expect(buttons[0].classes()).not.toContain('active')
    expect(buttons[1].classes()).not.toContain('active')
    expect(buttons[2].classes()).toContain('active')

    expect(wrapper.vm.activeIndex).toBe(2)
  })

  it('selects an explicitly-ID-ed tab by index alongside ID-less siblings', async () => {
    // The other half of the mixed case: the target does carry an explicit ID,
    // so no delay is needed. Paired with the test above so that a fix which
    // simply always delays cannot satisfy both.
    const TestComponent = {
      template: `
        <BTabs v-model:index="activeIndex">
          <BTab title="Tab 1">Content 1</BTab>
          <BTab id="explicit-tab" title="Tab 2">Content 2</BTab>
          <BTab title="Tab 3">Content 3</BTab>
        </BTabs>
      `,
      data() {
        return {
          activeIndex: 1,
        }
      },
      components: {
        BTabs,
        BTab,
      },
    }

    const wrapper = mount(TestComponent)

    await nextTick()
    await nextTick()

    const buttons = wrapper.findAll('button')
    expect(buttons[1].classes()).toContain('active')
    expect(wrapper.vm.activeIndex).toBe(1)
  })

  // --- Nav underline class ---

  it('next div child ul has class nav-underline when prop underline', async () => {
    const wrapper = mount(BTabs, {
      props: {tag: 'span', underline: true},
    })
    const $ul = wrapper.get('ul')
    expect($ul.classes()).toContain('nav-underline')
    await wrapper.setProps({underline: false})
    expect($ul.classes()).not.toContain('nav-underline')
  })

  it('does not have nav-tabs class when underline is true', () => {
    const wrapper = mount(BTabs, {
      props: {underline: true},
    })
    const $ul = wrapper.get('ul')
    expect($ul.classes()).not.toContain('nav-tabs')
  })

  // --- Card-header-pills class ---

  it('has class card-header-pills when card and pills', async () => {
    const wrapper = mount(BTabs, {
      props: {card: true, pills: true},
    })
    const $ul = wrapper.get('ul')
    expect($ul.classes()).toContain('card-header-pills')
    await wrapper.setProps({pills: false})
    expect($ul.classes()).not.toContain('card-header-pills')
  })

  it('does not have card-header-tabs when card and pills', () => {
    const wrapper = mount(BTabs, {
      props: {card: true, pills: true},
    })
    const $ul = wrapper.get('ul')
    expect($ul.classes()).not.toContain('card-header-tabs')
  })

  // --- Aria orientation ---

  it('has aria-orientation horizontal by default', () => {
    const wrapper = mount(BTabs)
    const $ul = wrapper.get('ul')
    expect($ul.attributes('aria-orientation')).toBe('horizontal')
  })

  it('has aria-orientation vertical when prop vertical', async () => {
    const wrapper = mount(BTabs, {
      props: {vertical: true},
    })
    const $ul = wrapper.get('ul')
    expect($ul.attributes('aria-orientation')).toBe('vertical')
    await wrapper.setProps({vertical: false})
    expect($ul.attributes('aria-orientation')).toBe('horizontal')
  })

  // --- Tab button rendering ---

  it('renders nav buttons for each tab', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
          h(BTab, {id: 'tab-3', title: 'Third'}, () => 'three'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBe(3)
  })

  it('tab buttons have class nav-link', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    const button = wrapper.get('button')
    expect(button.classes()).toContain('nav-link')
  })

  it('tab buttons have role tab', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    const button = wrapper.get('button')
    expect(button.attributes('role')).toBe('tab')
  })

  it('tab buttons have type button', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    const button = wrapper.get('button')
    expect(button.attributes('type')).toBe('button')
  })

  it('tab buttons have aria-controls matching tab id', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    const button = wrapper.get('button')
    expect(button.attributes('aria-controls')).toBe('tab-1')
  })

  it('active tab button has aria-selected true', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].attributes('aria-selected')).toBe('true')
    expect(buttons[1].attributes('aria-selected')).toBe('false')
  })

  it('disabled tab button has disabled attribute', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second', disabled: true}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].attributes('disabled')).toBeUndefined()
    expect(buttons[1].attributes('disabled')).toBeDefined()
  })

  it('tab button has tabindex -1 when not active and noKeyNav is false', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    // Active tab has no tabindex (natural)
    expect(buttons[0].attributes('tabindex')).toBeUndefined()
    // Inactive tab has tabindex -1
    expect(buttons[1].attributes('tabindex')).toBe('-1')
  })

  it('tab button has no tabindex attribute when noKeyNav is true', () => {
    const wrapper = mount(BTabs, {
      props: {noKeyNav: true},
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].attributes('tabindex')).toBeUndefined()
    expect(buttons[1].attributes('tabindex')).toBeUndefined()
  })

  // --- Tab title rendering ---

  it('tab button renders title from prop', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'My Title'}, () => 'content')],
      },
    })
    const button = wrapper.get('button')
    expect(button.text()).toBe('My Title')
  })

  it('tab button renders title from title slot', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1'}, {default: () => 'content', title: () => 'Slot Title'}),
        ],
      },
    })
    const button = wrapper.get('button')
    expect(button.text()).toBe('Slot Title')
  })

  // --- Tab nav item classes ---

  it('nav item li has class nav-item', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    const li = wrapper.get('li')
    expect(li.classes()).toContain('nav-item')
  })

  it('nav item li has role presentation', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    const li = wrapper.get('li')
    expect(li.attributes('role')).toBe('presentation')
  })

  it('nav item li has titleItemClass', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First', titleItemClass: 'custom-item'}, () => 'one'),
        ],
      },
    })
    const li = wrapper.get('li')
    expect(li.classes()).toContain('custom-item')
  })

  it('tab button has titleLinkClass', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First', titleLinkClass: 'custom-link'}, () => 'one'),
        ],
      },
    })
    const button = wrapper.get('button')
    expect(button.classes()).toContain('custom-link')
  })

  it('tab button has titleLinkAttrs', () => {
    const linkAttrs = {'data-custom': 'value'}
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First', titleLinkAttrs: linkAttrs}, () => 'one'),
        ],
      },
    })
    const button = wrapper.get('button')
    expect(button.attributes('data-custom')).toBe('value')
  })

  // --- activeNavItemClass / inactiveNavItemClass ---

  it('active tab button has activeNavItemClass', () => {
    const wrapper = mount(BTabs, {
      props: {activeNavItemClass: 'nav-active'},
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).toContain('nav-active')
    expect(buttons[1].classes()).not.toContain('nav-active')
  })

  it('inactive tab button has inactiveNavItemClass', () => {
    const wrapper = mount(BTabs, {
      props: {inactiveNavItemClass: 'nav-inactive'},
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).not.toContain('nav-inactive')
    expect(buttons[1].classes()).toContain('nav-inactive')
  })

  // --- navItemClass ---

  it('all tab buttons have navItemClass', () => {
    const wrapper = mount(BTabs, {
      props: {navItemClass: 'all-nav'},
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).toContain('all-nav')
    expect(buttons[1].classes()).toContain('all-nav')
  })

  // --- activeNavLinkClass / inactiveNavLinkClass ---

  it('active tab button has activeNavLinkClass', () => {
    const wrapper = mount(BTabs, {
      props: {activeNavLinkClass: 'link-active'},
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).toContain('link-active')
    expect(buttons[1].classes()).not.toContain('link-active')
  })

  it('inactive tab button has inactiveNavLinkClass', () => {
    const wrapper = mount(BTabs, {
      props: {inactiveNavLinkClass: 'link-inactive'},
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).not.toContain('link-inactive')
    expect(buttons[1].classes()).toContain('link-inactive')
  })

  // --- Tab click to activate ---

  it('clicking tab button activates the tab', async () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    await nextTick()

    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).toContain('active')
    expect(buttons[1].classes()).not.toContain('active')

    await buttons[1].trigger('click')
    await nextTick()

    expect(buttons[0].classes()).not.toContain('active')
    expect(buttons[1].classes()).toContain('active')
  })

  // --- Disabled tab is skipped ---

  it('first enabled tab is selected when first tab is disabled', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First', disabled: true}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
          h(BTab, {id: 'tab-3', title: 'Third'}, () => 'three'),
        ],
      },
    })

    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).not.toContain('active')
    expect(buttons[1].classes()).toContain('active')
  })

  // --- tabs-end slot ---

  it('renders tabs-end slot in the ul', () => {
    const wrapper = mount(BTabs, {
      slots: {'tabs-end': 'endslot'},
    })
    const $ul = wrapper.get('ul')
    expect($ul.text()).toContain('endslot')
  })

  it('renders both tabs-start and tabs-end slots', () => {
    const wrapper = mount(BTabs, {
      slots: {'tabs-start': 'start', 'tabs-end': 'end'},
    })
    const $ul = wrapper.get('ul')
    expect($ul.text()).toContain('start')
    expect($ul.text()).toContain('end')
  })

  // --- noFade provided to children ---

  it('tab panes have fade class when noFade is false', async () => {
    const wrapper = mount(BTabs, {
      props: {noFade: false},
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    await nextTick()
    const pane = wrapper.get('.tab-pane')
    expect(pane.classes()).toContain('fade')
  })

  it('tab panes do not have fade class when noFade is true', async () => {
    const wrapper = mount(BTabs, {
      props: {noFade: true},
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
      },
    })
    await nextTick()
    const pane = wrapper.get('.tab-pane')
    expect(pane.classes()).not.toContain('fade')
  })

  // --- activate-tab event cancellation ---

  it('activate-tab event can be cancelled', async () => {
    const CancelTestComponent = {
      template: `
        <BTabs @activate-tab="onActivateTab">
          <BTab id="tab-1" title="First">one</BTab>
          <BTab id="tab-2" title="Second">two</BTab>
        </BTabs>
      `,
      data() {
        return {
          shouldPrevent: false,
        }
      },
      methods: {
        onActivateTab(payload: {event: {preventDefault: () => void}}) {
          if (this.shouldPrevent) {
            payload.event.preventDefault()
          }
        },
      },
      components: {BTabs, BTab},
    }

    const wrapper = mount(CancelTestComponent)
    await nextTick()
    await nextTick()

    const buttons = wrapper.findAll('button')
    // First tab is active
    expect(buttons[0].classes()).toContain('active')

    // Now enable prevention before clicking
    await wrapper.setData({shouldPrevent: true})

    // Try clicking second tab
    await buttons[1].trigger('click')
    await nextTick()

    // Should remain on first tab since event was prevented
    expect(buttons[0].classes()).toContain('active')
    expect(buttons[1].classes()).not.toContain('active')
  })

  // --- Tab id attribute on button ---

  it('tab button has id from buttonId prop', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First', buttonId: 'my-btn'}, () => 'one')],
      },
    })
    const button = wrapper.get('button')
    expect(button.attributes('id')).toBe('my-btn')
  })

  // --- Default active tab ---

  it('first non-disabled tab is active by default', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second'}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).toContain('active')
  })

  it('tab with active prop is active on mount', () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {id: 'tab-1', title: 'First'}, () => 'one'),
          h(BTab, {id: 'tab-2', title: 'Second', active: true}, () => 'two'),
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).not.toContain('active')
    expect(buttons[1].classes()).toContain('active')
  })

  // --- v-model (activeId) ---

  it('selects tab by v-model (id)', async () => {
    const TestComponent = {
      template: `
        <BTabs v-model="activeId">
          <BTab id="tab-a" title="Tab A">Content A</BTab>
          <BTab id="tab-b" title="Tab B">Content B</BTab>
        </BTabs>
      `,
      data() {
        return {activeId: 'tab-b'}
      },
      components: {BTabs, BTab},
    }

    const wrapper = mount(TestComponent)
    await nextTick()
    await nextTick()

    const buttons = wrapper.findAll('button')
    expect(buttons[0].classes()).not.toContain('active')
    expect(buttons[1].classes()).toContain('active')
  })

  // --- Tabs added after mount ---

  describe('tabs added after mount', () => {
    type LateTab = {title: string; id?: string; disabled?: boolean}
    const leave: LateTab = {title: 'Leave'}
    const salary: LateTab = {title: 'Salary'}
    const documents: LateTab = {title: 'Documents'}

    // Like a page that renders its tabs with v-for after an API call
    const mountTabs = async (tabs: LateTab[], start: {index?: number; id?: string} = {}) => {
      const events: string[] = []
      const model = [
        start.id !== undefined && 'v-model="id"',
        start.index !== undefined && 'v-model:index="index"',
      ]
      const wrapper = mount({
        template: `
          <BTabs
            ${model.filter(Boolean).join(' ')}
            @update:model-value="log('update:modelValue')"
            @update:index="log('update:index')"
            @activate-tab="onActivateTab"
          >
            <BTab v-for="tab in tabs" :key="tab.title" v-bind="tab">{{ tab.title }} content</BTab>
          </BTabs>
        `,
        data: () => ({tabs, id: start.id, index: start.index, prevent: false}),
        methods: {
          log: (name: string) => events.push(name),
          onActivateTab({event}: {event: Event}) {
            events.push('activate-tab')
            if (this.prevent) event.preventDefault()
          },
        },
        components: {
          BTabs,
          BTab,
        },
      })
      await flushPromises()
      const load = async (value: LateTab[]) => {
        events.length = 0
        await wrapper.setData({tabs: value})
        await flushPromises()
      }
      const active = () =>
        wrapper.findAll('.nav-link.active, .tab-pane.active').map((el) => el.text())
      return {vm: wrapper.vm, load, active, events}
    }

    it('selects the first tab and emits each event once', async () => {
      const {load, active, events} = await mountTabs([])
      await load([leave, salary, documents])
      expect(active()).toEqual(['Leave', 'Leave content'])
      expect(events).toEqual(['update:index', 'activate-tab', 'update:modelValue'])
      await load([leave, salary, documents, {title: 'Reviews'}])
      expect(events).toEqual([])
    })

    it('keeps the events of tabs that are there from the start', async () => {
      const {events} = await mountTabs([{...leave, id: 'leave'}], {index: -1})
      expect(events).toEqual(['update:index', 'activate-tab', 'update:modelValue'])
    })

    it.each([
      [-1, 'Leave', 0],
      [0, 'Leave', 0],
      [1, 'Salary', 1],
    ])('with v-model:index %s selects the %s tab', async (index, title, newIndex) => {
      const {vm, load, active} = await mountTabs([], {index})
      await load([leave, salary, documents])
      expect(active()).toEqual([title, `${title} content`])
      expect(vm.index).toBe(newIndex)
    })

    it.each([1, 2])('keeps the tab that the parent selects %s ticks later', async (ticks) => {
      const {vm, active} = await mountTabs([], {index: 0})
      vm.tabs = [leave, salary, documents]
      for (let i = 0; i < ticks; i++) await nextTick()
      vm.index = 2
      await flushPromises()
      expect(active()).toEqual(['Documents', 'Documents content'])
      expect(vm.index).toBe(2)
    })

    it('waits for the tab at the index', async () => {
      const {vm, load, active} = await mountTabs([leave], {index: 2})
      await load([leave, salary])
      expect(active()).toEqual([])
      expect(vm.index).toBe(2)
      await load([leave, salary, documents])
      expect(active()).toEqual(['Documents', 'Documents content'])
    })

    it('selects no tab when activate-tab is prevented', async () => {
      const {vm, load, active} = await mountTabs([])
      vm.prevent = true
      await load([leave, salary])
      expect(active()).toEqual([])
    })

    it('counts the index in the order on the page', async () => {
      const {vm, load, active} = await mountTabs([documents], {index: 1})
      await load([leave, salary, documents])
      expect(active()).toEqual(['Salary', 'Salary content'])
      expect(vm.index).toBe(1)
    })

    it('waits for the tab with the v-model id', async () => {
      const {vm, load, active} = await mountTabs([], {id: 'salary'})
      await load([{...leave, id: 'leave'}])
      expect(active()).toEqual([])
      expect(vm.id).toBe('salary')
      await load([
        {...leave, id: 'leave'},
        {...salary, id: 'salary'},
      ])
      expect(active()).toEqual(['Salary', 'Salary content'])
    })

    it('skips disabled tabs', async () => {
      const {vm, load, active} = await mountTabs([], {index: 0})
      await load([{...leave, disabled: true}])
      expect(active()).toEqual([])
      expect(vm.index).toBe(0)
      await load([{...leave, disabled: true}, salary])
      expect(active()).toEqual(['Salary', 'Salary content'])
    })

    it('selects the first tab when disabled tabs are replaced', async () => {
      const {load, active} = await mountTabs([], {index: 0})
      await load([{...leave, disabled: true}])
      await load([salary, documents])
      expect(active()).toEqual(['Salary', 'Salary content'])
    })

    it('selects a tab again when the tabs are cleared and loaded again', async () => {
      const {load, active} = await mountTabs([leave, salary], {index: 1})
      await load([])
      await load([leave, salary])
      expect(active()).toEqual(['Leave', 'Leave content'])
    })

    it('still selects the first tab when the active tab is replaced', async () => {
      const {load, active} = await mountTabs([leave])
      await load([salary, documents])
      expect(active()).toEqual(['Salary', 'Salary content'])
    })
  })

  // --- Inline values in dynamic slots ---

  it('does not re-render endlessly with an inline @click and forwarded slots', async () => {
    const clicks: number[] = []
    // Regression for #2989. A `<slot />` inside a tab's #title compiles the BTabs
    // slots as forwarded (`_: 3`), so every BTabs render runs them again and creates
    // a new inline click handler.
    const TestComponent = {
      setup: () => () =>
        h(BTabs, null, {
          default: () =>
            [0, 1].map((index) =>
              h(
                BTab,
                {key: index, onClick: () => clicks.push(index)},
                {title: () => `Tab ${index}`, default: () => `content ${index}`}
              )
            ),
          _: 3,
        }),
    }
    const wrapper = mount(TestComponent)
    await nextTick()
    await nextTick()

    await wrapper.findAll('button')[1].trigger('click')
    expect(clicks).toEqual([1])
    expect(wrapper.findAll('button')[1].classes()).toContain('active')
  })

  it('does not activate a tab whose @click handler calls preventDefault', async () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, {title: 'First'}, () => 'one'),
          h(
            BTab,
            {title: 'Second', onClick: (event: Event) => event.preventDefault()},
            () => 'two'
          ),
        ],
      },
    })
    await nextTick()

    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.findAll('button')[0].classes()).toContain('active')
    expect(wrapper.findAll('button')[1].classes()).not.toContain('active')
  })

  it.each([
    ['titleLinkAttrs', () => ({titleLinkAttrs: {'data-test': 'link'}})],
    ['titleItemClass', () => ({titleItemClass: ['item-class']})],
    ['titleLinkClass', () => ({titleLinkClass: {'link-class': true}})],
  ])('does not re-render endlessly with an inline %s object', async (_, makeProps) => {
    // Like an inline object in a template, the slot creates a new object on every run.
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [
          h(BTab, makeProps(), {title: () => 'First', default: () => 'one'}),
          h(BTab, {title: 'Second'}, () => 'two'),
        ],
      },
    })
    await nextTick()

    expect(wrapper.findAll('button')[0].text()).toBe('First')
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.findAll('button')[1].classes()).toContain('active')
  })

  it('updates a title slot that renders a value from the parent render', async () => {
    const label = ref('A')
    const TestComponent = {
      setup: () => () => {
        const text = label.value
        return h(BTabs, null, {
          default: () => [
            h(BTab, {key: 0}, {title: () => `Title ${text}`, default: () => 'one'}),
            h(BTab, {key: 1, title: 'Second'}, () => 'two'),
          ],
          _: 3,
        })
      },
    }
    const wrapper = mount(TestComponent)
    await nextTick()

    label.value = 'B'
    await nextTick()
    await nextTick()
    expect(wrapper.findAll('button')[0].text()).toBe('Title B')

    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.findAll('button')[0].text()).toBe('Title B')
  })

  it('falls back to the title prop when a conditional title slot is removed', async () => {
    const showTitleSlot = ref(true)
    const TestComponent = {
      setup: () => () =>
        h(BTabs, null, {
          default: () => [
            h(
              BTab,
              {key: 0, title: 'Prop title'},
              showTitleSlot.value
                ? {title: () => 'Slot title', default: () => 'one'}
                : {default: () => 'one'}
            ),
          ],
          _: 3,
        }),
    }
    const wrapper = mount(TestComponent)
    await nextTick()
    expect(wrapper.find('button').text()).toBe('Slot title')

    showTitleSlot.value = false
    await nextTick()
    await nextTick()
    expect(wrapper.find('button').text()).toBe('Prop title')
  })

  // --- Empty slot when no tabs ---

  it('shows empty slot when no tabs are provided', () => {
    const wrapper = mount(BTabs, {
      slots: {empty: 'No tabs available'},
    })
    expect(wrapper.text()).toContain('No tabs available')
  })

  it('does not show empty slot when tabs are provided', async () => {
    const wrapper = mount(BTabs, {
      slots: {
        default: () => [h(BTab, {id: 'tab-1', title: 'First'}, () => 'one')],
        empty: 'No tabs available',
      },
    })
    await nextTick()
    expect(wrapper.text()).not.toContain('No tabs available')
  })

  // A render-function slot passes new objects and functions to BTab on every render. BTabs used to
  // read them in its own render, so rendering the slot re-triggered BTabs ("Maximum recursive updates")
  it('does not loop when render-function tabs pass new attrs, handlers and title slots each render', async () => {
    const errorHandler = vi.fn<(err: unknown) => void>()
    const onClick = vi.fn<(id: string) => void>()
    const wrapper = mount(BTabs, {
      global: {config: {errorHandler}},
      slots: {
        default: () => [
          h(
            BTab,
            {
              id: 'tab-1',
              titleItemClass: ['item'],
              titleLinkAttrs: {class: 'link', style: {margin: '1px'}},
              onClick: () => onClick('tab-1'),
            },
            {default: () => 'one', title: () => 'First'}
          ),
          h(
            BTab,
            {
              id: 'tab-2',
              titleItemClass: ['item'],
              titleLinkAttrs: {class: 'link'},
              onClick: () => onClick('tab-2'),
            },
            {default: () => 'two', title: () => 'Second'}
          ),
        ],
      },
    })
    await nextTick()

    const buttons = wrapper.findAll('button')
    expect(buttons).toHaveLength(2)
    expect(wrapper.get('li').classes()).toContain('item')
    expect(buttons[0]?.classes()).toContain('link')
    expect(buttons[0]?.text()).toBe('First')

    await buttons[1]?.trigger('click')
    await nextTick()

    expect(onClick).toHaveBeenCalledWith('tab-2')
    expect(wrapper.findAll('button')[1]?.classes()).toContain('active')
    expect(errorHandler).not.toHaveBeenCalled()
  })
})
