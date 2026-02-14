<template>
  <footer class="bg-gray-50 border-t border-gray-200 mt-16">
    <div class="container mx-auto px-4 py-12">
      <div class="bg-white rounded-2xl p-8 shadow-sm mb-12">
        <div class="max-w-md mr-auto">
          <h3 class="text-xl font-bold text-gray-900 mb-2">عضویت در خبرنامه</h3>
          <p class="text-sm text-gray-600 mb-4">
            با عضویت در خبرنامه از جدیدترین اخبار و مطالب با خبر شوید
          </p>
          <div class="flex gap-2">
            <button class="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg text-sm transition shrink-0">
              ارسال
            </button>
            <input
              type="email"
              placeholder="ایمیل یا شماره تماس خود را وارد کنید"
              class="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
        <div>
          <h4 class="font-bold text-gray-900 mb-4">کاربران</h4>
          <ul class="space-y-3">
            <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900">ثبت نام</a></li>
            <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900">ورود</a></li>
            <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900">شرایط استفاده</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-bold text-gray-900 mb-4">پشتیبانی</h4>
          <ul class="space-y-3">
            <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900">درباره ما</a></li>
            <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900">همکاری تجاری</a></li>
            <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900">اخبار پلنوین</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-bold text-gray-900 mb-4">اطلاعات تماس</h4>
          <ul class="space-y-3">
            <li class="text-sm text-gray-600">021-2365897</li>
            <li class="text-sm text-gray-600">
              تهران، خیابان شریعتی، بالاتر از پل صدر، خیابان گل نبی، پلاک ۱۵۷، طبقه ۲، واحد ۳
            </li>
            <li class="text-sm text-gray-600">شنبه تا چهارشنبه: 9 تا 20:30</li>
            <li class="text-sm text-gray-600">پنچ شنبه: 9 تا 14</li>
            <li class="text-sm text-gray-600">جمعه: تعطیل</li>
          </ul>
        </div>

        <div class="col-span-2 lg:col-span-2 flex justify-center lg:justify-end">
          <div class="text-center lg:text-right">
            <NuxtLink to="/" class="inline-flex items-center gap-3 mb-6">
              <div class="text-right">
                <div class="text-2xl font-bold text-gray-900">پلنووین</div>
                <div class="text-xs text-gray-500">رایتلی پلتفرم هوشمند خبری</div>
              </div>
              <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 10a1 1 0 112 0v3a1 1 0 11-2 0v-3zm1-4a1 1 0 110 2 1 1 0 010-2z"/>
                </svg>
              </div>
            </NuxtLink>
            <p class="text-sm text-gray-600 leading-relaxed max-w-md mb-6">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای
            </p>
          </div>
        </div>
      </div>

      <div class="pt-8 border-t border-gray-200">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-sm text-gray-500">
            تمام حقوق مادی و معنوی متعلق به پلنوین است
          </p>
          <div class="flex items-center gap-4">
            <a href="#" class="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-700 transition">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
              </svg>
            </a>
            <a href="#" class="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-700 transition">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
            </a>
            <a href="#" class="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-700 transition">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a href="#" class="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-700 transition">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
