// // الملف الرئيسي لإدارة التطبيق


// // بيانات الخدمات
// const services = [
//     {
//         title: 'دليل الخدمات',
//         description: 'الوصول السريع لجميع الخدمات الحكومية الإلكترونية',
//         color: 'icon-bg-blue',
//         icon: `<i class="fa-solid fa-list text-green-700 text-3xl"></i>`
//     },
//     {
//         title: 'خدمة الإستعلام',
//         description: 'تمكنك هذه الخدمة من الاستعلام عن معاملاتك التي تقدمت بها من خلال البوابة الإلكترونية لإمارة المنطقة الشرقية',
//         color: 'icon-bg-green',
//         icon: `<i class="fa-solid fa-magnifying-glass text-green-700 text-3xl"></i>`
//     },
//     {
//         title: 'التصاريح',
//         description: 'تتيح هذه الخدمة للزائرين طلب تصريح دخول إلى إمارة المنطقة الشرقية',
//         color: 'icon-bg-purple',
//         icon: `<i class="fa-solid fa-file-signature text-green-700 text-3xl"></i>`
//     },
//     {
//         title: 'خدمات الموردين',
//         description: 'هذه الخدمة توفر وسيلة للتواصل مع الموردين، لرفع الأوراق المطلوبة لاستكمال عملية الصرف للموردين',
//         color: 'icon-bg-orange',
//         icon: `<i class="fa-solid fa-briefcase text-green-700 text-3xl"></i>`
//     },
//     {
//         title: 'البيانات المفتوحة',
//         description: 'البيانات التي يمكن لأي فرد استخدامها بحرية ودون قيود تقنية أو مالية أو قانونية...',
//         color: 'icon-bg-cyan',
//         icon: `<i class="fa-solid fa-database text-green-700 text-3xl"></i>`
//     },
//     {
//         title: 'الخدمات الإلكترونية',
//         description: 'خدمات تتيح للمستفيدين تقديم طلباتهم إلكترونياً عبر البوابة',
//         color: 'icon-bg-red',
//         icon: `<i class="fa-solid fa-laptop-code text-green-700 text-3xl"></i>`
//     },
//     {
//         title: 'الفعاليات والأنشطة',
//         description: 'تعرض جميع الفعاليات والأنشطة التي تنظمها الإمارة في المنطقة الشرقية',
//         color: 'icon-bg-yellow',
//         icon: `<i class="fa-solid fa-calendar-days text-green-700 text-3xl"></i>`
//     },
//     {
//         title: 'قياس رضا المستفيدين',
//         description: 'تتيح هذه الخدمة للمستفيدين تقديم ملاحظاتهم واقتراحاتهم حول الخدمات المقدمة',
//         color: 'icon-bg-indigo',
//         icon: `<i class="fa-solid fa-chart-line text-green-700 text-3xl"></i>`
//     }
// ];



// // تحميل الصفحة
// document.addEventListener('DOMContentLoaded', function() {
//     initializeApp();
//     loadServices();
//     loadNews();
//     setupEventListeners();
// });

// // تهيئة التطبيق
// async function initializeApp() {
//     await initializeAdmin();
//     await initializeNews();
// }

// // إعداد مستمعي الأحداث
// function setupEventListeners() {
//     // القائمة المحمولة
//     const mobileMenuBtn = document.getElementById('mobileMenuBtn');
//     const mobileMenu = document.getElementById('mobileMenu');
//     const menuIcon = document.getElementById('menuIcon');
//     const closeIcon = document.getElementById('closeIcon');

//     if (mobileMenuBtn) {
//         mobileMenuBtn.addEventListener('click', () => {
//             mobileMenu.classList.toggle('hidden');
//             mobileMenu.classList.toggle('mobile-menu');
//             menuIcon.classList.toggle('hidden');
//             closeIcon.classList.toggle('hidden');
//         });
//     }

//     // نموذج الاتصال
//     const contactForm = document.getElementById('contactForm');
//     if (contactForm) {
//         contactForm.addEventListener('submit', handleContactSubmit);
//     }

