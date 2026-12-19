/**
 * Germany & Austria Christmas Travel Companion 2026 - 核心互動腳本
 * 功能：即時 14 天天氣預報 (Open-Meteo)、行動端日期列自動捲動、聖誕大餐採買互動清單
 */

const GROCERY_STORAGE_KEY = 'de_at_xmas_2026_grocery_v1';

const DEFAULT_GROCERY_ITEMS = [
  { id: 'g-1', text: '主菜肉類（牛排 / 烤雞腿 / 德式香腸）', category: '主食與肉類', done: false },
  { id: 'g-2', text: '主食（義大利麵 / 馬鈴薯 / 歐式酸種長棍麵包）', category: '主食與肉類', done: false },
  { id: 'g-3', text: '配菜蔬菜（蘑菇、小番茄、花椰菜、沙拉葉、大蒜、洋蔥）', category: '蔬果與乳品', done: false },
  { id: 'g-4', text: '奶油、起司、鮮奶或鮮奶油（煮濃湯/醬汁用）', category: '蔬果與乳品', done: false },
  { id: 'g-5', text: '基本調味（小罐橄欖油、鹽、黑胡椒、義大利麵醬或濃湯包）', category: '調味與備品', done: false },
  { id: 'g-6', text: '節慶飲品（熱紅酒 Glühwein 瓶裝 / 奧地利白酒 / 氣泡水）', category: '飲品與甜點', done: false },
  { id: 'g-7', text: '12/24 晚上＆12/25 早餐備糧（吐司、果醬、優格、蛋、咖啡）', category: '飲品與甜點', done: false },
  { id: 'g-8', text: '飯後聖誕甜點（聖誕麵包 Stollen / 草莓 / 莫札特巧克力）', category: '飲品與甜點', done: false }
];

function initApp() {
  initWeatherWidget();
  centerActiveDayTab();
  initGroceryChecklist();
}

/**
 * 行動端 Day 1 - Day 8 切換列：自動捲動讓當前 Day 置中
 */
