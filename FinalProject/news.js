// إدارة الأخبار باستخدام Cloud Firestore

// تهيئة الأخبار الافتراضية
async function initializeNews() {
    try {
        // التحقق من وجود أخبار في قاعدة البيانات
        const snapshot = await db.collection('news').limit(1).get();

        if (snapshot.empty) {
            // إضافة الأخبار الافتراضية
            const defaultNews = [
                {
                    title: 'نائب أمير المنطقة الشرقية يستقبل مدير عام فرع الرئاسة العامة للبحوث العلمية والإفتاء بالمنطقة',
                    date: 'الأربعاء, 12 جمادى الثانية 1447',
                    category: 'استقبال',
                    description: 'استقبل صاحب السمو الملكي الأمير سعود بن بندر بن عبدالعزيز، نائب أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الأربعاء، مدير عام فرع الرئاسة العامة للبحوث العلمية والإفتاء بالمنطقة الشرقية الشيخ عوّاد بن تركي الشمري، بمناسبة تعيينه.',
                    content: 'استقبل صاحب السمو الملكي الأمير سعود بن بندر بن عبدالعزيز، نائب أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الأربعاء، مدير عام فرع الرئاسة العامة للبحوث العلمية والإفتاء بالمنطقة الشرقية الشيخ عوّاد بن تركي الشمري، بمناسبة تعيينه.',
                    image: 'https://sharqiah.gov.sa/Files/News/4869/20305cc834e8466698ce2856f4d5a0c8_web.png',
                    author: 'إدارة الإعلام'
                },
                {
                    title: 'سمو أمير المنطقة الشرقية يستقبل السفير البريطاني لدى المملكة',
                    date: 'الإثنين, 10 جمادى الثانية 1447',
                    category: 'استقبال',
                    description: 'استقبل صاحب السمو الملكي الأمير سعود بن نايف بن عبدالعزيز أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الاثنين، السفير البريطاني لدى المملكة ستيفن تشارلز هيتشن.',
                    content: 'استقبل صاحب السمو الملكي الأمير سعود بن نايف بن عبدالعزيز أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الاثنين، السفير البريطاني لدى المملكة ستيفن تشارلز هيتشن.',
                    image: '',
                    author: 'إدارة الإعلام'
                },
                {
                    title: 'أمير المنطقة الشرقية يرأس اجتماع لجنة الدفاع المدني ويؤكد على رفع جاهزية واستعداد الجهات لموسم الأمطار',
                    date: ' الإثنين, 10 جمادى الثانية 1447 ',
                    category: 'اجتماع',
                    description: ' استقبل صاحب السمو الملكي الأمير سعود بن نايف بنعبدالعزيز، أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الاثنين،معالي أمين المنطقة الشرقية المهندس فهد بن محمد الجبير، والذي قدّم لسموه شهادةحصول الأمانة على المركز الثاني على مستوى القطاع البلدي',
                    content: 'استقبل صاحب السمو الملكي الأمير سعود بن نايف بنعبدالعزيز، أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الاثنين،معالي أمين المنطقة الشرقية المهندس فهد بن محمد الجبير، والذي قدّم لسموه شهادةحصول الأمانة على المركز الثاني على مستوى القطاع البلدي',
                    image: 'https://sharqiah.gov.sa/Files/News/4865/4e6900156bc44b8e9df5c2f7a0ddbaef_thumbnail.png',
                    author: 'إدارة الإعلام'
                },
                {
                    title: 'سمو نائب أمير المنطقة الشرقية يطلع على أعمال شركة مصفاة أرامكو السعودية "ساسرف"',
                    date: 'الأحد, 09 جمادى الثانية 1447',
                    category: 'استقبال ',
                    description: 'استقبل صاحب السمو الملكي الأمير سعود بن بندر بن عبدالعزيز نائب أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الأحد، رئيس وكبير الإداريين التنفيذيين لشركة مصفاة أرامكو السعودية الجبيل (ساسرف) المهندس خالد الحارثي، يرافقه عدد من منسوبي الشركة', 
                    content: 'استقبل صاحب السمو الملكي الأمير سعود بن بندر بن عبدالعزيز نائب أمير المنطقة الشرقية، في مكتب سموه بديوان الإمارة اليوم الأحد، رئيس وكبير الإداريين التنفيذيين لشركة مصفاة أرامكو السعودية الجبيل (ساسرف) المهندس خالد الحارثي، يرافقه عدد من منسوبي الشركة', 
          
                    image: 'https://sharqiah.gov.sa/Files/News/4866/e44e26bf2d0b4bb1b6c18e1890da479d_web.png',
                    author: 'إدارة الإعلام'
                }
            ];

            const batch = db.batch();
            defaultNews.forEach(news => {
                const newsRef = db.collection('news').doc();
                batch.set(newsRef, {
                    ...news,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            });

            await batch.commit();
            console.log('تم إضافة الأخبار الافتراضية');
        }
    } catch (error) {
        console.error('خطأ في تهيئة الأخبار:', error);
    }
}

// الحصول على جميع الأخبار
async function getAllNews() {
    try {
        const snapshot = await db.collection('news')
            .orderBy('createdAt', 'desc')
            .get();

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate()
        }));
    } catch (error) {
        console.error('خطأ في جلب الأخبار:', error);
        return [];
    }
}

