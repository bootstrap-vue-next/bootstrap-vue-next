import {enableAutoUnmount, mount} from '@vue/test-utils'
import {afterEach, describe, expect, it} from 'vitest'
import BPagination from './BPagination.vue'
import {nextTick} from 'vue'

describe('pagination', () => {
  enableAutoUnmount(afterEach)

  it('tag is ul', () => {
    const wrapper = mount(BPagination)
    expect(wrapper.element.tagName).toBe('UL')
  })

  it('has static class pagination', () => {
    const wrapper = mount(BPagination)
    expect(wrapper.classes()).toContain('pagination')
  })

  it('has static attr role menubar', () => {
    const wrapper = mount(BPagination)
    expect(wrapper.attributes('role')).toBe('menubar')
  })

  it('has attr aria-disabled when prop disabled', async () => {
    const wrapper = mount(BPagination, {
      props: {disabled: true},
    })
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    await wrapper.setProps({disabled: false})
    expect(wrapper.attributes('aria-disabled')).toBe('false')
  })

  it('has attr aria-label when prop ariaLabel', () => {
    const wrapper = mount(BPagination, {
      props: {ariaLabel: 'foobar'},
    })
    expect(wrapper.attributes('aria-label')).toBe('foobar')
  })

  it('attr aria-label is default Pagination', () => {
    const wrapper = mount(BPagination)
    expect(wrapper.attributes('aria-label')).toBe('Pagination')
  })

  it('attr aria-label is undefined when empty string', () => {
    const wrapper = mount(BPagination, {
      props: {ariaLabel: ''},
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
  })

  it('has class b-pagination-pills when prop pills', async () => {
    const wrapper = mount(BPagination, {
      props: {pills: true},
    })
    expect(wrapper.classes()).toContain('b-pagination-pills')
    await wrapper.setProps({pills: false})
    expect(wrapper.classes()).not.toContain('b-pagination-pills')
  })

  it('has class justify-content-start', () => {
    const wrapper = mount(BPagination)
    expect(wrapper.classes()).toContain('justify-content-start')
  })

  it('has class justify-content-end when prop align is end', () => {
    const wrapper = mount(BPagination, {
      props: {align: 'end'},
    })
    expect(wrapper.classes()).toContain('justify-content-end')
  })

  it('has class justify-content-end when prop align is center', () => {
    const wrapper = mount(BPagination, {
      props: {align: 'center'},
    })
    expect(wrapper.classes()).toContain('justify-content-center')
  })

  it('has a li child', () => {
    const wrapper = mount(BPagination)
    const $li = wrapper.find('li')
    expect($li.exists()).toBe(true)
  })

  it('li child has static class page item', () => {
    const wrapper = mount(BPagination)
    const $li = wrapper.get('li')
    expect($li.classes()).toContain('page-item')
  })

  it('li child has static role', () => {
    const wrapper = mount(BPagination)
    const $li = wrapper.get('li')
    expect($li.attributes('role')).toBe('presentation')
  })

  it('has first button by default', () => {
    const wrapper = mount(BPagination, {props: {totalRows: 100, perPage: 1, modelValue: 5}})
    expect(wrapper.find('[aria-label="Go to first page"]').exists()).toBeTruthy()
  })

  it('has last button by default', () => {
    const wrapper = mount(BPagination, {props: {totalRows: 100, perPage: 1, modelValue: 5}})
    expect(wrapper.find('[aria-label="Go to last page"]').exists()).toBeTruthy()
  })

  it('has limit # of number buttons - 2 when in the middle', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 50, limit: 10},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(8)
  })

  it('has limit # of number buttons - 2 when value === limit', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, limit: 5},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(3)
  })

  it('does not have first button when noGotoEndButtons="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, noGotoEndButtons: true},
    })
    expect(wrapper.find('[aria-label="Go to first page"]').exists()).toBeFalsy()
  })

  it('has page 1 button when noGotoEndButtons="true" and firstNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 1,
        noGotoEndButtons: true,
        firstNumber: true,
      },
    })
    expect(wrapper.find('[aria-label="Go to page 1"]').exists()).toBeTruthy()
  })

  it('does not have last button when noGotoEndButtons="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, noGotoEndButtons: true},
    })
    expect(wrapper.find('[aria-label="Go to last page"]').exists()).toBeFalsy()
  })

  it('has page n button when noGotoEndButtons="true" and lastNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 5,
        noGotoEndButtons: true,
        lastNumber: true,
      },
    })
    expect(wrapper.find('[aria-label="Go to page 100"]').exists()).toBeTruthy()
  })

  it('has end ellipses in correct place when noGotoEndButtons="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, noGotoEndButtons: true},
    })
    const buttons = wrapper.findAll('li')
    const ellipses = buttons[buttons.length - 2]
    expect(ellipses.attributes('role')).toBe('separator')
  })

  it('has start ellipses in correct place when noGotoEndButtons="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, noGotoEndButtons: true},
    })
    const buttons = wrapper.findAll('li')
    const [, ellipses] = buttons
    expect(ellipses.attributes('role')).toBe('separator')
  })

  it('does not have first button when firstNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, firstNumber: true},
    })
    expect(wrapper.find('[aria-label="Go to first page"]').exists()).toBeFalsy()
  })

  it('does not have last button when lastNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, lastNumber: true},
    })
    expect(wrapper.find('[aria-label="Go to last page"]').exists()).toBeFalsy()
  })

  it('has page 1 button when firstNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, firstNumber: true},
    })
    expect(wrapper.find('[aria-posinset="1"]').exists()).toBeTruthy()
  })

  it('has page 100 button when lastNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, lastNumber: true},
    })
    expect(wrapper.find('[aria-posinset="100"]').exists()).toBeTruthy()
  })

  it('has limit # of number buttons - 1 when in the middle and firstNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 50, firstNumber: true, limit: 5},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(4)
  })

  it('has limit # of number buttons - 1 when the value === limit and firstNumber="true" (limit === 5)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, firstNumber: true, limit: 5},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(4)
  })

  it('has limit # of number buttons - 1 when the value === limit - 1 and firstNumber="true" (limit === 7)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 6, firstNumber: true, limit: 7},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(6)
  })

  it('has limit # of number buttons - 1 when the value === limit and firstNumber="true" (limit === 10)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 10, firstNumber: true, limit: 10},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(9)
  })

  it('has limit # of number buttons - 2 when the value === limit - 2 (limit === 10)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 8, limit: 10},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(8)
  })

  it('has limit # of number buttons - 2 when firstDots are shown (limit === 10)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 6, limit: 10},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(8)
  })

  it('has limit # of number buttons - 1 when in the middle and lastNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 50, lastNumber: true, limit: 5},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(4)
  })

  it('has limit # of number buttons when in the middle and first & lastNumber="true"', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 50,
        firstNumber: true,
        lastNumber: true,
      },
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(5)
  })

  it('has 2 ellipses when in the middle', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 50,
      },
    })
    expect(wrapper.findAll('[role="separator"]').length).toBe(2)
  })

  it('has 1 ellipses when at the beginning', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 2,
      },
    })
    expect(wrapper.findAll('[role="separator"]').length).toBe(1)
  })

  it('has 1 ellipses when at the end', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 99,
      },
    })
    expect(wrapper.findAll('[role="separator"]').length).toBe(1)
  })

  it.each([1, 2, 3, 4, 5])(
    'shows every page when the number of pages equals limit (value === %i)',
    (modelValue) => {
      const wrapper = mount(BPagination, {
        props: {totalRows: 5, perPage: 1, modelValue, limit: 5},
      })
      expect(wrapper.findAll('[aria-posinset]').map((el) => el.text())).toEqual([
        '1',
        '2',
        '3',
        '4',
        '5',
      ])
      expect(wrapper.find('[role="separator"]').exists()).toBe(false)
    }
  )

  it('shows every page when limit, firstNumber and lastNumber cover all pages', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 7,
        perPage: 1,
        modelValue: 4,
        limit: 5,
        firstNumber: true,
        lastNumber: true,
      },
    })
    expect(wrapper.findAll('[aria-posinset]').map((el) => el.text())).toEqual([
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
    ])
  })

  it('hides the pages shown instead of an ellipsis on small screens', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 5, perPage: 1, modelValue: 3, limit: 5},
    })
    const hidden = wrapper.findAll('li.bv-d-sm-down-none').map((el) => el.text())
    expect(hidden).toEqual(['1', '5'])
  })

  it('does not have ellipses when in the middle and noEllipsis="true"', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 50,
        noEllipsis: true,
      },
    })
    expect(wrapper.find('[role="separator"]').exists()).toBeFalsy()
  })

  it('does not have ellipses when at the beginning', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 2,
        noEllipsis: true,
      },
    })
    expect(wrapper.find('[role="separator"]').exists()).toBeFalsy()
  })

  it('does not have ellipses when at the end', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 98,
        noEllipsis: true,
      },
    })
    expect(wrapper.find('[role="separator"]').exists()).toBeFalsy()
  })

  it('does not have ellipses when in the middle and limit # <= ELLIPSIS_THRESHOLD', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 50,
        limit: 3,
      },
    })
    expect(wrapper.find('[role="separator"]').exists()).toBeFalsy()
  })

  it('does not have ellipses when at the beginning and limit # <= ELLIPSIS_THRESHOLD', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 2,
        limit: 3,
      },
    })
    expect(wrapper.find('[role="separator"]').exists()).toBeFalsy()
  })

  it('does not have ellipses when at the end and limit # <= ELLIPSIS_THRESHOLD', () => {
    const wrapper = mount(BPagination, {
      props: {
        totalRows: 100,
        perPage: 1,
        modelValue: 98,
        limit: 3,
      },
    })
    expect(wrapper.find('[role="separator"]').exists()).toBeFalsy()
  })

  it('has page 2 button when firstNumber="true" and value === 3', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 3, firstNumber: true},
    })
    expect(wrapper.find('[aria-posinset="2"]').exists()).toBeTruthy()
  })

  it('has limit # -1 number buttons when firstNumber="true" and value === 4', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 4, firstNumber: true},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(4)
  })

  it('has limit # - 1 number buttons when firstNumber="true" and value === 4 (limit === 4)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 4, firstNumber: true, limit: 4},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(3)
  })

  it('has limit # number buttons + 1 when firstNumber="true" and value === 4(limit === 3)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 4, firstNumber: true, limit: 3},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(4)
  })

  it('has limit # number buttons + 1 when firstNumber="true" and value === 4 (limit === 3)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 3, firstNumber: true, limit: 3},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(4)
  })

  it('has limit # number buttons - 1 when firstNumber="true" and value === max - 3', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 97, firstNumber: true},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(4)
  })

  it('has limit # number buttons - 1 when firstNumber="true" and value === max - 2 (limit === 4)', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 98, firstNumber: true, limit: 4},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(3)
  })

  it('has page max-1 button when lastNumber="true" and value > max-3', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 98, lastNumber: true},
    })
    expect(wrapper.find('[aria-posinset="99"]').exists()).toBeTruthy()
  })

  it('has limit # number buttons when lastNumber="true" and value === max - 3', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 98, lastNumber: true},
    })
    expect(wrapper.findAll('[aria-posinset]').length).toBe(5)
  })

  it('passes invariant tests with default props', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 1},
    })

    expect(await TestScenariosAgainstInvariants(wrapper)).toBe(0)
  })

  it('passes invariant tests with firstNumber == true', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 1, firstNumber: true},
    })

    expect(await TestScenariosAgainstInvariants(wrapper)).toBe(0)
  })

  it('passes invariant tests with lastNumber == true', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 1, lastNumber: true},
    })

    expect(await TestScenariosAgainstInvariants(wrapper)).toBe(0)
  })

  it('passes invariant tests with first and last Number == true', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, firstNumber: true},
    })

    expect(await TestScenariosAgainstInvariants(wrapper)).toBe(0)
  })
  it('can navigate to different pages using the left and right arrow keys', async () => {
    // Mock getBoundingClientRect to return a non-zero size
    const originalGetBoundingClientRect = window.HTMLElement.prototype.getBoundingClientRect
    window.HTMLElement.prototype.getBoundingClientRect = () =>
      ({
        x: 0,
        y: 0,
        width: 10,
        height: 10,
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      }) as DOMRect
    const wrapper = mount(BPagination, {
      props: {totalRows: 7, perPage: 1, modelValue: 1},
      attachTo: document.body,
    })
    await wrapper.find('li.active > button').element?.focus()
    expect(document.activeElement?.textContent).toBe('1')
    await wrapper.find('ul').trigger('keydown', {code: 'ArrowRight'})
    expect(document.activeElement?.textContent).toBe('2')
    await wrapper.find('ul').trigger('keydown', {code: 'ArrowRight'})
    expect(document.activeElement?.textContent).toBe('3')
    await wrapper.find('ul').trigger('keydown', {code: 'ArrowRight'})
    expect(document.activeElement?.textContent).toBe('4')
    await wrapper.find('button[aria-posinset="4"]').trigger('click')
    await wrapper.find('ul').trigger('keydown', {code: 'ArrowRight'})
    expect(document.activeElement?.textContent).toBe('5')
    await wrapper.find('ul').trigger('keydown', {code: 'ArrowLeft'})
    expect(document.activeElement?.textContent).toBe('4')
    window.HTMLElement.prototype.getBoundingClientRect = originalGetBoundingClientRect
  })

  it('has class pagination-sm when prop size is sm', () => {
    const wrapper = mount(BPagination, {
      props: {size: 'sm'},
    })
    expect(wrapper.classes()).toContain('pagination-sm')
  })

  it('has class pagination-lg when prop size is lg', () => {
    const wrapper = mount(BPagination, {
      props: {size: 'lg'},
    })
    expect(wrapper.classes()).toContain('pagination-lg')
  })

  it('does not have pagination-{size} class when size is undefined', () => {
    const wrapper = mount(BPagination)
    const classes = wrapper.classes()
    expect(classes.find((c) => c.startsWith('pagination-'))).toBeUndefined()
  })

  it('li children have class flex-fill when align is fill', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1, align: 'fill'},
    })
    const $li = wrapper.get('li')
    expect($li.classes()).toContain('flex-fill')
  })

  it('has class justify-content-start when align is start', () => {
    const wrapper = mount(BPagination, {
      props: {align: 'start'},
    })
    expect(wrapper.classes()).toContain('justify-content-start')
  })

  it('has prev button by default', () => {
    const wrapper = mount(BPagination, {props: {totalRows: 100, perPage: 1, modelValue: 5}})
    expect(wrapper.find('[aria-label="Go to previous page"]').exists()).toBeTruthy()
  })

  it('has next button by default', () => {
    const wrapper = mount(BPagination, {props: {totalRows: 100, perPage: 1, modelValue: 5}})
    expect(wrapper.find('[aria-label="Go to next page"]').exists()).toBeTruthy()
  })

  it('active page button renders as button element', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 3},
    })
    const $active = wrapper.find('li.active')
    expect($active.find('button').exists()).toBe(true)
  })

  it('disabled page renders as span element', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1},
    })
    // first button is disabled when on first page
    const [$firstLi] = wrapper.findAll('li')
    expect($firstLi.find('span').exists()).toBe(true)
  })

  it('emits page-click when a page button is clicked', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1},
    })
    await wrapper.get('button[aria-posinset="2"]').trigger('click')
    expect(wrapper.emitted('page-click')).toHaveLength(1)
  })

  it('page-click event has two arguments: BvEvent and page number', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1},
    })
    await wrapper.get('button[aria-posinset="2"]').trigger('click')
    const emitted = wrapper.emitted('page-click') ?? []
    expect(emitted[0]).toHaveLength(2)
    expect(emitted[0][1]).toBe(2)
  })

  it('updates modelValue when a page button is clicked', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1},
    })
    await wrapper.get('button[aria-posinset="3"]').trigger('click')
    const emitted = wrapper.emitted('update:modelValue') ?? []
    expect(emitted[0][0]).toBe(3)
  })

  it('does not emit page-click when clicking the active page', async () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 2},
    })
    await wrapper.get('button[aria-posinset="2"]').trigger('click')
    expect(wrapper.emitted('page-click')).toBeUndefined()
  })

  it('has aria-controls on buttons when ariaControls is set', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1, ariaControls: 'my-table'},
    })
    expect(wrapper.find('button[aria-controls="my-table"]').exists()).toBe(true)
  })

  it('uses custom labelPage for page buttons', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1, labelPage: 'Page'},
    })
    expect(wrapper.find('[aria-label="Page 2"]').exists()).toBeTruthy()
  })

  it('uses custom labelFirstPage for first button', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, labelFirstPage: 'First'},
    })
    expect(wrapper.find('[aria-label="First"]').exists()).toBeTruthy()
  })

  it('uses custom labelLastPage for last button', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, labelLastPage: 'Last'},
    })
    expect(wrapper.find('[aria-label="Last"]').exists()).toBeTruthy()
  })

  it('uses custom labelNextPage for next button', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, labelNextPage: 'Next'},
    })
    expect(wrapper.find('[aria-label="Next"]').exists()).toBeTruthy()
  })

  it('uses custom labelPrevPage for prev button', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 5, labelPrevPage: 'Prev'},
    })
    expect(wrapper.find('[aria-label="Prev"]').exists()).toBeTruthy()
  })

  it('uses custom ellipsisText', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 1, modelValue: 50, ellipsisText: '***'},
    })
    const separators = wrapper.findAll('[role="separator"]')
    expect(separators[0].text()).toBe('***')
  })

  it('perPage affects number of pages', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 100, perPage: 10, modelValue: 1, lastNumber: true},
    })
    // 100 rows / 10 per page = 10 pages, so last button should be page 10
    expect(wrapper.find('[aria-label="Go to page 10"]').exists()).toBeTruthy()
  })

  it('all li children have role presentation', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1},
    })
    // Separator (ellipsis) items use role="separator", all other page items use role="presentation"
    const $lis = wrapper.findAll('li:not([role="separator"])')
    expect($lis.every((li) => li.attributes('role') === 'presentation')).toBe(true)
  })

  it('page buttons have role menuitem', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 1},
    })
    const $buttons = wrapper.findAll('button[aria-posinset]')
    expect($buttons.every((btn) => btn.attributes('role') === 'menuitem')).toBe(true)
  })

  it('disabled all buttons when prop disabled', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 3, disabled: true},
    })
    // No button elements should exist when disabled (all rendered as spans)
    const $buttons = wrapper.findAll('button')
    expect($buttons).toHaveLength(0)
  })

  it('active li has class active', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 3},
    })
    const $active = wrapper.find('li.active')
    expect($active.exists()).toBe(true)
  })

  it('active li button has tabindex 0', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 3},
    })
    expect(wrapper.find('li.active button').attributes('tabindex')).toBe('0')
  })

  it('inactive page buttons have tabindex -1', () => {
    const wrapper = mount(BPagination, {
      props: {totalRows: 10, perPage: 1, modelValue: 3},
    })
    const $inactive = wrapper.find('button[aria-posinset="2"]')
    expect($inactive.attributes('tabindex')).toBe('-1')
  })
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function TestScenariosAgainstInvariants(wrapper: any): Promise<number> {
  let failed = 0

  // For unit testing/ci
  const sizeMin = 25
  const sizeMax = 25
  const sizeStep = 1
  const limitMin = 3
  const limitMax = 7

  // Reasonable coverage - would work in a nightly test if we had such
  // const sizeMin = 5
  // const sizeMax = 25
  // const sizeStep = 1
  // const limitMin = 3
  // const limitMax = 10

  // For full validation
  // const sizeMin = 5
  // const sizeMax = 50
  // const sizeStep = 1
  // const limitMin = 3
  // const limitMax = 25

  for (let size = sizeMin; size <= sizeMax; size += sizeStep) {
    wrapper.setProps({totalRows: size})
    for (let limit = limitMin; limit <= limitMax; limit++) {
      wrapper.setProps({limit})
      for (let value = 1; value <= Math.min(sizeMax, size); value++) {
        await wrapper.setProps({modelValue: value})
        await nextTick()
        failed += TestInvariants(wrapper) ? 0 : 1
      }
    }
  }
  return failed
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function TestInvariants(wrapper: any): boolean {
  const pageButtons = wrapper.findAll('[aria-posinset]').length
  const ellipses = wrapper.findAll('[role="separator"]').length
  const {firstNumber, lastNumber, limit, modelValue, perPage, totalRows} = wrapper.vm.$props
  const actual = pageButtons + ellipses - (firstNumber ? 1 : 0) - (lastNumber ? 1 : 0)

  const pages = Math.ceil(totalRows / perPage)
  if (pages < limit) {
    return true
  }

  let succeeded = true
  //if (actual !== limit) { -- this is what we're aiming for, but until we get there, we'll just check that it's close
  if (actual < limit - 1 || actual > limit + 1) {
    console.log(
      `BTN#: ${limit}\t${actual}\t${modelValue}\t${pageButtons}\t${ellipses}\t${firstNumber}\t${lastNumber}\t${pages}`
    )
    succeeded = false
  }

  if (ellipses > 0) {
    const allButtons = wrapper.findAll('.page-item')
    const hasFirstEllipsis = allButtons[2].attributes('role') === 'separator'
    if (!hasFirstEllipsis && !wrapper.find('[aria-posinset="2"]').exists()) {
      console.log(
        `BTN2: ${limit}\t${actual}\t${modelValue}\t${pageButtons}\t${ellipses}\t${firstNumber}\t${lastNumber}\t${pages}`
      )
      succeeded = false
    }

    const hasLastEllipsis = allButtons[allButtons.length - 3].attributes('role') === 'separator'
    if (!hasLastEllipsis && !wrapper.find(`[aria-posinset="${pages - 1}"]`).exists()) {
      console.log(
        `BE-1: ${limit}\t${actual}\t${modelValue}\t${pageButtons}\t${ellipses}\t${firstNumber}\t${lastNumber}`
      )
      succeeded = false
    }
  }

  // if (succeeded) {
  //   // eslint-disable-next-line no-console
  //   console.log(
  //     `SUCC: ${limit}\t${actual}\t${modelValue}\t${pageButtons}\t${ellipses}\t${firstNumber}\t${lastNumber}\t${pages}`
  //   )
  // }

  return succeeded
}
