'use client'

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'
import { ColorModeProvider } from './color-mode'

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        cream:      { value: '#f7dba7' },
        peach:      { value: '#F1AB86' },
        terracotta: { value: '#c57b57' },
        darkSlate:  { value: '#1e2d2f' },
        deepForest: { value: '#041f1e' },
      },
    },
    semanticTokens: {
      colors: {
        // Map roles to your palette
        bg: {
          default: { value: '{colors.cream}' },      // light mode bg
          _dark:   { value: '{colors.deepForest}' },  // dark mode bg
        },
        text: {
          default: { value: '{colors.black}' },
          _dark:   { value: '{colors.white}' },
        },
        primary: {
          solid:     { value: '{colors.peach}' },
          contrast:  { value: '{colors.black}' },
          fg:        { value: '{colors.black}' },
          muted:     { value: '{colors.cream}' },
          subtle:    { value: '{colors.white}' },
          emphasized:{ value: '{colors.darkSlate}' },
          focusRing: { value: '{colors.terracotta}' },
        },
      },
    },
  },
})

const system = createSystem(defaultConfig, config)
export function Provider(props) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  )
}
