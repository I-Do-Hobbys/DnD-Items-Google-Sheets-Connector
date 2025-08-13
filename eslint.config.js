import vuetify from 'eslint-config-vuetify'

export default [
  ...vuetify(),
  {
    rules: {
      'vue/html-indent': 'off', // ⛔ Disable Vue template indentation
      'indent': 'off',          // ⛔ Disable <script> block indentation
    },
  },
]