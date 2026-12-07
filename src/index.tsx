import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

//import meta image
import '@/public/assets/images/metaImage.jpg';

import App from './App';
/* PLOP_INJECT_PWA_IMPORTS */
import registerServiceWorker from './serviceWorker/swRegistration';

import './scss/global.scss';

const container = document.getElementById('root'),
  root = createRoot(container as Element);

root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

/* PLOP_INJECT_PWA_REGISTERER */
registerServiceWorker();
