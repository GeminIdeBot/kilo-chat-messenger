// Firebase configuration will be injected here by GitHub Actions
// For local development, you can use placeholder values or a local .env file

// Replace with your Firebase config when deploying
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Инициализируем Firebase
firebase.initializeApp(firebaseConfig);

// Экспортируем нужные сервисы
const auth = firebase.auth();
const db = firebase.firestore();