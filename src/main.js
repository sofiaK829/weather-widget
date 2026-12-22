//const apiUrl = "https://api.open-meteo.com/v1/forecast?latitude=44.804&longitude=20.4651&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m&timezone=Europe%2FBelgrade";
const { invoke } = window.__TAURI__.core;
const card = document.querySelector("#weatherCard");
const pinButton = document.querySelector("#pinBtn");

async function getApiUrl() {
  try {
    // Используем рабочий JSON-эндпоинт geojs.io (возвращает latitude и longitude без ключей)
    const geoRes = await fetch("https://geojs.io");
    const geoData = await geoRes.json();

    if (geoData.latitude && geoData.longitude) {
      // Полный и правильный адрес API Open-Meteo с /v1/forecast?latitude=
      return `https://open-meteo.com{geoData.latitude}&longitude=${geoData.longitude}&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m&timezone=auto`;
    }
  } catch (error) {
    console.warn("Couldn't recognize the city, currently using Belgrade api", error);
  }

  // Запасной вариант (Белград)
  return "https://api.open-meteo.com/v1/forecast?latitude=44.804&longitude=20.4651&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m&timezone=Europe%2FBelgrade";
}


async function getWeather() {
  try {
    const apiUrl = await getApiUrl();
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);
    
    const { current } = await response.json();
    document.querySelector("#temp").textContent = `${current.temperature_2m}°C`;
    document.querySelector("#humidity").textContent = `${current.relative_humidity_2m}%`;
    document.querySelector("#wind").textContent = `${current.wind_speed_10m} km/h`;
    document.querySelector("#rain").textContent = `${current.rain} mm`;
    card.classList.toggle("rain-theme", Number(current.rain) > 0);
  } catch (error) {
    console.error(error);
  }
}

function updateTheme() {
  const hour = new Date().getHours();
  card.classList.toggle("night-theme", hour >= 18 || hour < 6);
}

document.querySelector("#date").textContent = new Date().toDateString();
let pinned = false;
const dragElements = [card, ...card.querySelectorAll("*")];

function updatePinState() {
  for (const element of dragElements) {
    if (pinned) element.removeAttribute("data-tauri-drag-region");
    else element.setAttribute("data-tauri-drag-region", "");
  }
  pinButton.classList.toggle("active", pinned);
  pinButton.setAttribute("aria-pressed", String(pinned));
  pinButton.setAttribute("aria-label", pinned ? "Unpin widget" : "Pin widget");
}

document.querySelector("#closeBtn").addEventListener("click", async () => {
  try { await invoke("close_widget"); }
  catch (error) { console.error("Could not close widget", error); }
});

pinButton.addEventListener("click", async () => {
  pinButton.disabled = true;
  try {
    pinned = await invoke("toggle_pin");
    updatePinState();
  } catch (error) { console.error("Could not toggle pin", error); }
  finally { pinButton.disabled = false; }
});

updatePinState();
getWeather();
updateTheme();
setInterval(updateTheme, 60 * 60 * 1000);
setInterval(getWeather, 15 * 60 * 1000);