//     // روابط التنقل السلس
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function(e) {
//             const href = this.getAttribute('href');
//             if (href !== '#' && href !== '#!') {
//                 e.preventDefault();
//                 const target = document.querySelector(href);
//                 if (target) {
//                     target.scrollIntoView({ behavior: 'smooth' });
//                     // إغلاق القائمة المحمولة
//                     if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
//                         mobileMenu.classList.add('hidden');
//                         menuIcon.classList.remove('hidden');
//                         closeIcon.classList.add('hidden');
//                     }
//                 }
//             }
//         });
//     });
// }

// // تحميل الخدمات
// function loadServices() {
//     const servicesGrid = document.getElementById('servicesGrid');
//     if (!servicesGrid) return;

//     servicesGrid.innerHTML = services.map(service => `
//         <div class="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition cursor-pointer service-card fade-in">
//             <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 ${service.color} text-2xl">
//                 ${service.icon}
//             </div>
//             <h3 class="text-xl text-gray-900 mb-2">${service.title}</h3>
//             <p class="text-gray-600">${service.description}</p>
//         </div>
//     `).join('');
// }



// // تحميل الأخبار
// async function loadNews() {
//     const newsGrid = document.getElementById('newsGrid');
//     if (!newsGrid) return;

//     try {
//         const allNews = await getAllNews();
//         const recentNews = allNews.slice(0, 4);

//         newsGrid.innerHTML = recentNews.map(item => `
//             <div class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition cursor-pointer news-card fade-in">
//                 <div class="relative h-64 overflow-hidden news-card-image">
//                     <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover" onerror="this.src='https://via.placeholder.com/400x300?text=صورة+الخبر'">
//                     <div class="absolute top-4 right-4 bg-green-700 text-white px-4 py-2 rounded-lg text-sm">
//                         ${item.category}
//                     </div>
//                 </div>
                
//                 <div class="p-6">
//                     <div class="flex items-center gap-2 text-gray-500 text-sm mb-3">
//                         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
//                         </svg>
//                         <span>${item.date}</span>
//                     </div>
                    
//                     <h3 class="text-2xl text-gray-900 mb-3">
//                         ${item.title}
//                     </h3>
                    
//                     <p class="text-gray-600 mb-4 leading-relaxed">
//                         ${item.description}
//                     </p>
                    
//                     <button class="text-green-700 flex items-center gap-2">
//                         اقرأ المزيد
//                         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
//                         </svg>
//                     </button>
//                 </div>
//             </div>
//         `).join('');
//     } catch (error) {
//         console.error('خطأ في تحميل الأخبار:', error);
//         newsGrid.innerHTML = '<p class="text-center text-gray-500 col-span-full">حدث خطأ في تحميل الأخبار</p>';
//     }
// }

// // معالجة نموذج الاتصال
// function handleContactSubmit(e) {
//     e.preventDefault();
//     showAlert('تم الإرسال', 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
//     e.target.reset();
// }

// // تحديث واجهة المستخدم للمصادقة
// function updateAuthUI() {
//     const user = getCurrentUser();
//     const authSection = document.getElementById('authSection');
//     const mobileAuthSection = document.getElementById('mobileAuthSection');

//     if (user) {
//         // المستخدم مسجل الدخول
//         const userMenuHTML = createUserMenu(user);
//         if (authSection) authSection.innerHTML = userMenuHTML;
//         if (mobileAuthSection) mobileAuthSection.innerHTML = userMenuHTML;
//         setupUserMenuListeners();
//     } else {
//         // المستخدم غير مسجل الدخول
//         const loginButtonHTML = `
//             <button onclick="openLoginModal()" class="bg-green-700 text-white px-6 py-2.5 rounded-lg hover:bg-green-800 transition flex items-center gap-2 shadow-md hover:shadow-lg">
//                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
//                 </svg>
//                 <span class="font-medium">تسجيل الدخول</span>
//             </button>
//         `;
//         if (authSection) authSection.innerHTML = loginButtonHTML;
//         if (mobileAuthSection) mobileAuthSection.innerHTML = loginButtonHTML;
//     }
// }

// // إنشاء قائمة المستخدم
// function createUserMenu(user) {
//     return `
//         <div class="user-menu relative">
//             <button id="userMenuBtn" class="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition">
//                 <div class="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
//                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
//                     </svg>
//                 </div>
//                 <div class="text-right hidden md:block">
//                     <p class="text-sm">${user.name}</p>
//                     ${user.role === 'admin' ? '<p class="text-xs text-green-200">مسؤول</p>' : ''}
//                 </div>
//             </button>

//             <div id="userMenuDropdown" class="user-menu-dropdown">
//                 <div class="px-4 py-3 border-b border-gray-200">
//                     <p class="text-gray-900">${user.name}</p>
//                     <p class="text-sm text-gray-500">${user.email}</p>
//                 </div>

//                 <div class="py-2">
//                     <button onclick="openDashboard()" class="w-full px-4 py-2 text-right text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition">
//                         <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
//                         </svg>
//                         ${user.role === 'admin' ? 'لوحة الإدارة' : 'الخدمات الإلكترونية'}
//                     </button>
//                 </div>

//                 <div class="border-t border-gray-200 pt-2">
//                     <button onclick="handleLogout()" class="w-full px-4 py-2 text-right text-red-600 hover:bg-red-50 flex items-center gap-3 transition">
//                         <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
//                         </svg>
//                         تسجيل الخروج
//                     </button>
//                 </div>
//             </div>
//         </div>
//     `;
// }

// // إعداد مستمعي القائمة المنسدلة للمستخدم
// function setupUserMenuListeners() {
//     const userMenuBtn = document.getElementById('userMenuBtn');
//     const userMenuDropdown = document.getElementById('userMenuDropdown');

//     if (userMenuBtn && userMenuDropdown) {
//         userMenuBtn.addEventListener('click', (e) => {
//             e.stopPropagation();
//             userMenuDropdown.classList.toggle('active');
//         });

//         // إغلاق القائمة عند النقر خارجها
//         document.addEventListener('click', (e) => {
//             if (!userMenuDropdown.contains(e.target) && !userMenuBtn.contains(e.target)) {
//                 userMenuDropdown.classList.remove('active');
//             }
//         });
//     }
// }

// // تسجيل الخروج
// async function handleLogout() {
//     const result = await logout();
//     if (result.success) {
//         showAlert('تم تسجيل الخروج', result.message);
//         updateAuthUI();
//         updateUserName();
//     }
// }

// // فتح نافذة تسجيل الدخول
// function openLoginModal() {
//     const modal = document.getElementById('loginModal');
//     if (!modal) return;

//     modal.innerHTML = createLoginModalHTML();
//     modal.classList.remove('hidden');
//     modal.classList.add('modal-backdrop');
//     setupLoginModalListeners();
// }

// // إنشاء HTML نافذة تسجيل الدخول
// function createLoginModalHTML() {
//     return `
//         <div class="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
//             <div class="bg-gradient-to-r from-green-700 to-green-600 text-white p-6 rounded-t-2xl relative">
//                 <button onclick="closeLoginModal()" class="absolute left-4 top-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
//                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
//                     </svg>
//                 </button>
//                 <div class="text-center">
//                     <div class="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
//                         <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
//                         </svg>
//                     </div>
//                     <h2 class="text-2xl font-semibold mb-2" id="modalTitle">تسجيل الدخول</h2>
//                     <p class="text-green-100 text-sm" id="modalSubtitle">للوصول إلى الخدمات الإلكترونية</p>
//                 </div>
//             </div>

//             <form id="authForm" class="p-6 space-y-4">
//                 <div id="errorMessage" class="hidden alert alert-error"></div>

//                 <div id="registerFields" class="hidden space-y-4">
//                     <div>
//                         <label class="block text-gray-700 mb-2 text-sm flex items-center gap-2">
//                             <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
//                             </svg>
//                             الاسم الكامل
//                         </label>
//                         <input type="text" id="nameInput" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition" placeholder="أدخل اسمك الكامل">
//                     </div>

//                     <div>
//                         <label class="block text-gray-700 mb-2 text-sm flex items-center gap-2">
//                             <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>
//                             </svg>
//                             رقم الهوية الوطنية
//                         </label>
//                         <input type="text" id="nationalIdInput" pattern="[0-9]{10}" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition" placeholder="1xxxxxxxxx">
//                     </div>

//                     <div>
//                         <label class="block text-gray-700 mb-2 text-sm flex items-center gap-2">
//                             <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
//                             </svg>
//                             رقم الجوال
//                         </label>
//                         <input type="tel" id="phoneInput" pattern="05[0-9]{8}" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition" placeholder="05xxxxxxxx">
//                     </div>
//                 </div>

//                 <div>
//                     <label class="block text-gray-700 mb-2 text-sm flex items-center gap-2">
//                         <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
//                         </svg>
//                         البريد الإلكتروني
//                     </label>
//                     <input type="email" id="emailInput" required class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition" placeholder="example@email.com">
//                 </div>

//                 <div>
//                     <label class="block text-gray-700 mb-2 text-sm flex items-center gap-2">
//                         <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
//                         </svg>
//                         كلمة المرور
//                     </label>
//                     <input type="password" id="passwordInput" required minlength="6" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition" placeholder="••••••••">
//                 </div>

//                 <button type="submit" class="w-full bg-green-700 text-white py-3.5 rounded-lg hover:bg-green-800 transition flex items-center justify-center gap-2 font-medium shadow-md hover:shadow-lg">
//                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
//                     </svg>
//                     <span id="submitButtonText">تسجيل الدخول</span>
//                 </button>

//                 <div class="text-center pt-4 border-t">
//                     <p class="text-gray-600 text-sm">
//                         <span id="toggleText">ليس لديك حساب؟</span>
//                         <button type="button" id="toggleModeBtn" class="text-green-700 hover:text-green-800 font-medium mr-1 flex items-center gap-1 inline-flex">
//                             إنشاء حساب جديد
//                             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
//                             </svg>
//                         </button>
//                     </p>
//                 </div>

//                 <div class="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
//                     <p class="mb-1 font-medium">💡 للتجربة، استخدم:</p>
//                     <p class="text-xs">البريد: admin@eastern.gov.sa</p>
//                     <p class="text-xs">كلمة المرور: admin123</p>
//                 </div>
//             </form>
//         </div>
//     `;
// }

// // إعداد مستمعي نافذة تسجيل الدخول
// function setupLoginModalListeners() {
//     const authForm = document.getElementById('authForm');
//     const toggleModeBtn = document.getElementById('toggleModeBtn');
//     let isLoginMode = true;

//     if (authForm) {
//         authForm.addEventListener('submit', handleAuthSubmit);
//     }

//     if (toggleModeBtn) {
//         toggleModeBtn.addEventListener('click', () => {
//             isLoginMode = !isLoginMode;
//             toggleAuthMode(isLoginMode);
//         });
//     }
// }

// // تبديل وضع المصادقة
// function toggleAuthMode(isLogin) {
//     const modalTitle = document.getElementById('modalTitle');
//     const modalSubtitle = document.getElementById('modalSubtitle');
//     const registerFields = document.getElementById('registerFields');
//     const submitButtonText = document.getElementById('submitButtonText');
//     const toggleText = document.getElementById('toggleText');
//     const toggleModeBtn = document.getElementById('toggleModeBtn');
//     const errorMessage = document.getElementById('errorMessage');

//     if (isLogin) {
//         modalTitle.textContent = 'تسجيل الدخول';
//         modalSubtitle.textContent = 'للوصول إلى الخدمات الإلكترونية';
//         registerFields.classList.add('hidden');
//         submitButtonText.textContent = 'تسجيل الدخول';
//         toggleText.textContent = 'ليس لديك حساب؟';
//         toggleModeBtn.innerHTML = `
//             إنشاء حساب جديد
//             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
//             </svg>
//         `;
        
//         // إزالة required من حقول التسجيل
//         document.getElementById('nameInput').removeAttribute('required');
//         document.getElementById('nationalIdInput').removeAttribute('required');
//         document.getElementById('phoneInput').removeAttribute('required');
//     } else {
//         modalTitle.textContent = 'إنشاء حساب جديد';
//         modalSubtitle.textContent = 'انضم إلى منصة الخدمات الإلكترونية';
//         registerFields.classList.remove('hidden');
//         submitButtonText.textContent = 'إنشاء الحساب';
//         toggleText.textContent = 'لديك حساب بالفعل؟';
//         toggleModeBtn.innerHTML = `
//             تسجيل الدخول
//             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
//             </svg>
//         `;
        
//         // إضافة required لحقول التسجيل
//         document.getElementById('nameInput').setAttribute('required', 'required');
//         document.getElementById('nationalIdInput').setAttribute('required', 'required');
//         document.getElementById('phoneInput').setAttribute('required', 'required');
//     }

//     errorMessage.classList.add('hidden');
// }

// // معالجة نموذج المصادقة
// async function handleAuthSubmit(e) {
//     e.preventDefault();
    
//     const email = document.getElementById('emailInput').value;
//     const password = document.getElementById('passwordInput').value;
//     const registerFields = document.getElementById('registerFields');
//     const isLoginMode = registerFields.classList.contains('hidden');
//     const errorMessage = document.getElementById('errorMessage');

//     let result;

//     try {
//         if (isLoginMode) {
//             result = await login(email, password);
//         } else {
//             const name = document.getElementById('nameInput').value;
//             const nationalId = document.getElementById('nationalIdInput').value;
//             const phone = document.getElementById('phoneInput').value;
            
//             result = await register({ name, email, password, nationalId, phone });
//         }

//         if (result.success) {
//             closeLoginModal();
//             showAlert('مرحباً', result.message);
//         } else {
//              showAlert('error', 'خطأ', result.message);
//             errorMessage.classList.remove('hidden');
//         }
//     } catch (error) {
//         console.error('خطأ في المصادقة:', error);
//         errorMessage.textContent = 'حدث خطأ غير متوقع. الرجاء المحاولة مرة أخرى.';
//         errorMessage.classList.remove('hidden');
//     }
// }

// // إغلاق نافذة تسجيل الدخول
// function closeLoginModal() {
//     const modal = document.getElementById('loginModal');
//     if (modal) {
//         modal.classList.add('hidden');
//         modal.innerHTML = '';
//     }
// }
// // فتح لوحة التحكم
// function openDashboard() {
//     const user = getCurrentUser();
//     if (!user) {
//         showAlert('الرجاء تسجيل الدخول أولاً', 'error');
//         return;
//     }

//     const modal = document.getElementById('dashboardModal');
//     if (!modal) return;

//     modal.innerHTML = createDashboardHTML(user);
//     modal.classList.remove('hidden');
//     modal.classList.add('modal-backdrop');
    
//     if (user.role === 'admin') {
//         switchDashboardTab('admin');
//     } else {
//         switchDashboardTab('services');
//     }
// }

// // إنشاء HTML لوحة التحكم
// function createDashboardHTML(user) {
//     const dashboardServices = [
//         { name: 'طلب رخصة بناء', icon: '🏠', color: 'icon-bg-blue' },
//         { name: 'تجديد الهوية', icon: '📄', color: 'icon-bg-green' },
//         { name: 'استخراج شهادة ميلاد', icon: '📄', color: 'icon-bg-purple' },
//         { name: 'طلب رخصة تجارية', icon: '📄', color: 'icon-bg-orange' },
//         { name: 'حجز موعد', icon: '📅', color: 'icon-bg-cyan' },
//         { name: 'تقديم شكوى', icon: '📄', color: 'icon-bg-red' }
//     ];

//     return `
//         <div class="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
//             <div class="bg-gradient-to-r from-green-700 to-green-600 text-white p-6 relative">
//                 <button onclick="closeDashboard()" class="absolute left-4 top-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
//                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
//                     </svg>
//                 </button>
//                 <h2 class="text-2xl mb-2">لوحة التحكم</h2>
//                 <p class="text-green-100">مرحباً ${user.name}</p>
//             </div>

//             <div class="flex-1 overflow-hidden flex">
//                 <div class="w-64 bg-gray-50 border-l border-gray-200 p-4 dashboard-sidebar overflow-y-auto">
//                     <nav class="space-y-2">
//                         ${user.role !== 'admin' ? `
//                         <button onclick="switchDashboardTab('services')" class="tab-button w-full flex items-center gap-3 px-4 py-3 rounded-lg transition active" data-tab="services">
//                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
//                             </svg>
//                             الخدمات الإلكترونية
//                         </button>
//                         <button onclick="switchDashboardTab('requests')" class="tab-button w-full flex items-center gap-3 px-4 py-3 rounded-lg transition text-gray-700 hover:bg-gray-100" data-tab="requests">
//                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
//                             </svg>
//                             طلباتي
//                         </button>
//                         <button onclick="switchDashboardTab('settings')" class="tab-button w-full flex items-center gap-3 px-4 py-3 rounded-lg transition text-gray-700 hover:bg-gray-100" data-tab="settings">
//                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
//                             </svg>
//                             الإعدادات
//                         </button>
//                         ` : ''}
//                         ${user.role === 'admin' ? `
//                         <button onclick="switchDashboardTab('admin')" class="tab-button w-full flex items-center gap-3 px-4 py-3 rounded-lg transition active" data-tab="admin">
//                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
//                             </svg>
//                             إدارة الأخبار
//                         </button>
//                         <button onclick="switchDashboardTab('services')" class="tab-button w-full flex items-center gap-3 px-4 py-3 rounded-lg transition active" data-tab="services">
//                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
//                             </svg>
//                             الخدمات الإلكترونية
//                         </button>
//                         <button onclick="switchDashboardTab('requests')" class="tab-button w-full flex items-center gap-3 px-4 py-3 rounded-lg transition text-gray-700 hover:bg-gray-100" data-tab="requests">
//                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
//                             </svg>
//                             طلباتي
//                         </button>
//                         <button onclick="switchDashboardTab('settings')" class="tab-button w-full flex items-center gap-3 px-4 py-3 rounded-lg transition text-gray-700 hover:bg-gray-100" data-tab="settings">
//                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
//                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
//                             </svg>
//                             الإعدادات
//                         </button>
//                         ` : ''}
//                     </nav>
//                 </div>

//                 <div class="flex-1 overflow-y-auto p-6">
//                     <div id="dashboardContent">
//                         ${user.role === 'admin' ? '<p class="text-center text-gray-500">جار التحميل...</p>' : `
//                         <h3 class="text-2xl text-gray-900 mb-6">الخدمات الإلكترونية المتاحة</h3>
//                         <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                             ${dashboardServices.map(service => `
//                                 <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//                                     <div class="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-3 ${service.color} text-2xl">
//                                         ${service.icon}
//                                     </div>
//                                     <h4 class="text-lg text-gray-900">${service.name}</h4>
//                                 </button>
//                             `).join('')}
//                         </div>
//                         `}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     `;
// }

// // التبديل بين أقسام لوحة التحكم
// async function switchDashboardTab(tabName) {
//     const user = getCurrentUser();
//     if (!user) return;

//     // تحديث الأزرار
//     document.querySelectorAll('.tab-button').forEach(btn => {
//         if (btn.dataset.tab === tabName) {
//             btn.classList.add('active');
//             btn.classList.remove('text-gray-700', 'hover:bg-gray-100');
//         } else {
//             btn.classList.remove('active');
//             btn.classList.add('text-gray-700', 'hover:bg-gray-100');
//         }
//     });

//     const dashboardContent = document.getElementById('dashboardContent');
//     if (!dashboardContent) return;

//     // تحميل المحتوى حسب التبويب
//     switch (tabName) {
//         case 'admin':
//             await loadAdminNewsManager();
//             break;
//         case 'services':
//             dashboardContent.innerHTML = `
//                 <h3 class="text-2xl text-gray-900 mb-6">الخدمات الإلكترونية المتاحة</h3>
//                 <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-blue text-2xl">
//             <i class="fa-solid fa-list text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">دليل الخدمات</h4>
//     </button>

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-green text-2xl">
//             <i class="fa-solid fa-magnifying-glass text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">خدمة الإستعلام</h4>
//     </button>

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-purple text-2xl">
//             <i class="fa-solid fa-file-signature text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">التصاريح</h4>
//     </button>

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-orange text-2xl">
//             <i class="fa-solid fa-briefcase text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">خدمات الموردين</h4>
//     </button>

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-cyan text-2xl">
//             <i class="fa-solid fa-database text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">البيانات المفتوحة</h4>
//     </button>

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-red text-2xl">
//             <i class="fa-solid fa-laptop-code text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">الخدمات الإلكترونية</h4>
//     </button>

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-yellow text-2xl">
//             <i class="fa-solid fa-calendar-days text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">الفعاليات والأنشطة</h4>
//     </button>

//     <button class="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition text-right">
//         <div class="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4 icon-bg-indigo text-2xl">
//             <i class="fa-solid fa-chart-line text-green-700 text-3xl"></i>
//         </div>
//         <h4 class="text-xl text-gray-900">قياس رضا المستفيدين</h4>
//     </button>

// </div>


//             `;
//             break;
//         case 'requests':
//             dashboardContent.innerHTML = `
//                 <h3 class="text-2xl text-gray-900 mb-6">طلباتي</h3>
//                 <div class="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
//                     <svg class="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
//                     </svg>
//                     <p class="text-gray-500 text-lg mb-2">لا توجد طلبات حالياً</p>
//                     <p class="text-gray-400 text-sm">يمكنك تقديم طلب جديد من قسم الخدمات الإلكترونية</p>
//                 </div>
//             `;
//             break;
//         case 'settings':
//             dashboardContent.innerHTML = `
//                 <h3 class="text-2xl text-gray-900 mb-6">الإعدادات</h3>
//                 <div class="bg-white rounded-xl border border-gray-200 p-6">
//                     <div class="space-y-4">
//                         <div class="border-b pb-4">
//                             <h4 class="text-lg text-gray-900 mb-2">معلومات الحساب</h4>
//                             <div class="space-y-2">
//                                 <div class="flex justify-between">
//                                     <span class="text-gray-600">الاسم:</span>
//                                     <span class="text-gray-900">${user.name}</span>
//                                 </div>
//                                 <div class="flex justify-between">
//                                     <span class="text-gray-600">البريد الإلكتروني:</span>
//                                     <span class="text-gray-900">${user.email}</span>
//                                 </div>
//                                 <div class="flex justify-between">
//                                     <span class="text-gray-600">الدور:</span>
//                                     <span class="text-gray-900">${user.role === 'admin' ? 'مسؤول' : 'مواطن'}</span>
//                                 </div>
//                             </div>
//                         </div>
//                        <button onclick="openEditUserModal() " 
//         class="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition">
//     تعديل المعلومات
// </button>

//                     </div>
//                 </div>
//             `;
//             break;
//     }
// }

// // إنشاء HTML نافذة تعديل المستخدم
// function createEditUserModalHTML(user) {
//     return `
//     <div class="bg-white rounded-2xl max-w-md w-full p-6">
//         <div class="flex justify-between items-center mb-4">
//             <h2 class="text-xl font-semibold">تعديل البيانات</h2>
//             <button onclick="closeEditUserModal()" class="text-gray-500 hover:text-gray-800">&times;</button>
//         </div>

//         <form id="editUserForm" class="space-y-4">
//             <div>
//                 <label>الاسم:</label>
//                 <input type="text" id="editNameInput" class="w-full border p-2 rounded" value="${user.name}" required>
//             </div>
//             <div>
//                 <label>البريد الإلكتروني:</label>
//                 <input type="email" id="editEmailInput" class="w-full border p-2 rounded" value="${user.email}" required>
//             </div>
//             <div>
//                 <label>رقم الجوال:</label>
//                 <input type="tel" id="editPhoneInput" class="w-full border p-2 rounded" value="${user.phone}" pattern="05[0-9]{8}" required>
//             </div>
//             <button type="submit" class="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">حفظ التعديلات</button>
//         </form>
//     </div>
//     `;
// }

// // فتح نافذة تعديل المستخدم
// function openEditUserModal() {
//     const user = getCurrentUser();
//     if (!user) return showAlert('المستخدم غير موجود', 'error');

//     const modal = document.createElement('div');
//     modal.id = 'editUserModal';
//     modal.className = 'fixed inset-0 bg-black/30 flex items-center justify-center z-50';
//     modal.innerHTML = createEditUserModalHTML(user);
//     document.body.appendChild(modal);

//     const form = document.getElementById('editUserForm');
//     form.addEventListener('submit', async (e) => {
//         e.preventDefault();
//         const updatedData = {
//             name: document.getElementById('editNameInput').value,
//             email: document.getElementById('editEmailInput').value,
//             phone: document.getElementById('editPhoneInput').value,
//         };

//         const result = await updateUserData(user.id, updatedData);

//         showAlert(result.message, result.success ? 'success' : 'error');

//         if (result.success) {
//             closeEditUserModal();
//             openDashboard();
//         }
//     });
// }


// // إغلاق نافذة تعديل المستخدم
// function closeEditUserModal() {
//     const modal = document.getElementById('editUserModal');
//     if (modal) modal.remove();
//     updateAuthUI();
// }

// // تحميل لوحة إدارة الأخبار للمسؤول
// async function loadAdminNewsManager() {
//     const dashboardContent = document.getElementById('dashboardContent');
//     if (!dashboardContent) return;

//     dashboardContent.innerHTML = `
//         <div class="mb-6 flex justify-between items-center">
//             <h3 class="text-2xl text-gray-900">إدارة الأخبار والفعاليات</h3>
//             <button onclick="openAddNewsModal()" class="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition flex items-center gap-2">
//                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
//                 </svg>
//                 إضافة خبر جديد
//             </button>
//         </div>
//         <div id="adminNewsList" class="space-y-4">
//             <p class="text-center text-gray-500">جار تحميل الأخبار...</p>
//         </div>
//     `;

//     try {
//         const allNews = await getAllNews();
//         const adminNewsList = document.getElementById('adminNewsList');
        
//         if (allNews.length === 0) {
//             adminNewsList.innerHTML = `
//                 <div class="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
//                     <p class="text-gray-500">لا توجد أخبار حالياً</p>
//                 </div>
//             `;
//             return;
//         }

//         adminNewsList.innerHTML = allNews.map(news => `
//             <div class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition">
//                 <div class="flex items-start gap-4">
//                     <img src="${news.image}" alt="${news.title}" class="w-32 h-24 object-cover rounded-lg" onerror="this.src='https://via.placeholder.com/128x96?text=صورة'">
//                     <div class="flex-1">
//                         <div class="flex justify-between items-start mb-2">
//                             <div>
//                                 <h4 class="text-xl text-gray-900 mb-1">${news.title}</h4>
//                                 <div class="flex items-center gap-4 text-sm text-gray-500">
//                                     <span class="flex items-center gap-1">
//                                         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
//                                         </svg>
//                                         ${news.date}
//                                     </span>
//                                     <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">${news.category}</span>
//                                 </div>
//                             </div>
//                             <div class="flex gap-2">
//                                 <button onclick="deleteNewsItem('${news.id}')" class="text-red-600 hover:bg-red-50 p-2 rounded-lg transition">
//                                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
//                                     </svg>
//                                 </button>
//                                 <button onclick="openEditNewsModal('${news.id}')" 
//     class="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition">
//     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
//               d="M11 5h2m2 0h2m-6 14h6m-6 0H7m-.879-4.879l9.9-9.9a2.121 2.121 0 013 3l-9.9 9.9a2 2 0 01-.879.516l-3.4.85a1 1 0 01-1.212-1.212l.85-3.4a2 2 0 01.516-.879z" />
//     </svg>
// </button>

                                
//                             </div>
//                         </div>
//                         <p class="text-gray-600 text-sm">${news.description}</p>
//                     </div>
//                 </div>
//             </div>
//         `).join('');
//     } catch (error) {
//         console.error('خطأ في تحميل الأخبار:', error);
//         document.getElementById('adminNewsList').innerHTML = `
//             <div class="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
//                 <p class="text-red-600">حدث خطأ في تحميل الأخبار</p>
//             </div>
//         `;
//     }
// }

// // فتح نافذة إضافة خبر
// function openAddNewsModal() {
//     const modalHTML = `
//         <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div class="bg-gradient-to-r from-green-700 to-green-600 text-white p-6 rounded-t-2xl relative">
//                 <button onclick="closeAddNewsModal()" class="absolute left-4 top-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
//                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
//                     </svg>
//                 </button>
//                 <h2 class="text-2xl font-semibold">إضافة خبر جديد</h2>
//             </div>

//             <form id="addNewsForm" class="p-6 space-y-4">
//                 <div>
//                     <label class="block text-gray-700 mb-2">عنوان الخبر</label>
//                     <input type="text" id="newsTitle" required class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition" placeholder="أدخل عنوان الخبر">
//                 </div>

//                 <div>
//                     <label class="block text-gray-700 mb-2">التصنيف</label>
//                     <select id="newsCategory" required class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition">
//                         <option value="">اختر التصنيف</option>
//                         <option value="مشاريع">مشاريع</option>
//                         <option value="استقبال">استقبال</option>
//                         <option value="رعاية">رعاية</option>
//                         <option value="زيارة">زيارة</option>
//                         <option value="تعليم">تعليم</option>
//                         <option value="صحة">صحة</option>
//                     </select>
//                 </div>

//                 <div class="mb-4">
//     <label class="block mb-2 text-gray-700">تاريخ الخبر</label>
//     <input type="text" id="newsDate" class="border p-2 w-full rounded" placeholder="1 نوفمبر 2025">
// </div>


//                 <div>
//                     <label class="block text-gray-700 mb-2">الوصف المختصر</label>
//                     <textarea id="newsDescription" required rows="3" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition resize-none" placeholder="وصف مختصر للخبر"></textarea>
//                 </div>

//                 <div>
//                     <label class="block text-gray-700 mb-2">المحتوى الكامل</label>
//                     <textarea id="newsContent" required rows="6" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition resize-none" placeholder="المحتوى التفصيلي للخبر"></textarea>
//                 </div>

//                 <div>
//                     <label class="block text-gray-700 mb-2">رابط الصورة</label>
//                     <input type="url" id="newsImage" required class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition" placeholder="https://example.com/image.jpg">
//                 </div>

//                 <div class="flex gap-4 pt-4">
//                     <button type="submit" class="flex-1 bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition">
//                         إضافة الخبر
//                     </button>
//                     <button type="button" onclick="closeAddNewsModal()" class="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition">
//                         إلغاء
//                     </button>
//                 </div>
//             </form>
//         </div>
//     `;

//     const modal = document.getElementById('dashboardModal');
//     const tempModal = document.createElement('div');
//     tempModal.id = 'addNewsModal';
//     tempModal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
//     tempModal.innerHTML = modalHTML;
//     document.body.appendChild(tempModal);

//     document.getElementById('addNewsForm').addEventListener('submit', handleAddNews);
// }

// // معالجة إضافة خبر جديد
// async function handleAddNews(e) {
//     e.preventDefault();

//     const newsData = {
//         title: document.getElementById('newsTitle').value,
//         category: document.getElementById('newsCategory').value,
//         description: document.getElementById('newsDescription').value,
//         content: document.getElementById('newsContent').value,
//         image: document.getElementById('newsImage').value,
//      date : document.getElementById("newsDate").value

//     };

//     const result = await addNews(newsData);
    

//     if (result.success) {
//     showAlert(result.message, "success");
//       closeAddNewsModal();
//         await loadAdminNewsManager();
//         await loadNews(); // تحديث قسم الأخبار في الصفحة الرئيسية
// } else {
//     showAlert(result.message, "error");
// }

// }

// // إغلاق نافذة إضافة خبر
// function closeAddNewsModal() {
//     const modal = document.getElementById('addNewsModal');
//     if (modal) {
//         modal.remove();
//     }
// }
// // حذف خبر
// async function deleteNewsItem(id) {
//     showConfirm(
//     "تأكيد الحذف",
//     "هل أنت متأكد من حذف هذا الخبر؟",
//     async () => {
//         const result = await deleteNews(id);

//         if (result.success) {
//             showAlert(result.message, "success");
//             loadNews(); // إعادة تحميل القائمة
//         } else {
//             showAlert(result.message, "error");
//         }
//     }
// );


//     const result = await deleteNews(id);
    

//     if (result.success) {
//     showAlert(result.message, "success");
//     await loadAdminNewsManager();
//         await loadNews(); // تحديث قسم الأخبار في الصفحة الرئيسية
// } else {
//     showAlert(result.message, "error");
// }

// }

// // فتح تعديل الخبر 
// async function openEditNewsModal(id) {
//     const newsItem = await getNewsById(id);

//     const modal = document.getElementById('editNewsModal');
//     modal.innerHTML = `
//     <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//         <div class="bg-gradient-to-r from-green-700 to-green-600 text-white p-6 rounded-t-2xl relative">
//             <button onclick="closeEditNewsModal()" class="absolute left-4 top-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
//                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
//                 </svg>
//             </button>
//             <h2 class="text-2xl font-semibold">تعديل الخبر</h2>
//         </div>

//         <form id="editNewsForm" class="p-6 space-y-4">
//             <input type="hidden" id="editNewsId" value="${id}">

//             <div>
//                 <label class="block text-gray-700 mb-2">عنوان الخبر</label>
//                 <input type="text" id="editNewsTitle" value="${newsItem.title}" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition">
//             </div>

//             <div>
//                 <label class="block text-gray-700 mb-2">التصنيف</label>
//                 <select id="editNewsCategory" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition">
//                     <option value="">اختر التصنيف</option>
//                     <option value="مشاريع" ${newsItem.category==="مشاريع" ? "selected":""}>مشاريع</option>
//                     <option value="استقبال" ${newsItem.category==="استقبال" ? "selected":""}>استقبال</option>
//                     <option value="رعاية" ${newsItem.category==="رعاية" ? "selected":""}>رعاية</option>
//                     <option value="زيارة" ${newsItem.category==="زيارة" ? "selected":""}>زيارة</option>
//                     <option value="تعليم" ${newsItem.category==="تعليم" ? "selected":""}>تعليم</option>
//                     <option value="صحة" ${newsItem.category==="صحة" ? "selected":""}>صحة</option>
//                 </select>
//             </div>

//             <div>
//                 <label class="block mb-2 text-gray-700">تاريخ الخبر</label>
//                 <input type="date" id="editNewsDate" value="${newsItem.date || ''}" class="border p-2 w-full rounded">
//             </div>

//             <div>
//                 <label class="block text-gray-700 mb-2">الوصف المختصر</label>
//                 <textarea id="editNewsDescription" rows="3" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition resize-none">${newsItem.description}</textarea>
//             </div>

//             <div>
//                 <label class="block text-gray-700 mb-2">المحتوى الكامل</label>
//                 <textarea id="editNewsContent" rows="6" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition resize-none">${newsItem.content}</textarea>
//             </div>

//             <div>
//                 <label class="block text-gray-700 mb-2">رابط الصورة</label>
//                 <input type="url" id="editNewsImage" value="${newsItem.image}" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition">
//             </div>

//             <div class="flex gap-4 pt-4">
//                 <button type="button" onclick="handleEditNews(event)" class="flex-1 bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition">
//                     حفظ التعديلات
//                 </button>
//                 <button type="button" onclick="closeEditNewsModal()" class="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition">
//                     إلغاء
//                 </button>
//             </div>
//         </form>
//     </div>
//     `;

//     modal.classList.remove('hidden');
//     modal.classList.add('visible');
// }


// //تعديل الخبر
// async function handleEditNews(e) {
//     e.preventDefault();

//     const id = document.getElementById('editNewsId').value;

//     const updatedData = {
//         title: document.getElementById('editNewsTitle').value,
//         category: document.getElementById('editNewsCategory').value,
//         description: document.getElementById('editNewsDescription').value,
//         content: document.getElementById('editNewsContent').value,
//         image: document.getElementById('editNewsImage').value,
//         date: document.getElementById('editNewsDate').value,
//         updatedAt: new Date()
//     };

//     const result = await updateNews(id, updatedData);

//     if (result.success) {
//         showAlert("تم تحديث الخبر بنجاح", "success");
//         closeEditNewsModal(); // <-- هنا نفس طريقة closeAddNewsModal
//         await loadAdminNewsManager();
//         await loadNews();
//     } else {
//        showAlert("حدث خطأ أثناء التعديل", "error");

//     }
// }

// function closeEditNewsModal() {
//     const modal = document.getElementById('editNewsModal');
//     modal.innerHTML = '';
//     modal.classList.remove('visible');
//     modal.classList.add('hidden');
// }

// // إغلاق لوحة التحكم
// function closeDashboard() {
//     const modal = document.getElementById('dashboardModal');
//     if (modal) {
//         modal.classList.add('hidden');
//         modal.innerHTML = '';
//     }
// }
// function updateDate() {
//     const dateEl = document.getElementById('date');
//     if (!dateEl) return;

//     const now = new Date();

//     // الأيام والأشهر بالعربي
//     const days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
//     const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

//     const dayName = days[now.getDay()];
//     const date = now.getDate();
//     const monthName = months[now.getMonth()];
//     const year = now.getFullYear();

//     // عرض اليوم والتاريخ فقط
//     dateEl.textContent = `${dayName}، ${date} ${monthName} ${year}`;
// }

// // التحديث كل يوم في منتصف الليل أو كل ثانية (اختياري)
// updateDate(); // تحديث فور التحميل

// // معالجة إضافة خبر جديد
// async function handleAddNews(e) {
//     e.preventDefault();

//     const newsData = {
//         title: document.getElementById('newsTitle').value,
//         category: document.getElementById('newsCategory').value,
//         description: document.getElementById('newsDescription').value,
//         content: document.getElementById('newsContent').value,
//         image: document.getElementById('newsImage').value,
//      date : document.getElementById("newsDate").value

//     };

//     const result = await addNews(newsData);
    
//     if (result.success) {
//         alert(result.message);
//         closeAddNewsModal();
//         await loadAdminNewsManager();
//         await loadNews(); // تحديث قسم الأخبار في الصفحة الرئيسية
//     } else {
//         alert(result.message);
//     }
// }

// // حذف خبر
// async function deleteNewsItem(id) {
//     if (!confirm('هل أنت متأكد من حذف هذا الخبر؟')) {
//         return;
//     }

//     const result = await deleteNews(id);
    
//     if (result.success) {
//         alert(result.message);
//         await loadAdminNewsManager();
//         await loadNews(); // تحديث قسم الأخبار في الصفحة الرئيسية
//     } else {
//         alert(result.message);
//     }
// }


// // فتح تنبيه مخصص
// function showAlert(title, message) {
//     const alertBox = document.getElementById('customAlert');
//     document.getElementById('alertTitle').textContent = title;
//     document.getElementById('alertMessage').textContent = message;

//     alertBox.classList.remove('hidden');
//     alertBox.classList.add('flex');
// }

// // إغلاق التنبيه
// function closeAlert() {
//     const alertBox = document.getElementById('customAlert');
//     alertBox.classList.add('hidden');
//     alertBox.classList.remove('flex');
// }
// async function showConfirm(title, message) {
//     return new Promise((resolve) => {
//         const confirmBox = document.createElement('div');
//         confirmBox.className = 'fixed inset-0 bg-black/40 flex items-center justify-center z-50';
//         confirmBox.innerHTML = `
//             <div class="bg-white rounded-2xl shadow-lg max-w-md w-full p-6 text-center relative">
//                 <h3 class="text-lg font-bold mb-2 text-gray-900">${title}</h3>
//                 <p class="text-gray-700 mb-4">${message}</p>
//                 <div class="flex justify-center gap-4">
//                     <button id="confirmYes" class="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition">نعم</button>
//                     <button id="confirmNo" class="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition">لا</button>
//                 </div>
//             </div>
//         `;
//         document.body.appendChild(confirmBox);

//         confirmBox.querySelector('#confirmYes').addEventListener('click', () => {
//             confirmBox.remove();
//             resolve(true);
//         });
//         confirmBox.querySelector('#confirmNo').addEventListener('click', () => {
//             confirmBox.remove();
//             resolve(false);
//         });
//     });
// }