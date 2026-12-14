const players = [

  // =====================================
  // ۲۰ بازیکن معاصر
  // =====================================

  { id: 1, name: "لیونل مسی", type: "بازیکن", nationality: "آرژانتین", continent: "آمریکای جنوبی", position: "مهاجم", positionGroup: "حمله", club: "اینتر میامی", league: "MLS", birthDate: "1987-06-24" },

  { id: 2, name: "کریستیانو رونالدو", type: "بازیکن", nationality: "پرتغال", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "النصر", league: "لیگ عربستان", birthDate: "1985-02-05" },

  { id: 3, name: "کیلیان امباپه", type: "بازیکن", nationality: "فرانسه", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "رئال مادرید", league: "لالیگا", birthDate: "1998-12-20" },

  { id: 4, name: "نیمار", type: "بازیکن", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مهاجم", positionGroup: "حمله", club: "سانتوس", league: "سری آ برزیل", birthDate: "1992-02-05" },

  { id: 5, name: "ارلینگ هالند", type: "بازیکن", nationality: "نروژ", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "منچسترسیتی", league: "لیگ برتر انگلیس", birthDate: "2000-07-21" },

  { id: 6, name: "محمد صلاح", type: "بازیکن", nationality: "مصر", continent: "آفریقا", position: "مهاجم", positionGroup: "حمله", club: "ترابزون‌اسپور", league: "سوپر لیگ ترکیه", birthDate: "1992-06-15" },

  { id: 7, name: "کوین دی بروینه", type: "بازیکن", nationality: "بلژیک", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "ناپولی", league: "سری آ ایتالیا", birthDate: "1991-06-28" },

  { id: 8, name: "مهدی طارمی", type: "بازیکن", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "الوصل", league: "لیگ امارات", birthDate: "1992-09-18" },

  { id: 9, name: "هری کین", type: "بازیکن", nationality: "انگلیس", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بایرن مونیخ", league: "بوندس‌لیگا", birthDate: "1993-07-28" },

  { id: 10, name: "وینیسیوس جونیور", type: "بازیکن", nationality: "برزیل", continent: "آمریکای جنوبی", position: "وینگر", positionGroup: "حمله", club: "رئال مادرید", league: "لالیگا", birthDate: "2000-07-12" },

  { id: 11, name: "جود بلینگام", type: "بازیکن", nationality: "انگلیس", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "رئال مادرید", league: "لالیگا", birthDate: "2003-06-29" },

  { id: 12, name: "سون هیونگ مین", type: "بازیکن", nationality: "کره جنوبی", continent: "آسیا", position: "وینگر", positionGroup: "حمله", club: "لس‌آنجلس اف‌سی", league: "MLS", birthDate: "1992-07-08" },

  { id: 13, name: "رابرت لواندوفسکی", type: "بازیکن", nationality: "لهستان", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "شیکاگو فایر", league: "MLS", birthDate: "1988-08-21" },

  { id: 14, name: "سردار آزمون", type: "بازیکن", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "شباب الاهلی", league: "لیگ امارات", birthDate: "1995-01-01" },

  { id: 15, name: "علیرضا جهانبخش", type: "بازیکن", nationality: "ایران", continent: "آسیا", position: "وینگر", positionGroup: "حمله", club: "اکسلسیور", league: "اردیویسه هلند", birthDate: "1993-08-11" },

  { id: 16, name: "برونو فرناندز", type: "بازیکن", nationality: "پرتغال", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "منچستریونایتد", league: "لیگ برتر انگلیس", birthDate: "1994-09-08" },

  { id: 17, name: "فیل فودن", type: "بازیکن", nationality: "انگلیس", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "منچسترسیتی", league: "لیگ برتر انگلیس", birthDate: "2000-05-28" },

  { id: 18, name: "لامین یامال", type: "بازیکن", nationality: "اسپانیا", continent: "اروپا", position: "وینگر", positionGroup: "حمله", club: "بارسلونا", league: "لالیگا", birthDate: "2007-07-13" },

  { id: 19, name: "جمال موسیالا", type: "بازیکن", nationality: "آلمان", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بایرن مونیخ", league: "بوندس‌لیگا", birthDate: "2003-02-26" },

  { id: 20, name: "ویکتور اوسیمن", type: "بازیکن", nationality: "نیجریه", continent: "آفریقا", position: "مهاجم", positionGroup: "حمله", club: "گالاتاسرای", league: "سوپر لیگ ترکیه", birthDate: "1998-12-29" },


  // =====================================
  // ۲۰ اسطوره و بازیکن بازنشسته قبلی
  // =====================================

  { id: 21, name: "علی دایی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1969-03-21" },

  { id: 22, name: "علی کریمی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1978-11-08" },

  { id: 23, name: "مهدی مهدوی‌کیا", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1977-07-24" },

  { id: 24, name: "جواد نکونام", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1980-09-06" },

  { id: 25, name: "کریم باقری", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1974-02-20" },

  { id: 26, name: "سید جلال حسینی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1982-03-03" },

  { id: 27, name: "وحید هاشمیان", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1976-07-21" },

  { id: 28, name: "ناصر حجازی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "دروازه‌بان", positionGroup: "دروازه", club: "بازنشسته", league: "بازنشسته", birthDate: "1949-12-14" },

  { id: 29, name: "فرهاد مجیدی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1976-06-03" },

  { id: 30, name: "مسعود شجاعی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1984-06-09" },

  { id: 31, name: "زین‌الدین زیدان", type: "اسطوره", nationality: "فرانسه", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1972-06-23" },

  { id: 32, name: "رونالدو نازاریو", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1976-09-18" },

  { id: 33, name: "رونالدینیو", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1980-03-21" },

  { id: 34, name: "دیوید بکام", type: "اسطوره", nationality: "انگلیس", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1975-05-02" },

  { id: 35, name: "ژاوی", type: "اسطوره", nationality: "اسپانیا", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1980-01-25" },

  { id: 36, name: "آندرس اینیستا", type: "اسطوره", nationality: "اسپانیا", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1984-05-11" },

  { id: 37, name: "پائولو مالدینی", type: "اسطوره", nationality: "ایتالیا", continent: "اروپا", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1968-06-26" },

  { id: 38, name: "جان‌لوئیجی بوفون", type: "اسطوره", nationality: "ایتالیا", continent: "اروپا", position: "دروازه‌بان", positionGroup: "دروازه", club: "بازنشسته", league: "بازنشسته", birthDate: "1978-01-28" },

  { id: 39, name: "تیری آنری", type: "اسطوره", nationality: "فرانسه", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1977-08-17" },

  { id: 40, name: "آندره‌آ پیرلو", type: "اسطوره", nationality: "ایتالیا", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1979-05-19" },


  // =====================================
  // ۱۰ مربی قبلی
  // =====================================

  { id: 41, name: "پپ گواردیولا", type: "مربی", nationality: "اسپانیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1971-01-18" },

  { id: 42, name: "ژوزه مورینیو", type: "مربی", nationality: "پرتغال", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "رئال مادرید", league: "لالیگا", birthDate: "1963-01-26" },

  { id: 43, name: "کارلو آنچلوتی", type: "مربی", nationality: "ایتالیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "تیم ملی برزیل", league: "تیم ملی", birthDate: "1959-06-10" },

  { id: 44, name: "یورگن کلوپ", type: "مربی", nationality: "آلمان", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "تیم ملی آلمان", league: "تیم ملی", birthDate: "1967-06-16" },

  { id: 45, name: "سر الکس فرگوسن", type: "مربی", nationality: "اسکاتلند", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بازنشسته", league: "بازنشسته", birthDate: "1941-12-31" },

  { id: 46, name: "میکل آرتتا", type: "مربی", nationality: "اسپانیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "آرسنال", league: "لیگ برتر انگلیس", birthDate: "1982-03-26" },

  { id: 47, name: "توماس توخل", type: "مربی", nationality: "آلمان", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "تیم ملی انگلیس", league: "تیم ملی", birthDate: "1973-08-29" },

  { id: 48, name: "ژابی آلونسو", type: "مربی", nationality: "اسپانیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "چلسی", league: "لیگ برتر انگلیس", birthDate: "1981-11-25" },

  { id: 49, name: "امیر قلعه‌نویی", type: "مربی", nationality: "ایران", continent: "آسیا", position: "مربی", positionGroup: "مربی", club: "تیم ملی ایران", league: "تیم ملی", birthDate: "1963-11-21" },

  { id: 50, name: "برانکو ایوانکوویچ", type: "مربی", nationality: "کرواسی", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1954-02-28" },


  // =====================================
  // ۱۰ چهره جدید فوتبال ایران
  // =====================================

  { id: 51, name: "احمدرضا عابدزاده", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "دروازه‌بان", positionGroup: "دروازه", club: "بازنشسته", league: "بازنشسته", birthDate: "1966-05-25" },

  { id: 52, name: "علی پروین", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1946-10-12" },

  { id: 53, name: "حمید استیلی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1967-04-01" },

  { id: 54, name: "آندرانيک تیموریان", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1983-03-06" },

  { id: 55, name: "فریدون زندی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1979-04-26" },

  { id: 56, name: "آرش برهانی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1983-09-14" },

  { id: 57, name: "رضا عنایتی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1976-09-23" },

  { id: 58, name: "حسین کعبی", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1985-09-23" },

  { id: 59, name: "جواد کاظمیان", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1981-04-23" },

  { id: 60, name: "محرم نویدکیا", type: "اسطوره", nationality: "ایران", continent: "آسیا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1982-11-01" },


  // =====================================
  // ۳۰ اسطوره جدید فوتبال جهان
  // =====================================

  { id: 61, name: "پله", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1940-10-23" },

  { id: 62, name: "دیگو مارادونا", type: "اسطوره", nationality: "آرژانتین", continent: "آمریکای جنوبی", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1960-10-30" },

  { id: 63, name: "یوهان کرایف", type: "اسطوره", nationality: "هلند", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1947-04-25" },

  { id: 64, name: "فرانتس بکن‌بائر", type: "اسطوره", nationality: "آلمان", continent: "اروپا", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1945-09-11" },

  { id: 65, name: "اوزه‌بیو", type: "اسطوره", nationality: "پرتغال", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1942-01-25" },

  { id: 66, name: "جرج بست", type: "اسطوره", nationality: "ایرلند شمالی", continent: "اروپا", position: "وینگر", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1946-05-22" },

  { id: 67, name: "گارینشا", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "وینگر", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1933-10-28" },

  { id: 68, name: "لو یاشین", type: "اسطوره", nationality: "شوروی", continent: "اروپا", position: "دروازه‌بان", positionGroup: "دروازه", club: "بازنشسته", league: "بازنشسته", birthDate: "1929-10-22" },

  { id: 69, name: "بابی چارلتون", type: "اسطوره", nationality: "انگلیس", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1937-10-11" },

  { id: 70, name: "گرد مولر", type: "اسطوره", nationality: "آلمان", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1945-11-03" },

  { id: 71, name: "فرنتس پوشکاش", type: "اسطوره", nationality: "مجارستان", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1927-04-01" },

  { id: 72, name: "میشل پلاتینی", type: "اسطوره", nationality: "فرانسه", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1955-06-21" },

  { id: 73, name: "مارکو فان باستن", type: "اسطوره", nationality: "هلند", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1964-10-31" },

  { id: 74, name: "رود گولیت", type: "اسطوره", nationality: "هلند", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1962-09-01" },

  { id: 75, name: "لوتار ماتئوس", type: "اسطوره", nationality: "آلمان", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1961-03-21" },

  { id: 76, name: "فرانکو بارزی", type: "اسطوره", nationality: "ایتالیا", continent: "اروپا", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1960-05-08" },

  { id: 77, name: "روبرتو باجو", type: "اسطوره", nationality: "ایتالیا", continent: "اروپا", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1967-02-18" },

  { id: 78, name: "کافو", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1970-06-07" },

  { id: 79, name: "روبرتو کارلوس", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مدافع", positionGroup: "دفاع", club: "بازنشسته", league: "بازنشسته", birthDate: "1973-04-10" },

  { id: 80, name: "ریوالدو", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1972-04-19" },

  { id: 81, name: "کاکا", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1982-04-22" },

  { id: 82, name: "فرانچسکو توتی", type: "اسطوره", nationality: "ایتالیا", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1976-09-27" },

  { id: 83, name: "الساندرو دل پیرو", type: "اسطوره", nationality: "ایتالیا", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1974-11-09" },

  { id: 84, name: "وین رونی", type: "اسطوره", nationality: "انگلیس", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1985-10-24" },

  { id: 85, name: "دیدیه دروگبا", type: "اسطوره", nationality: "ساحل عاج", continent: "آفریقا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1978-03-11" },

  { id: 86, name: "ساموئل اتوئو", type: "اسطوره", nationality: "کامرون", continent: "آفریقا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1981-03-10" },

  { id: 87, name: "دنیس برگکمپ", type: "اسطوره", nationality: "هلند", continent: "اروپا", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1969-05-10" },

  { id: 88, name: "لوئیس فیگو", type: "اسطوره", nationality: "پرتغال", continent: "اروپا", position: "وینگر", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1972-11-04" },

  { id: 89, name: "زیکو", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "هافبک", positionGroup: "میانه", club: "بازنشسته", league: "بازنشسته", birthDate: "1953-03-03" },

  { id: 90, name: "روماریو", type: "اسطوره", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مهاجم", positionGroup: "حمله", club: "بازنشسته", league: "بازنشسته", birthDate: "1966-01-29" },


  // =====================================
  // ۱۰ مربی جدید فوتبال جهان
  // =====================================

  { id: 91, name: "آرسن ونگر", type: "مربی", nationality: "فرانسه", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1949-10-22" },

  { id: 92, name: "مارچلو لیپی", type: "مربی", nationality: "ایتالیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1948-04-12" },

  { id: 93, name: "ویسنته دل بوسکه", type: "مربی", nationality: "اسپانیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1950-12-23" },

  { id: 94, name: "لوئیس فن خال", type: "مربی", nationality: "هلند", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1951-08-08" },

  { id: 95, name: "فابیو کاپلو", type: "مربی", nationality: "ایتالیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1946-06-18" },

  { id: 96, name: "اوتمار هیتسفلد", type: "مربی", nationality: "آلمان", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1949-01-12" },

  { id: 97, name: "گاس هیدینک", type: "مربی", nationality: "هلند", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1946-11-08" },

  { id: 98, name: "روبرتو مانچینی", type: "مربی", nationality: "ایتالیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1964-11-27" },

  { id: 99, name: "لوئیز فلیپه اسکولاری", type: "مربی", nationality: "برزیل", continent: "آمریکای جنوبی", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1948-11-09" },

  { id: 100, name: "جووانی تراپاتونی", type: "مربی", nationality: "ایتالیا", continent: "اروپا", position: "مربی", positionGroup: "مربی", club: "بدون تیم", league: "بدون لیگ", birthDate: "1939-03-17" }

];

export default players;