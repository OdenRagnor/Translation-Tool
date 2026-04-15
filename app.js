import i18next from 'i18next';
import HttpApi from 'i18next-http-backend';

i18next
  .use(HttpApi)
  .init({
    lng: 'en', // default language
    fallbackLng: 'en',
    backend: {
      loadPath: '/locales/{{lng}}/translation.json',
    },
  })
  .then(() => {
    updateContent();
  });

function updateContent() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    element.textContent = i18next.t(key);
  });
}