function centerActiveDayTab() {
  const activeTab = document.querySelector('[data-active-day="true"]');
  if (activeTab && typeof activeTab.scrollIntoView === 'function') {
    activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

/**
 * Live Weather Forecast via Open-Meteo API (冬季降雪＆低溫優化版)
 */
function initWeatherWidget() {
  const widget = document.getElementById('weather-widget');
  if (!widget) return;

  const lat = widget.getAttribute('data-lat') || '48.1351';
  const lon = widget.getAttribute('data-lon') || '11.5820';
  const tz = widget.getAttribute('data-timezone') || 'Europe/Berlin';
  const cityName = widget.getAttribute('data-city') || '慕尼黑 Munich';
  const targetDate = widget.getAttribute('data-date');

  const tempEl = document.getElementById('weather-temp');
  const descEl = document.getElementById('weather-desc');
  const iconEl = document.getElementById('weather-icon');
  const rangeEl = document.getElementById('weather-range');
  const cityEl = document.getElementById('weather-city');
  const badgeEl = document.getElementById('weather-badge');

  if (cityEl) cityEl.textContent = cityName;

  function getWinterWeatherInfo(code, rainProb) {
    if ([95, 96, 99].includes(code)) return { text: '冬季雷陣雨', icon: '⛈️' };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { text: '降雪 / 飄雪 (注意保暖防滑)', icon: '❄️' };
    if ([56, 57, 66, 67].includes(code)) return { text: '凍雨 / 雨夾雪', icon: '🌨️' };
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
      if (rainProb >= 65) return { text: '冬雨明顯 (必帶傘)', icon: '🌧️' };
      return { text: '偶有短暫冷雨', icon: '🌦️' };
    }
    if ([45, 48].includes(code)) return { text: '冬日晨霧 / 霧淞', icon: '🌫️' };
    if (code === 3) {
      if (rainProb >= 50) return { text: '陰冷偶有雨雪', icon: '🌧️' };
      return { text: '冬日陰天多雲', icon: '☁️' };
    }
    if ([1, 2].includes(code)) {
      if (rainProb >= 50) return { text: '多雲偶雨雪', icon: '🌦️' };
      return { text: '多雲時晴微冷', icon: '🌤️' };
    }
    if (code === 0) {
      if (rainProb >= 40) return { text: '晴時多雲', icon: '🌤️' };
      return { text: '冬陽晴朗乾冷', icon: '☀️' };
    }
    return { text: '歐陸冬日低溫', icon: '⛅' };
  }

  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max&current_weather=true&timezone=${encodeURIComponent(tz)}&forecast_days=14`)
    .then(res => res.json())
    .then(data => {
      if (data && data.daily && data.daily.time) {
        let idx = targetDate ? data.daily.time.indexOf(targetDate) : 0;
        const matchedExactDate = idx !== -1;
        if (idx === -1) idx = 0;

        const maxTemp = Math.round(data.daily.temperature_2m_max[idx]);
        const minTemp = Math.round(data.daily.temperature_2m_min[idx]);
        const rainProb = (data.daily.precipitation_probability_max && data.daily.precipitation_probability_max[idx] !== undefined)
          ? data.daily.precipitation_probability_max[idx]
          : 0;
        const code = (data.daily.weathercode && data.daily.weathercode[idx] !== undefined)
          ? data.daily.weathercode[idx]
          : (data.current_weather ? data.current_weather.weathercode : 2);

        const info = getWinterWeatherInfo(code, rainProb);

        if (badgeEl && targetDate) {
          const parts = targetDate.split('-');
          badgeEl.textContent = matchedExactDate ? `${parts[1]}/${parts[2]} 當日預報` : `${parts[1]}/${parts[2]} 氣候參考`;
        }

        if (tempEl) tempEl.textContent = `${maxTemp}°C`;
        if (descEl) descEl.textContent = `${info.text} • 降雨/雪率 ${rainProb}%`;
        if (iconEl) {
          iconEl.textContent = info.icon;
          iconEl.classList.remove('animate-pulse');
        }
        if (rangeEl) rangeEl.textContent = `高 ${maxTemp}° / 低 ${minTemp}°`;
      }
    })
    .catch(() => {
      const fallbackTemp = widget.getAttribute('data-fallback-temp') || '2°C';
      const fallbackDesc = widget.getAttribute('data-fallback-desc') || '冬日乾冷 • 注意洋蔥式保暖';
      const fallbackRange = widget.getAttribute('data-fallback-range') || '高 3° / 低 -3°';
      if (tempEl) tempEl.textContent = fallbackTemp;
      if (descEl) descEl.textContent = fallbackDesc;
      if (iconEl) {
        iconEl.textContent = '❄️';
        iconEl.classList.remove('animate-pulse');
      }
      if (rangeEl) rangeEl.textContent = fallbackRange;
    });
}

/**
 * 12/24 早上薩爾斯堡超市採買清單 (Interactive Checklist with LocalStorage)
 */
function loadGroceryItems() {
  try {
    const saved = localStorage.getItem(GROCERY_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to read grocery list', e);
  }
  return DEFAULT_GROCERY_ITEMS.map(item => ({ ...item }));
}

function saveGroceryItems(items) {
  try {
    localStorage.setItem(GROCERY_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save grocery list', e);
  }
}

function initGroceryChecklist() {
  const listContainer = document.getElementById('grocery-checklist');
  if (!listContainer) return;

  renderGroceryChecklist();

  const addForm = document.getElementById('grocery-add-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('grocery-new-input');
      const text = input ? input.value.trim() : '';
      if (!text) return;

      const items = loadGroceryItems();
      items.push({
        id: 'g-' + Date.now(),
        text: text,
        category: '自訂食材',
        done: false
      });
      saveGroceryItems(items);
      input.value = '';
      renderGroceryChecklist();
      showToast(`已加入採買清單：${text}`);
    });
  }
}

function renderGroceryChecklist() {
  const listContainer = document.getElementById('grocery-checklist');
  const progressEl = document.getElementById('grocery-progress');
  if (!listContainer) return;

  const items = loadGroceryItems();
  const doneCount = items.filter(i => i.done).length;
  if (progressEl) {
    progressEl.textContent = `${doneCount} / ${items.length} 已採買`;
  }

  listContainer.innerHTML = items.map(item => `
    <div class="flex items-center justify-between gap-2 bg-stone-50 px-3 py-2.5 rounded-xl border border-stone-200/70 transition-all">
      <label class="flex items-start gap-2.5 cursor-pointer flex-1">
        <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleGroceryItem('${item.id}')" class="mt-0.5 w-4 h-4 rounded accent-[#9F1239] cursor-pointer shrink-0" />
        <div class="${item.done ? 'check-item-done' : ''}">
          <span class="text-xs font-bold text-[#1E293B] block leading-snug">${escapeHtml(item.text)}</span>
          <span class="text-[10px] text-stone-400 font-semibold">${escapeHtml(item.category)}</span>
        </div>
      </label>
      <button onclick="deleteGroceryItem('${item.id}')" class="text-stone-300 hover:text-rose-600 text-xs font-bold px-1.5 py-1 transition-colors" title="移除項目">✕</button>
    </div>
  `).join('');
}

function toggleGroceryItem(id) {
  const items = loadGroceryItems();
  const target = items.find(i => i.id === id);
  if (target) {
    target.done = !target.done;
    saveGroceryItems(items);
    renderGroceryChecklist();
  }
}

function deleteGroceryItem(id) {
  const items = loadGroceryItems().filter(i => i.id !== id);
  saveGroceryItems(items);
  renderGroceryChecklist();
}

function resetGroceryChecklist() {
  saveGroceryItems(DEFAULT_GROCERY_ITEMS.map(item => ({ ...item })));
  renderGroceryChecklist();
  showToast('已重設為預設聖誕大餐採買清單');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#1E293B] text-white px-4 py-2.5 rounded-2xl text-xs font-bold shadow-float flex items-center gap-2 border border-white/20 animate-fade-in whitespace-nowrap';
  toast.innerHTML = `<span>🎄</span> <span>${escapeHtml(msg)}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

document.addEventListener('DOMContentLoaded', initApp);
