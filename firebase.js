// Remove all import lines from firebase.js

// Use global firebase object provided by compat script
firebase.initializeApp({
  apiKey: "AIzaSyCEAzapr7UwlzVjYCbWr17a-kCUnpJU3ZI",
  authDomain: "book-management-bc72d.firebaseapp.com",
  projectId: "book-management-bc72d",
  storageBucket: "book-management-bc72d.firebasestorage.app",
  messagingSenderId: "773815075744",
  appId: "1:773815075744:web:e991912fc849858b441ac5"
});

// Export Firestore reference
export const db = firebase.firestore();
