import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

import { routes } from './app.routes';
const firebaseConfig = {
  apiKey: 'AIzaSyCVKSEdeIjBEmD8_tejvBX1GVgWk74KwC8',
  authDomain: 'ngchat-5337f.firebaseapp.com',
  projectId: 'ngchat-5337f',
  storageBucket: 'ngchat-5337f.firebasestorage.app',
  messagingSenderId: '142468890185',
  appId: '1:142468890185:web:91483d3c4df851544f0998',
  measurementId: 'G-37EV5B1DXB',
};
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ],
};
