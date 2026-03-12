
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { setupInterceptors } from './network/axios.js';
import TranslationsProvider from './translationsProvider/TranslationsProvider.jsx';

setupInterceptors();

const Root = () => {
  useEffect(() => {
    const loader = document.getElementById('initial-loader');
    if (loader) {
      const handleTransitionEnd = () => loader.remove();
      loader.classList.add('fade-out');
      loader.addEventListener('transitionend', handleTransitionEnd);

      return () =>
        loader.removeEventListener('transitionend', handleTransitionEnd);
    }
  }, []);
  const i18nNamespaces = ["common"];
  const defaultLocale = "en";
  return (
    // <StrictMode>
    <Provider store={store}>
      <TranslationsProvider
        locale={defaultLocale}
        namespaces={i18nNamespaces}
      // resources={resources}
      >
        <App />
      </TranslationsProvider>

    </Provider>
    // </StrictMode>
  );
};

createRoot(document.getElementById('root')).render(<Root />);
