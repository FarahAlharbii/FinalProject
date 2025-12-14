 // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCg3OY-W0aX-iiRP2mOhYrOaIKEFHj2k28",
    authDomain: "final-b5e36.firebaseapp.com",
    projectId: "final-b5e36",
    storageBucket: "final-b5e36.firebasestorage.app",
    messagingSenderId: "404316374372",
    appId: "1:404316374372:web:03b76813d50fd03774e671"
  };

// تهيئة Firebase
firebase.initializeApp(firebaseConfig);

// الحصول على مراجع للخدمات
const auth = firebase.auth();
const db = firebase.firestore();

// إعداد اللغة العربية
auth.languageCode = 'ar';

// تفعيل Offline Persistence لـ Firestore
db.enablePersistence()
    .catch((err) => {
        if (err.code == 'failed-precondition') {
            console.log('تعذر تفعيل وضع عدم الاتصال');
        } else if (err.code == 'unimplemented') {
            console.log('المتصفح لا يدعم وضع عدم الاتصال');
        }
    });