// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
 apiKey: "AIzaSyBjBl-bZqJMBqMfguiN66BpgCyCJpY6QFw",
  authDomain: "lost-and-found-503d2.firebaseapp.com",
  projectId: "lost-and-found-503d2",
  storageBucket: "lost-and-found-503d2.firebasestorage.app",
  messagingSenderId: "1054779280997",
  appId: "1:1054779280997:web:9a28a6b9691879266c408c",
  measurementId: "G-8908JZRRTV"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = true;
