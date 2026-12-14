// ================================
// اطلاعات استوری‌های LAAYI
// ================================

const storyGroups = [
  {
    name: "LAAYI",
    avatar: "⚽",
    tone: "tone-gold",
    slides: [
      {
        eyebrow: "به دنیای LAAYI خوش اومدی",
        emoji: "⚽",
        title: "۶ حدس، یک لایی!",
        text: "هر روز یک چهره مخفی از فوتبال انتخاب می‌شه. تو فقط ۶ فرصت داری تا پیداش کنی.",
        pill: "هر روز یک چالش جدید",
        theme: "theme-gold"
      },
      {
        eyebrow: "قانون بازی",
        emoji: "🎯",
        title: "هوشمندانه حدس بزن",
        text: "هر حدس ویژگی‌های بازیکن رو با جواب مقایسه می‌کنه. از رنگ‌ها و سرنخ‌ها کمک بگیر.",
        pill: "بازی رو شروع کن",
        theme: "theme-gold"
      }
    ]
  },

  {
    name: "چالش امروز",
    avatar: "🎯",
    tone: "tone-green",
    slides: [
      {
        eyebrow: "چالش روزانه",
        emoji: "🧠",
        title: "به همه ویژگی‌ها دقت کن",
        text: "فقط به ملیت یا باشگاه اکتفا نکن. پست، سن و نوع شخصیت فوتبالی هم مهمه.",
        pill: "۶ فرصت داری",
        theme: "theme-green"
      },
      {
        eyebrow: "نکته طلایی",
        emoji: "💡",
        title: "از سرنخ‌ها استفاده کن",
        text: "سه سرنخ کمکی در اختیارت قرار گرفته. هرکدوم رو فقط یک‌بار می‌تونی استفاده کنی.",
        pill: "با دقت انتخاب کن",
        theme: "theme-green"
      }
    ]
  },

  {
    name: "فوتبال ایران",
    avatar: "🇮🇷",
    tone: "tone-blue",
    slides: [
      {
        eyebrow: "فوتبال ایران",
        emoji: "🇮🇷",
        title: "از لیگ تا تیم ملی",
        text: "دنیای فوتبال ایران پر از بازیکنان خاطره‌ساز و چهره‌های فراموش‌نشدنیه.",
        pill: "ستاره‌ها رو بشناس",
        theme: "theme-blue"
      }
    ]
  },

  {
    name: "فوتبال جهان",
    avatar: "🌍",
    tone: "tone-purple",
    slides: [
      {
        eyebrow: "فوتبال جهان",
        emoji: "🌍",
        title: "فوتبال مرز نداره",
        text: "از لیگ‌های مختلف تا تیم‌های ملی؛ دنیای فوتبال پر از چهره‌های جذابه.",
        pill: "دانشت رو امتحان کن",
        theme: "theme-purple"
      }
    ]
  },

  {
    name: "اسطوره‌ها",
    avatar: "🏆",
    tone: "tone-red",
    slides: [
      {
        eyebrow: "اسطوره‌های فوتبال",
        emoji: "🏆",
        title: "بعضی اسم‌ها فراموش نمی‌شن",
        text: "از نسل‌های قدیمی تا ستاره‌های دوران جدید؛ هر اسطوره داستان خودش رو داره.",
        pill: "تاریخ فوتبال",
        theme: "theme-red"
      }
    ]
  }
];


// ================================
// عناصر صفحه
// ================================

const storiesList = document.getElementById("storiesList");

const storyViewer = document.getElementById("storyViewer");
const storyBackdrop = document.getElementById("storyBackdrop");

const storyProgress = document.getElementById("storyProgress");
const storyAvatar = document.getElementById("storyAvatar");
const storyTitle = document.getElementById("storyTitle");
const storyNumber = document.getElementById("storyNumber");
const storyContent = document.getElementById("storyContent");

const storyClose = document.getElementById("storyClose");
const storyPrev = document.getElementById("storyPrev");
const storyNext = document.getElementById("storyNext");


// ================================
// وضعیت نمایش استوری
// ================================

let activeGroupIndex = 0;
let activeSlideIndex = 0;

let storyTimer = null;
let animationTimer = null;

const STORY_DURATION = 6000;

const viewedGroups = new Set();


// ================================
// ساخت دایره‌های استوری
// ================================

