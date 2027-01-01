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

const MODES = ['auto', 'light', 'night', 'ultron'];
const NAMES = { auto: '자동', light: '라이트', night: '나이트', ultron: '울트론' };
const ICON_BODIES = {
  auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/>',
  light: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/><path d="M12 9V6.5M12 17.5V15M9 12H6.5M17.5 12H15" stroke-width="1.4"/>',
  night: '<circle cx="12" cy="12" r="9" stroke-dasharray="15.4 3.45" transform="rotate(-80 12 12)"/><circle cx="12" cy="12" r="5" stroke-width="1.4"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
  ultron: '<path d="M6 4v9a6 6 0 0 0 12 0V4"/>'
};
const THEME_COLORS = { light: '#f7efe3', night: '#0c1420', ultron: '#121316' };
const STORAGE_KEY = 'intosharp-theme';
const themeControl = themeToggle.closest('.theme-control');
const themeMenu = document.getElementById('themeMenu');
let boundaryTimer = 0;
let longPressTimer = 0;
let press = null;
let suppressClick = false;

function normalizeMode(value) {
  switch (String(value || '').trim().toLowerCase()) {
    case 'auto':
    case 'system':
      return 'auto';
    case 'light':
    case 'friday':
    case 'medium':
    case 'day':
    case 'daylight':
      return 'light';
    case 'night':
    case 'dark':
    case 'jarvis':
      return 'night';
    case 'ultron':
      return 'ultron';
    default:
      return null;
  }
}

function resolveMode(mode) {
  if (mode !== 'auto') return mode;
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? 'light' : 'night';
}

function currentMode() {
  return document.documentElement.dataset.theme || 'auto';
}

function nextMode(mode) {
  return { auto: 'light', light: 'night', night: 'ultron', ultron: 'light' }[mode];
}

function themeIcon(mode) {
  return `<svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON_BODIES[mode]}</svg>`;
}

const menuItems = MODES.map(mode => {
  const item = document.createElement('button');
  item.type = 'button';
  item.tabIndex = -1;
  item.setAttribute('role', 'menuitemradio');
  item.dataset.themeOption = mode;
  item.innerHTML = `${themeIcon(mode)}<span>${NAMES[mode]}</span>`;
  item.addEventListener('click', () => {
    applyTheme(mode);
    closeMenu(true);
  });
  themeMenu.appendChild(item);
  return item;
});

function scheduleBoundary() {
  window.clearTimeout(boundaryTimer);
  if (currentMode() !== 'auto') return;
  const now = new Date();
  const next = new Date(now);
  const hour = now.getHours();
  next.setHours(hour < 6 ? 6 : hour < 18 ? 18 : 30, 0, 0, 0);
  boundaryTimer = window.setTimeout(refreshAuto, next - now + 50);
}

function applyTheme(theme, persist = true) {
  const mode = normalizeMode(theme) || 'auto';
  const resolved = resolveMode(mode);
  document.documentElement.dataset.theme = mode;
  document.documentElement.dataset.themeResolved = resolved;
  document.documentElement.dataset.mode = mode;
  if (themeToggle.dataset.icon !== mode) {
    themeToggle.dataset.icon = mode;
    themeToggle.innerHTML = themeIcon(mode);
  }
  const current = mode === 'auto' ? `자동, 지금 ${NAMES[resolved]}` : NAMES[mode];
  themeToggle.setAttribute('aria-label', `병기스타일 테마: ${current} (누르면 ${NAMES[nextMode(mode)]}, 길게 누르면 목록)`);
  menuItems.forEach(item => item.setAttribute('aria-checked', String(item.dataset.themeOption === mode)));
  document.querySelector('meta[name="theme-color"]').setAttribute('content', THEME_COLORS[resolved]);
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (error) {
      /* 저장소를 사용할 수 없어도 테마 전환은 유지한다. */
    }
  }
  scheduleBoundary();
}

function refreshAuto() {
  if (currentMode() === 'auto') applyTheme('auto', false);
}

