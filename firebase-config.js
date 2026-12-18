// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyA26N5ImcQfE9stiRN82OhTPzbEW-7vCYo",
  authDomain: "lost-found-manjari.firebaseapp.com",
  projectId: "lost-found-manjari",
  storageBucket: "lost-found-manjari.firebasestorage.app",
  messagingSenderId: "79387470794",
  appId: "1:79387470794:web:2df08534878d3971123d33"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
