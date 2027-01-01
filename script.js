const shortcuts = {
  "네이버": { url: "https://www.naver.com/", search: "https://search.naver.com/search.naver?query=" },
  "naver": { url: "https://www.naver.com/", search: "https://search.naver.com/search.naver?query=" },
  "구글": { url: "https://www.google.com/", search: "https://www.google.com/search?q=" },
  "google": { url: "https://www.google.com/", search: "https://www.google.com/search?q=" },
  "유튜브": { url: "https://www.youtube.com/?gl=KR", search: "https://www.youtube.com/results?search_query=" },
  "youtube": { url: "https://www.youtube.com/?gl=KR", search: "https://www.youtube.com/results?search_query=" },
  "지도": { url: "https://map.naver.com/", search: "https://map.naver.com/p/search/" },
  "네이버지도": { url: "https://map.naver.com/", search: "https://map.naver.com/p/search/" },
  "쇼핑": { url: "https://shopping.naver.com/", search: "https://search.shopping.naver.com/search/all?query=" },
  "ChatGPT": { url: "https://chatgpt.com/" },
  "챗지피티": { url: "https://chatgpt.com/" },
  "제미나이": { url: "https://gemini.google.com/" },
  "gemini": { url: "https://gemini.google.com/" },
  "텔레그램": { url: "https://web.telegram.org/" },
  "클리앙": { url: "https://www.clien.net/service/", search: "https://www.google.com/search?q=site%3Aclien.net+" },
  "넷플릭스": { url: "https://www.netflix.com/kr/" },
  "한통": { url: "https://smartstore.naver.com/hantongbox" },
  "한통스토어": { url: "https://smartstore.naver.com/hantongbox" },
  "스마트스토어": { url: "https://sell.smartstore.naver.com/" },
  "톡톡": { url: "https://partner.talk.naver.com/" },
  "페이앱": { url: "https://payapp.kr/" },
  "유니포스트": { url: "https://unipost.co.kr/" },
  "아이파킹": { url: "https://members.iparking.co.kr/" },
  "앱스토어": { url: "https://appstoreconnect.apple.com/" },
  "깃허브": { url: "https://github.com/" },
  "아이클라우드": { url: "https://www.icloud.com/" },
  "피들리": { url: "https://feedly.com/" }
};