function renderStories() {
  if (!storiesList) return;

  storiesList.innerHTML = "";

  storyGroups.forEach((group, index) => {
    const button = document.createElement("button");

    button.type = "button";

    button.className = "story-item";

    button.setAttribute(
      "aria-label",
      `مشاهده استوری ${group.name}`
    );

    if (viewedGroups.has(index)) {
      button.classList.add("is-viewed");
    }

    button.innerHTML = `
      <span class="story-avatar-ring">
        <span class="story-avatar ${group.tone}">
          ${group.avatar}
        </span>
      </span>

      <span class="story-label">
        ${group.name}
      </span>
    `;

    button.addEventListener("click", () => {
      openStory(index);
    });

    storiesList.appendChild(button);
  });
}


// ================================
// باز کردن استوری
// ================================

function openStory(groupIndex) {
  if (!storyViewer) return;

  activeGroupIndex = groupIndex;
  activeSlideIndex = 0;

  viewedGroups.add(groupIndex);

  renderStories();

  storyViewer.classList.remove("hidden");

  storyViewer.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  showStorySlide();
}


// ================================
// نمایش یک اسلاید
// ================================

function showStorySlide() {
  const group = storyGroups[activeGroupIndex];

  if (!group) return;

  const slide = group.slides[activeSlideIndex];

  clearTimeout(storyTimer);
  clearTimeout(animationTimer);

  storyAvatar.textContent = group.avatar;
  storyTitle.textContent = group.name;

  storyNumber.textContent =
    `${activeSlideIndex + 1} از ${group.slides.length}`;

  storyContent.className =
    `story-content ${slide.theme}`;

  storyContent.innerHTML = `
    <span class="story-slide-kicker">
      ${slide.eyebrow}
    </span>

    <div class="story-slide-emoji">
      ${slide.emoji}
    </div>

    <h2>${slide.title}</h2>

    <p>${slide.text}</p>

    <span class="story-slide-pill">
      ${slide.pill}
    </span>
  `;


  // نوارهای پیشرفت
  storyProgress.innerHTML = "";

  group.slides.forEach((item, index) => {
    const track = document.createElement("div");

    track.className = "story-progress-track";

    const fill = document.createElement("span");

    fill.className = "story-progress-fill";

    if (index < activeSlideIndex) {
      fill.style.width = "100%";
    }

    track.appendChild(fill);

    storyProgress.appendChild(track);
  });


  const currentFill =
    storyProgress.children[activeSlideIndex].querySelector(
      ".story-progress-fill"
    );

  currentFill.style.width = "0%";
  currentFill.style.transition = "none";

  animationTimer = setTimeout(() => {
    currentFill.style.transition =
      `width ${STORY_DURATION}ms linear`;

    currentFill.style.width = "100%";
  }, 40);


  storyTimer = setTimeout(() => {
    nextStory();
  }, STORY_DURATION);
}


// ================================
// رفتن به استوری بعدی
// ================================

function nextStory() {
  const group = storyGroups[activeGroupIndex];

  if (activeSlideIndex < group.slides.length - 1) {
    activeSlideIndex++;
    showStorySlide();
    return;
  }

  if (activeGroupIndex < storyGroups.length - 1) {
    activeGroupIndex++;
    activeSlideIndex = 0;

    viewedGroups.add(activeGroupIndex);

    renderStories();
    showStorySlide();

    return;
  }

  closeStory();
}


// ================================
// برگشت به استوری قبلی
// ================================

function previousStory() {
  if (activeSlideIndex > 0) {
    activeSlideIndex--;
    showStorySlide();
    return;
  }

  if (activeGroupIndex > 0) {
    activeGroupIndex--;

    const previousGroup = storyGroups[activeGroupIndex];

    activeSlideIndex = previousGroup.slides.length - 1;

    viewedGroups.add(activeGroupIndex);

    renderStories();
    showStorySlide();
  }
}


// ================================
// بستن استوری
// ================================

function closeStory() {
  clearTimeout(storyTimer);
  clearTimeout(animationTimer);

  storyViewer.classList.add("hidden");

  storyViewer.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


// ================================
// دکمه‌ها
// ================================

if (storyClose) {
  storyClose.addEventListener("click", closeStory);
}

if (storyBackdrop) {
  storyBackdrop.addEventListener("click", closeStory);
}

if (storyNext) {
  storyNext.addEventListener("click", nextStory);
}

if (storyPrev) {
  storyPrev.addEventListener("click", previousStory);
}


// ================================
// کنترل با صفحه‌کلید
// ================================

document.addEventListener("keydown", (event) => {
  if (!storyViewer || storyViewer.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    closeStory();
  }

  if (event.key === "ArrowLeft") {
    nextStory();
  }

  if (event.key === "ArrowRight") {
    previousStory();
  }
});


// ================================
// راه‌اندازی استوری‌ها
// ================================

renderStories();