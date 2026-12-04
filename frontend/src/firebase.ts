import { initializeApp } from 'firebase/app'

import {
  getAuth,
  GoogleAuthProvider
} from 'firebase/auth'

const firebaseConfig = {

  apiKey: "AIzaSyCC7vRABKzWNi6kjg0aD94ss-KqtR8kCpc",

  authDomain:
    "metrosphere-ai-c05d4.firebaseapp.com",

  projectId:
    "metrosphere-ai-c05d4",

  storageBucket:
    "metrosphere-ai-c05d4.firebasestorage.app",

  messagingSenderId:
    "929452467351",

  appId:
    "1:929452467351:web:1bbb072b01a654a7beb5d2"
}

const app =
  initializeApp(firebaseConfig)

export const auth =
  getAuth(app)

export const provider =
  new GoogleAuthProvider()