const form = document.querySelector("#searchForm");
const input = document.querySelector("#commandInput");
const greeting = document.querySelector("#greeting");
const clock = document.querySelector("#clock");
const themeToggle = document.querySelector("#themeToggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function resolveCommand(raw) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return null;

  const lowerValue = value.toLocaleLowerCase("ko-KR");
  const match = Object.entries(shortcuts)
    .sort((a, b) => b[0].length - a[0].length)
    .find(([alias]) => {
      const normalizedAlias = alias.toLocaleLowerCase("ko-KR");
      return lowerValue === normalizedAlias || lowerValue.startsWith(`${normalizedAlias} `);
    });

  if (!match) {
    if (/^(https?:\/\/|[\w-]+\.[a-z]{2,})(\/|$)/i.test(value)) {
      return value.startsWith("http") ? value : `https://${value}`;
    }
    return `https://search.naver.com/search.naver?query=${encodeURIComponent(value)}`;
  }

  const [alias, target] = match;
  const query = value.slice(alias.length).trim();
  if (!query) return target.url;
  if (target.search) return `${target.search}${encodeURIComponent(query)}`;
  return `https://search.naver.com/search.naver?query=${encodeURIComponent(query)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const destination = resolveCommand(input.value);
  if (destination) window.location.assign(destination);
});

document.querySelectorAll("[data-example]").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.example;
    input.focus();
  });
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".group").forEach((group) => {
      group.hidden = selected !== "all" && group.dataset.category !== selected;
    });
  });
});

function updateTime() {
  const now = new Date();
  const hour = now.getHours();
  const greetingText = hour < 5 ? "고요한 새벽이에요." : hour < 11 ? "좋은 아침이에요." : hour < 17 ? "좋은 오후예요." : hour < 22 ? "좋은 저녁이에요." : "편안한 밤이에요.";
  greeting.textContent = greetingText;
  clock.textContent = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short", hour: "2-digit", minute: "2-digit" }).format(now);
}

const THEME_MODES = ["auto", "light", "night", "ultron"];
const THEME_ICONS = { auto: "◐", light: "☀", night: "☾", ultron: "◈" };
const THEME_COLORS = { light: "#f5f1e8", night: "#111513", ultron: "#121316" };

function normalizeMode(value) {
  switch (String(value || "").trim().toLowerCase()) {
    case "auto":
    case "system":
      return "auto";
    case "light":
    case "friday":
    case "medium":
    case "day":
    case "daylight":
      return "light";
    case "night":
    case "dark":
    case "jarvis":
      return "night";
    case "ultron":
      return "ultron";
    default:
      return null;
  }
}

function resolveMode(mode) {
  if (mode !== "auto") return mode;
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? "light" : "night";
}

function themeLabel(mode, resolved) {
  if (mode === "auto") return `자동 테마 · 현재 ${resolved === "light" ? "라이트" : "나이트"}`;
  return { light: "나이트 테마로 전환", night: "울트론 테마로 전환", ultron: "라이트 테마로 전환" }[mode];
}

function applyTheme(theme, persist = true) {
  const mode = normalizeMode(theme) || "auto";
  const resolved = resolveMode(mode);
  document.documentElement.dataset.theme = mode;
  document.documentElement.dataset.themeResolved = resolved;
  document.documentElement.dataset.mode = mode;
  themeToggle.textContent = THEME_ICONS[mode];
  themeToggle.setAttribute("aria-label", themeLabel(mode, resolved));
  themeColor.setAttribute("content", THEME_COLORS[resolved]);
  if (persist) {
    try {
      localStorage.setItem("intosharp-theme", mode);
    } catch (error) {
      /* 저장소를 사용할 수 없어도 테마 전환은 유지한다. */
    }
  }
}

let savedTheme = "auto";
try {
  savedTheme = normalizeMode(localStorage.getItem("intosharp-theme")) || "auto";
} catch (error) {
  savedTheme = "auto";
}
applyTheme(savedTheme, false);

let longPressTimer = null;
let suppressClick = false;

function cycleShort(mode) {
  if (mode === "auto") return "light";
  return { light: "night", night: "ultron", ultron: "light" }[mode];
}

function cycleLong(mode) {
  const index = THEME_MODES.indexOf(mode);
  return THEME_MODES[(index + 1) % THEME_MODES.length];
}

themeToggle.addEventListener("pointerdown", event => {
  if (typeof event.button === "number" && event.button !== 0) return;
  suppressClick = false;
  longPressTimer = window.setTimeout(() => {
    suppressClick = true;
    applyTheme(cycleLong(document.documentElement.dataset.theme || "auto"));
  }, 500);
});
["pointerup", "pointercancel", "pointerleave"].forEach(eventName => {
  themeToggle.addEventListener(eventName, () => window.clearTimeout(longPressTimer));
});
themeToggle.addEventListener("pointercancel", () => { suppressClick = false; });
themeToggle.addEventListener("contextmenu", event => event.preventDefault());
themeToggle.addEventListener("click", () => {
  if (suppressClick) {
    suppressClick = false;
    return;
  }
  const mode = document.documentElement.dataset.theme || "auto";
  applyTheme(cycleShort(mode));
});

window.setInterval(() => {
  if (document.documentElement.dataset.theme !== "auto") return;
  const resolved = resolveMode("auto");
  if (resolved !== document.documentElement.dataset.themeResolved) applyTheme("auto", false);
}, 60_000);

updateTime();
setInterval(updateTime, 30_000);
