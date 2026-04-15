// In your app.js file

i18next
  .use(HttpApi)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    backend: {
      // Add your repository name to the path here
      loadPath: '/YOUR_REPOSITORY/locales/{{lng}}/translation.json',
    },
  })
  .then(() => {
    updateContent();
  });
