// نظام المصادقة باستخدام Firebase Authentication

// متغير للمستخدم الحالي
let currentUser = null;

// الاستماع لتغييرات حالة تسجيل الدخول
auth.onAuthStateChanged(async (user) => {
    if (user) {
        // المستخدم مسجل الدخول
        try {
            const userDoc = await db.collection('users').doc(user.uid).get();
            if (userDoc.exists) {
                currentUser = {
                    id: user.uid,
                    email: user.email,
                    ...userDoc.data()
                };
            } else {
                // إنشاء مستند المستخدم إذا لم يكن موجوداً
                currentUser = {
                    id: user.uid,
                    email: user.email,
                    name: user.displayName || 'مستخدم',
                    role: 'citizen'
                };
            }
            updateAuthUI();
        } catch (error) {
            console.error('خطأ في جلب بيانات المستخدم:', error);
        }
    } else {
        // المستخدم غير مسجل الدخول
        currentUser = null;
        updateAuthUI();
    }
});

// تهيئة حساب المسؤول
async function initializeAdmin() {
    try {
        // التحقق من وجود حساب المسؤول
        const adminQuery = await db.collection('users')
            .where('role', '==', 'admin')
            .limit(1)
            .get();

        if (adminQuery.empty) {
            // إنشاء حساب المسؤول
            const adminCredential = await auth.createUserWithEmailAndPassword(
                'admin@eastern.gov.sa',
                'admin123'
            );

            // حفظ بيانات المسؤول في Firestore
            await db.collection('users').doc(adminCredential.user.uid).set({
                name: 'مسؤول النظام',
                email: 'admin@eastern.gov.sa',
                nationalId: '1000000000',
                phone: '0500000000',
                role: 'admin',
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            console.log('تم إنشاء حساب المسؤول بنجاح');
        }
    } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
            console.log('حساب المسؤول موجود بالفعل');
        } else {
            console.error('خطأ في تهيئة حساب المسؤول:', error);
        }
    }
}

// الحصول على جميع المستخدمين (للمسؤول فقط)
async function getUsers() {
    if (!isAdmin()) {
        return [];
    }

    try {
        const snapshot = await db.collection('users').get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('خطأ في جلب المستخدمين:', error);
        return [];
    }
}

// تسجيل مستخدم جديد
async function register(data) {
    // التحقق من صحة البيانات
    if (!data.name || data.name.trim().length < 2) {
        return { success: false, message: 'الرجاء إدخال اسم صحيح (حرفين على الأقل)' };
    }

    if (!data.email || !isValidEmail(data.email)) {
        return { success: false, message: 'الرجاء إدخال بريد إلكتروني صحيح' };
    }

    if (!data.password || data.password.length < 6) {
        return { success: false, message: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' };
    }

    if (!data.nationalId || !isValidNationalId(data.nationalId)) {
        return { success: false, message: 'رقم الهوية يجب أن يكون 10 أرقام' };
    }

    if (!data.phone || !isValidPhone(data.phone)) {
        return { success: false, message: 'رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام' };
    }

    try {
        // إنشاء حساب المستخدم في Firebase Authentication
        const userCredential = await auth.createUserWithEmailAndPassword(
            data.email,
            data.password
        );

        // حفظ بيانات المستخدم في Firestore
        await db.collection('users').doc(userCredential.user.uid).set({
            name: data.name,
            email: data.email,
            nationalId: data.nationalId,
            phone: data.phone,
            role: 'citizen',
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return {
            success: true,
            message: 'تم إنشاء الحساب بنجاح!',
            user: {
                id: userCredential.user.uid,
                name: data.name,
                email: data.email,
                role: 'citizen'
            }
        };
    } catch (error) {
        console.error('خطأ في التسجيل:', error);

        let message = 'حدث خطأ في التسجيل';
        switch (error.code) {
            case 'auth/email-already-in-use':
                message = 'البريد الإلكتروني مسجل مسبقاً';
                break;
            case 'auth/invalid-email':
                message = 'البريد الإلكتروني غير صحيح';
                break;
            case 'auth/weak-password':
                message = 'كلمة المرور ضعيفة جداً';
                break;
            case 'auth/network-request-failed':
                message = 'فشل الاتصال بالإنترنت';
                break;
        }

        return { success: false, message };
    }
}

// تسجيل الدخول
async function login(email, password) {
    // التحقق من صحة البيانات
    if (!email || !isValidEmail(email)) {
        return { success: false, message: 'الرجاء إدخال بريد إلكتروني صحيح' };
    }

    if (!password || password.length < 6) {
        return { success: false, message: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' };
    }

    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        
        return {
            success: true,
            message: 'تم تسجيل الدخول بنجاح!',
            user: {
                id: userCredential.user.uid,
                email: userCredential.user.email
            }
        };
    } catch (error) {
        console.error('خطأ في تسجيل الدخول:', error);

        let message = 'حدث خطأ في تسجيل الدخول';
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
                message = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
                break;
            case 'auth/invalid-email':
                message = 'البريد الإلكتروني غير صحيح';
                break;
            case 'auth/user-disabled':
                message = 'تم تعطيل هذا الحساب';
                break;
            case 'auth/network-request-failed':
                message = 'فشل الاتصال بالإنترنت';
                break;
        }

        return { success: false, message };
    }
}

// تسجيل الخروج
async function logout() {
    try {
        await auth.signOut();
        currentUser = null;
        return { success: true, message: 'تم تسجيل الخروج بنجاح' };
    } catch (error) {
        console.error('خطأ في تسجيل الخروج:', error);
        return { success: false, message: 'حدث خطأ في تسجيل الخروج' };
    }
}

// الحصول على المستخدم الحالي
function getCurrentUser() {
    return currentUser;
}

// التحقق من تسجيل الدخول
function isAuthenticated() {
    return currentUser !== null;
}

// التحقق من صلاحيات المسؤول
function isAdmin() {
    return currentUser && currentUser.role === 'admin';
}

// ===== دوال مساعدة للتحقق من صحة البيانات =====

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidNationalId(id) {
    const idRegex = /^[0-9]{10}$/;
    return idRegex.test(id);
}

function isValidPhone(phone) {
    const phoneRegex = /^05[0-9]{8}$/;
    return phoneRegex.test(phone);
}

// تعديل بيانات المستخدم
async function updateUserData(userId, updatedData) {
    try {
        // تحديث بيانات Firestore
        await db.collection('users').doc(userId).update({
            ...updatedData,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        // إذا كان المستخدم الحالي هو نفسه الذي تم تعديله، حدّث currentUser
        if (currentUser && currentUser.id === userId) {
            currentUser = { ...currentUser, ...updatedData };
        }

        return { success: true, message: 'تم تحديث البيانات بنجاح!' };
    } catch (error) {
        console.error('خطأ في تحديث بيانات المستخدم:', error);
        return { success: false, message: 'حدث خطأ أثناء تحديث البيانات.' };
    }
}



