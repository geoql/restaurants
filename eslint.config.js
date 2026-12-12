// @ts-check
import { createConfigForNuxt } from '@nuxt/eslint-config/flat';

export default createConfigForNuxt({
  features: {
    stylistic: {
      semi: true,
    },
    tooling: true,
    typescript: true,
  },
})
  .override('nuxt/stylistic', {
    rules: {
      '@stylistic/indent': 'off',
      '@stylistic/arrow-parens': 'off',
      '@stylistic/operator-linebreak': 'off',
      '@stylistic/brace-style': 'off',
      '@stylistic/indent-binary-ops': 'off',
    },
  })
  .override('nuxt/vue/rules', {
    rules: {
      // Prettier owns template layout (`pnpm run lint:prettier`).
      'vue/max-attributes-per-line': 'off',
      'vue/html-indent': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/operator-linebreak': 'off',
      'vue/html-self-closing': 'off',
    },
  })
  .append({
    ignores: ['.nuxt/**', '.output/**', 'dist/**', 'node_modules/**'],
  })
  .append({
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    },
  });
