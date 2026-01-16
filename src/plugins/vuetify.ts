import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#8B5CF6',
          secondary: '#06B6D4',
          success: '#10B981',
          error: '#F43F5E',
          warning: '#F59E0B',
          info: '#3B82F6',
          background: '#0F172A',
          surface: '#1E293B',
          income: '#10B981',
          expense: '#F43F5E'
        }
      }
    }
  },
  defaults: {
    VCard: {
      elevation: 0,
      rounded: 'xl',
    },
    VBtn: {
      rounded: 'xl',
    },
    VTextField: {
      variant: 'outlined',
      rounded: 'lg',
    },
    VSelect: {
      variant: 'outlined',
      rounded: 'lg',
    }
  }
})
