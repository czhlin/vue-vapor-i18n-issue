import { createApp,vaporInteropPlugin } from 'vue';
import { createI18n } from 'vue-i18n';
import App from './App.vue';

const i18n = createI18n({
  locale: 'cn',
  fallbackLocale: 'en',
  messages: {
    en: {
      mesasge: {
        hello: 'hello world',
      },
    },
    cn: {
      message: {
        hello: '你好，世界',
      },
    },
  },
});

const app = createApp(App);
app.use(i18n);
app.use(vaporInteropPlugin);
app.mount('#app');