// الحصول على خبر معين
async function getNewsById(id) {
    try {
        const doc = await db.collection('news').doc(id).get();
        
        if (doc.exists) {
            return {
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate()
            };
        }
        
        return null;
    } catch (error) {
        console.error('خطأ في جلب الخبر:', error);
        return null;
    }
}

// إضافة خبر جديد
async function addNews(newsData) {
    // التحقق من صلاحيات المسؤول
    if (!isAdmin()) {
        return { success: false, message: 'غير مصرح لك بإضافة الأخبار' };
    }

    // التحقق من صحة البيانات
    if (!newsData.title || newsData.title.trim().length < 5) {
        return { success: false, message: 'العنوان يجب أن يكون 5 أحرف على الأقل' };
    }

    if (!newsData.category || newsData.category.trim().length < 2) {
        return { success: false, message: 'الرجاء اختيار تصنيف صحيح' };
    }

    if (!newsData.description || newsData.description.trim().length < 10) {
        return { success: false, message: 'الوصف يجب أن يكون 10 أحرف على الأقل' };
    }

    try {
        const docRef = await db.collection('news').add({
            title: newsData.title,
            date: newsData.date || new Date().toLocaleDateString('ar-SA'),
            category: newsData.category,
            description: newsData.description,
            content: newsData.content || newsData.description,
            image: newsData.image || 'https://via.placeholder.com/400x300?text=صورة+الخبر',
            author: getCurrentUser()?.name || 'إدارة الإعلام',
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return {
            success: true,
            message: 'تم إضافة الخبر بنجاح!',
            id: docRef.id
        };
    } catch (error) {
        console.error('خطأ في إضافة الخبر:', error);
        return { success: false, message: 'حدث خطأ في إضافة الخبر' };
    }
}

// تحديث خبر
async function updateNews(id, newsData) {
    // التحقق من صلاحيات المسؤول
    if (!isAdmin()) {
        return { success: false, message: 'غير مصرح لك بتعديل الأخبار' };
    }

    try {
        await db.collection('news').doc(id).update({
            ...newsData,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return {
            success: true,
            message: 'تم تحديث الخبر بنجاح!'
        };
    } catch (error) {
        console.error('خطأ في تحديث الخبر:', error);
        return { success: false, message: 'حدث خطأ في تحديث الخبر' };
    }
}

// حذف خبر
async function deleteNews(id) {
    // التحقق من صلاحيات المسؤول
    if (!isAdmin()) {
        return { success: false, message: 'غير مصرح لك بحذف الأخبار' };
    }

    try {
        await db.collection('news').doc(id).delete();

        return {
            success: true,
            message: 'تم حذف الخبر بنجاح!'
        };
    } catch (error) {
        console.error('خطأ في حذف الخبر:', error);
        return { success: false, message: 'حدث خطأ في حذف الخبر' };
    }
}

//تعديل الخبر
async function updateNews(id, data) {
    try {
        await db.collection("news").doc(id).update(data);
        return { success: true };
    } catch (error) {
        console.error("خطأ في تحديث الخبر:", error);
        return { success: false, message: error.message };
    }
}
