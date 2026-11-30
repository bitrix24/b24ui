import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { useAppConfig } from '#imports'
import { renderEach } from '../component-render'
import PageCard from '../../src/runtime/components/PageCard.vue'
import theme from '#build/b24ui/page-card'
import Search2Icon from '@bitrix24/b24icons-vue/main/Search2Icon'

describe('PageCard', () => {
  const variants = Object.keys(theme.variants.variant) as any
  const orientations = Object.keys(theme.variants.orientation) as any
  const highlightColors = Object.keys(theme.variants.highlightColor) as any

  const props = {
    title: 'Title',
    description: 'Description',
    icon: Search2Icon
  }

  renderEach(PageCard, [
    // Props
    ['with as', { props: { as: 'section' } }],
    ['with icon', { props: { icon: Search2Icon } }],
    ['with title', { props: { title: 'Title' } }],
    ['with description', { props: { description: 'Description' } }],
    ['with to', { props: { to: 'https://github.com/bitrix24' } }],
    ...variants.map((variant: string) => [`with variant ${variant}`, { props: { ...props, variant } }]),
    ...variants.map((variant: string) => [`with variant ${variant} to`, { props: { ...props, variant, to: 'https://github.com/bitrix24' } }]),
    ...variants.map((variant: string) => [`with variant ${variant} highlight`, { props: { ...props, variant, highlight: true } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { ...props, orientation } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation} reverse`, { props: { ...props, orientation, reverse: true } }]),
    ['with highlight', { props: { ...props, highlight: true } }],
    ...highlightColors.map((highlightColor: string) => [`with highlight color ${highlightColor}`, { props: { ...props, highlight: true, highlightColor } }]),
    ['with highlight color air-primary', { props: { ...props, highlight: true, highlightColor: 'air-primary' } }],
    ['with class', { props: { ...props, class: 'rounded-xl' } }],
    ['with b24ui', { props: { ...props, b24ui: { title: 'font-bold' } } }],
    // Slots
    ['with header slot', { props, slots: { header: () => 'Header slot' } }],
    ['with body slot', { props, slots: { body: () => 'Body slot' } }],
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with footer slot', { props, slots: { footer: () => 'Footer slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(PageCard, {
      props: {
        title: 'Title',
        description: 'Description',
        icon: Search2Icon,
        to: 'https://github.com/bitrix24'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(PageCard, {
      props: { title: 'Title' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    expect(wrapper.attributes('aria-label')).toBe('test-label')
    expect(wrapper.attributes('data-testid')).toBe('test-id')
  })

  it.each([
    { props: { class: 'w-24 mx-auto' } },
    { props: { b24ui: { root: 'w-24 mx-auto' } } },
    { attrs: { style: 'width: 96px; margin-inline: auto' } }
  ])('keeps a customized root out of the Safari column workaround', async (options) => {
    const wrapper = await mountSuspended(PageCard, options)

    expect(wrapper.attributes('data-b24-page-card-custom-root')).toBe('')
  })

  it.each([
    { slot: 'title', classes: 'italic', customRoot: undefined },
    { slot: 'root', classes: 'w-24 mx-auto', customRoot: '' }
  ] as const)('checks the root when the app config customizes $slot', async ({ slot, classes, customRoot }) => {
    const appConfig = useAppConfig() as { b24ui?: { pageCard?: { slots: Partial<Record<'root' | 'title', string>> } } }
    const previousUI = appConfig.b24ui
    appConfig.b24ui = { ...previousUI, pageCard: { slots: { [slot]: classes } } }

    try {
      const wrapper = await mountSuspended(PageCard, { props: { title: 'Title' } })
      const styledSlot = slot === 'root' ? wrapper : wrapper.get('[data-slot="title"]')

      expect(styledSlot.classes()).toEqual(expect.arrayContaining(classes.split(' ')))
      expect(wrapper.attributes('data-b24-page-card-custom-root')).toBe(customRoot)
    } finally {
      appConfig.b24ui = previousUI
    }
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(PageCard, {
      props: { title: 'Title', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })
})