function openMenu() {
  themeMenu.hidden = false;
  themeToggle.setAttribute('aria-expanded', 'true');
  menuItems[MODES.indexOf(currentMode())].focus();
}

function closeMenu(restoreFocus) {
  if (themeMenu.hidden) return;
  themeMenu.hidden = true;
  themeToggle.setAttribute('aria-expanded', 'false');
  if (restoreFocus) themeToggle.focus();
}

function endPress() {
  window.clearTimeout(longPressTimer);
  press = null;
}

function abortPress() {
  if (!press) return;
  endPress();
  suppressClick = true;
}

function openByLongPress() {
  endPress();
  suppressClick = true;
  openMenu();
}

function movedTooFar(event) {
  return Math.hypot(event.clientX - press.x, event.clientY - press.y) > 10;
}

themeToggle.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  endPress();
  suppressClick = false;
  press = { x: event.clientX, y: event.clientY, at: event.timeStamp };
  // 버튼 밖으로 나가도 이동과 손 떼기를 계속 받는다. pointerleave는 오취소가 있어 쓰지 않는다.
  themeToggle.setPointerCapture?.(event.pointerId);
  longPressTimer = window.setTimeout(openByLongPress, 500);
});
themeToggle.addEventListener('pointermove', event => {
  if (press && movedTooFar(event)) abortPress();
});
themeToggle.addEventListener('pointerup', event => {
  if (!press) return;
  if (movedTooFar(event)) abortPress();
  // 타이머가 늦거나 실행되지 않았어도 누른 시간으로 길게 누르기를 판정한다.
  else if (event.timeStamp - press.at >= 500) openByLongPress();
  else endPress();
});
themeToggle.addEventListener('pointercancel', abortPress);
themeToggle.addEventListener('blur', abortPress);
window.addEventListener('blur', abortPress);
themeToggle.addEventListener('mousedown', event => event.preventDefault());
themeToggle.addEventListener('contextmenu', event => {
  event.preventDefault();
  if (press) {
    endPress();
    suppressClick = true;
  }
  openMenu();
});
themeToggle.addEventListener('click', event => {
  // 길게 누른 뒤 손을 뗄 때의 click만 무시한다. 키보드 click(detail 0)은 항상 처리한다.
  const ignore = suppressClick && event.detail !== 0;
  suppressClick = false;
  if (ignore) return;
  if (!themeMenu.hidden) {
    closeMenu(true);
    return;
  }
  applyTheme(nextMode(currentMode()));
});
themeToggle.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
    event.preventDefault();
    openMenu();
  } else if (event.key === 'Escape') {
    closeMenu(true);
  }
});
themeMenu.addEventListener('keydown', event => {
  const index = menuItems.indexOf(document.activeElement);
  const targets = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: menuItems.length - 1 };
  if (event.key in targets) {
    event.preventDefault();
    menuItems[(targets[event.key] + menuItems.length) % menuItems.length].focus();
  } else if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu(true);
  } else if (event.key === 'Tab') {
    closeMenu(true);
  }
});
themeMenu.addEventListener('contextmenu', event => event.preventDefault());
themeControl.addEventListener('focusout', event => {
  if (event.relatedTarget && !themeControl.contains(event.relatedTarget)) closeMenu(false);
});
document.addEventListener('pointerdown', event => {
  if (!themeControl.contains(event.target)) closeMenu(false);
}, true);

let savedTheme = 'auto';
try {
  savedTheme = normalizeMode(localStorage.getItem(STORAGE_KEY)) || 'auto';
} catch (error) {
  savedTheme = 'auto';
}
applyTheme(savedTheme);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshAuto();
});
window.addEventListener('pageshow', refreshAuto);
window.addEventListener('focus', refreshAuto);
window.addEventListener('storage', event => {
  if (event.key === STORAGE_KEY) applyTheme(event.newValue, false);
});
// 실행 중 기기 시각이나 시간대가 바뀌는 경우를 위한 보조 확인
window.setInterval(refreshAuto, 60_000);

updateTime();
setInterval(updateTime, 30_000);
