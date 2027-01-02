import {inject, onMounted, watch} from 'vue'
import {rtlRegistryKey} from '../utils/keys'
import {getSafeDocument} from '../utils/dom'

export const useRtl = () => {
  const rtlPlugin = inject(rtlRegistryKey, null)

  onMounted(() => {
    if (!rtlPlugin) return
    const {locale, isRtl} = rtlPlugin

    const setLang = () =>
      getSafeDocument()?.documentElement.setAttribute('lang', locale.value ?? '')
    const setDir = () =>
      getSafeDocument()?.documentElement.setAttribute('dir', isRtl.value ? 'rtl' : 'ltr')

    // The page keeps its own lang and dir until a locale is set or RTL is turned on
    if (locale.value) setLang()
    if (isRtl.value) setDir()

    // I can't think of a reason why one might want to destroy these if unmounted...
    watch(locale, setLang)
    watch(isRtl, setDir)
  })

  return {...rtlPlugin}
}
