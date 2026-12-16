(() => {
  'use strict';

  // =========================================================================
  // 1. REAL LIVE HKO SNAPSHOT (Fallback + Instant First Paint)
  // =========================================================================
  const INITIAL_HKO_DATA = {
    tc: {
      rhrread: {
        updateTime: "2026-12-03T19:02:00+08:00",
        icon: [60],
        humidity: { data: [{ value: 72, place: "香港天文台" }] },
        uvindex: "",
        warningMessage: "",
        temperature: {
          data: [
            { place: "香港天文台", value: 25 }, { place: "京士柏", value: 25 },
            { place: "香港公園", value: 25 }, { place: "跑馬地", value: 25 },
            { place: "黃竹坑", value: 25 }, { place: "筲箕灣", value: 24 },
            { place: "赤柱", value: 24 }, { place: "九龍城", value: 25 },
            { place: "啟德跑道公園", value: 26 }, { place: "黃大仙", value: 26 },
            { place: "觀塘", value: 25 }, { place: "深水埗", value: 25 },
            { place: "青衣", value: 26 }, { place: "荃灣城門谷", value: 25 },
            { place: "荃灣可觀", value: 23 }, { place: "沙田", value: 25 },
            { place: "將軍澳", value: 23 }, { place: "西貢", value: 24 },
            { place: "大埔", value: 25 }, { place: "大美督", value: 24 },
            { place: "屯門", value: 25 }, { place: "元朗公園", value: 25 },
            { place: "流浮山", value: 25 }, { place: "打鼓嶺", value: 25 },
            { place: "石崗", value: 25 }, { place: "赤鱲角", value: 27 },
            { place: "長洲", value: 24 }
          ]
        },
        rainfall: {
          data: [
            { place: "中西區", max: 0 }, { place: "灣仔", max: 0 }, { place: "東區", max: 0 },
            { place: "南區", max: 0 }, { place: "油尖旺", max: 0 }, { place: "九龍城", max: 0 },
            { place: "深水埗", max: 0 }, { place: "黃大仙", max: 0 }, { place: "觀塘", max: 0 },
            { place: "沙田", max: 0 }, { place: "大埔", max: 0 }, { place: "西貢", max: 0 },
            { place: "荃灣", max: 0 }, { place: "屯門", max: 0 }, { place: "元朗", max: 0 },
            { place: "北區", max: 0 }, { place: "葵青", max: 0 }, { place: "離島區", max: 0 }
          ]
        }
      },
      flw: {
        generalSituation: "廣東沿岸風勢微弱。本港下午天氣炎熱，天文台錄得最高氣溫28.9度，是自1884年有記錄以來十二月份的最高紀錄。此外，一股清勁至強風程度的偏東氣流會在晚間逐漸影響廣東沿岸。",
        forecastDesc: "大致多雲，早晚有一兩陣微雨。明日最低氣溫約23度，日間短暫時間有陽光，市區最高氣溫約26度，新界再高一兩度及炎熱。吹微風，晚間轉吹和緩至清勁東風，離岸及高地間中吹強風。",
        outlook: "星期六初時有一兩陣雨，下午短暫時間有陽光。下週初天氣潮濕，日間炎熱。下週中後期漸轉吹清勁東北風，氣溫逐步下降。",
        updateTime: "2026-12-03T18:45:00+08:00"
      },
      fnd: {
        generalSituation: "一股清勁至強風程度的偏東氣流會在明日影響廣東沿岸，該區大致多雲及有一兩陣雨。隨著偏東氣流被一股潮濕的偏南氣流取代，週末至下週初沿岸地區早晚有薄霧，日間炎熱。而受東北季候風及一道雲雨帶影響，下週中後期華南有幾陣雨，氣溫逐步下降。",
        seaTemp: { place: "北角", value: 24, unit: "C" },
        weatherForecast: [
          { forecastDate: "20261204", week: "星期五", forecastWind: "東風4至5級，離岸及高地間中6級。", forecastWeather: "大致多雲。日間短暫時間有陽光。早晚有一兩陣微雨。", forecastMaxtemp: { value: 26 }, forecastMintemp: { value: 23 }, forecastMaxrh: { value: 90 }, forecastMinrh: { value: 70 }, ForecastIcon: 52, PSR: "低" },
          { forecastDate: "20261205", week: "星期六", forecastWind: "東風4至5級，後轉東南風3級。", forecastWeather: "大致多雲，初時有一兩陣雨。下午短暫時間有陽光。", forecastMaxtemp: { value: 27 }, forecastMintemp: { value: 24 }, forecastMaxrh: { value: 90 }, forecastMinrh: { value: 70 }, ForecastIcon: 54, PSR: "中低" },
          { forecastDate: "20261206", week: "星期日", forecastWind: "南至東南風2至3級。", forecastWeather: "部分時間有陽光，日間炎熱。早晚有薄霧。", forecastMaxtemp: { value: 28 }, forecastMintemp: { value: 24 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 65 }, ForecastIcon: 51, PSR: "低" },
          { forecastDate: "20261207", week: "星期一", forecastWind: "南至東南風3級。", forecastWeather: "大致多雲，有一兩陣驟雨。日間短暫時間有陽光及炎熱。", forecastMaxtemp: { value: 28 }, forecastMintemp: { value: 25 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 70 }, ForecastIcon: 54, PSR: "中低" },
          { forecastDate: "20261208", week: "星期二", forecastWind: "南至東南風3級。", forecastWeather: "大致多雲，有幾陣驟雨。日間短暫時間有陽光。", forecastMaxtemp: { value: 28 }, forecastMintemp: { value: 24 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 75 }, ForecastIcon: 54, PSR: "中" },
          { forecastDate: "20261209", week: "星期三", forecastWind: "微風2級，後轉東北風4級。", forecastWeather: "大致多雲，有幾陣微雨。", forecastMaxtemp: { value: 26 }, forecastMintemp: { value: 22 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 75 }, ForecastIcon: 62, PSR: "中" },
          { forecastDate: "20261210", week: "星期四", forecastWind: "北至東北風4至5級。", forecastWeather: "大致多雲，氣溫逐步下降，天氣轉涼。", forecastMaxtemp: { value: 23 }, forecastMintemp: { value: 20 }, forecastMaxrh: { value: 85 }, forecastMinrh: { value: 65 }, ForecastIcon: 92, PSR: "低" },
          { forecastDate: "20261211", week: "星期五", forecastWind: "東北風5級，離岸及高地間中6級。", forecastWeather: "大致多雲，有幾陣微雨，天氣清涼。", forecastMaxtemp: { value: 22 }, forecastMintemp: { value: 19 }, forecastMaxrh: { value: 85 }, forecastMinrh: { value: 65 }, ForecastIcon: 62, PSR: "中低" },
          { forecastDate: "20261212", week: "星期六", forecastWind: "北至東北風4至5級。", forecastWeather: "短暫時間有陽光，早晚清涼。", forecastMaxtemp: { value: 22 }, forecastMintemp: { value: 18 }, forecastMaxrh: { value: 80 }, forecastMinrh: { value: 60 }, ForecastIcon: 52, PSR: "低" }
        ]
      },
      warnsum: {},
      wind: { station: "中環碼頭", dir: "東風", force: 2, speed: 6, deg: 90 }
    },
    en: {
      rhrread: {
        updateTime: "2026-12-03T19:02:00+08:00",
        icon: [60],
        humidity: { data: [{ value: 72, place: "Hong Kong Observatory" }] },
        uvindex: "",
        warningMessage: "",
        temperature: {
          data: [
            { place: "Hong Kong Observatory", value: 25 }, { place: "King's Park", value: 25 },
            { place: "Hong Kong Park", value: 25 }, { place: "Happy Valley", value: 25 },
            { place: "Wong Chuk Hang", value: 25 }, { place: "Shau Kei Wan", value: 24 },
            { place: "Stanley", value: 24 }, { place: "Kowloon City", value: 25 },
            { place: "Kai Tak Runway Park", value: 26 }, { place: "Wong Tai Sin", value: 26 },
            { place: "Kwun Tong", value: 25 }, { place: "Sham Shui Po", value: 25 },
            { place: "Tsing Yi", value: 26 }, { place: "Tsuen Wan Shing Mun", value: 25 },
            { place: "Tsuen Wan Ho Koon", value: 23 }, { place: "Sha Tin", value: 25 },
            { place: "Tseung Kwan O", value: 23 }, { place: "Sai Kung", value: 24 },
            { place: "Tai Po", value: 25 }, { place: "Tai Mei Tuk", value: 24 },
            { place: "Tuen Mun", value: 25 }, { place: "Yuen Long Park", value: 25 },
            { place: "Lau Fau Shan", value: 25 }, { place: "Ta Kwu Ling", value: 25 },
            { place: "Shek Kong", value: 25 }, { place: "Chek Lap Kok", value: 27 },
            { place: "Cheung Chau", value: 24 }
          ]
        },
        rainfall: { data: [] }
      },
      flw: {
        generalSituation: "Winds are weak along the coast of Guangdong. It was hot this afternoon with a maximum temperature of 28.9°C recorded at the Observatory, the highest in December on record since 1884. A fresh to strong easterly airstream will gradually affect the coast tonight.",
        forecastDesc: "Mainly cloudy with one or two light rain patches tonight and tomorrow morning. Minimum temperature around 23°C. Sunny intervals during the day with a maximum around 26°C in urban areas.",
        outlook: "One or two rain patches early Saturday, sunny intervals in the afternoon. Humid and hot during the day early next week. Turning cooler mid-to-late next week under the northeast monsoon.",
        updateTime: "2026-12-03T18:45:00+08:00"
      },
      fnd: {
        generalSituation: "A fresh to strong easterly airstream will bring mainly cloudy weather tomorrow. A humid southerly airstream will bring coastal mist and hot afternoons over the weekend before the northeast monsoon cools southern China mid-next week.",
        seaTemp: { place: "North Point", value: 24, unit: "C" },
        weatherForecast: [
          { forecastDate: "20261204", week: "Friday", forecastWind: "East force 4-5, occasionally force 6 offshore.", forecastWeather: "Mainly cloudy with sunny intervals during the day and one or two light rain patches.", forecastMaxtemp: { value: 26 }, forecastMintemp: { value: 23 }, forecastMaxrh: { value: 90 }, forecastMinrh: { value: 70 }, ForecastIcon: 52, PSR: "Low" },
          { forecastDate: "20261205", week: "Saturday", forecastWind: "East force 4-5, becoming SE force 3.", forecastWeather: "Mainly cloudy with a few rain patches at first. Sunny intervals in the afternoon.", forecastMaxtemp: { value: 27 }, forecastMintemp: { value: 24 }, forecastMaxrh: { value: 90 }, forecastMinrh: { value: 70 }, ForecastIcon: 54, PSR: "Medium Low" },
          { forecastDate: "20261206", week: "Sunday", forecastWind: "South to SE force 2-3.", forecastWeather: "Sunny periods and hot during the day. Coastal mist morning and evening.", forecastMaxtemp: { value: 28 }, forecastMintemp: { value: 24 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 65 }, ForecastIcon: 51, PSR: "Low" },
          { forecastDate: "20261207", week: "Monday", forecastWind: "South to SE force 3.", forecastWeather: "Mainly cloudy with one or two showers. Sunny intervals and hot in the day.", forecastMaxtemp: { value: 28 }, forecastMintemp: { value: 25 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 70 }, ForecastIcon: 54, PSR: "Medium Low" },
          { forecastDate: "20261208", week: "Tuesday", forecastWind: "South to SE force 3.", forecastWeather: "Mainly cloudy with a few showers. Sunny intervals during the day.", forecastMaxtemp: { value: 28 }, forecastMintemp: { value: 24 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 75 }, ForecastIcon: 54, PSR: "Medium" },
          { forecastDate: "20261209", week: "Wednesday", forecastWind: "Light winds force 2, becoming NE force 4.", forecastWeather: "Mainly cloudy with a few light rain patches.", forecastMaxtemp: { value: 26 }, forecastMintemp: { value: 22 }, forecastMaxrh: { value: 95 }, forecastMinrh: { value: 75 }, ForecastIcon: 62, PSR: "Medium" },
          { forecastDate: "20261210", week: "Thursday", forecastWind: "North to NE force 4-5.", forecastWeather: "Mainly cloudy, temperatures falling gradually, becoming cool.", forecastMaxtemp: { value: 23 }, forecastMintemp: { value: 20 }, forecastMaxrh: { value: 85 }, forecastMinrh: { value: 65 }, ForecastIcon: 92, PSR: "Low" },
          { forecastDate: "20261211", week: "Friday", forecastWind: "NE force 5, occasionally force 6 offshore.", forecastWeather: "Mainly cloudy with light rain patches. Cool.", forecastMaxtemp: { value: 22 }, forecastMintemp: { value: 19 }, forecastMaxrh: { value: 85 }, forecastMinrh: { value: 65 }, ForecastIcon: 62, PSR: "Medium Low" },
          { forecastDate: "20261212", week: "Saturday", forecastWind: "North to NE force 4-5.", forecastWeather: "Sunny intervals. Cool in the morning and at night.", forecastMaxtemp: { value: 22 }, forecastMintemp: { value: 18 }, forecastMaxrh: { value: 80 }, forecastMinrh: { value: 60 }, ForecastIcon: 52, PSR: "Low" }
        ]
      },
      warnsum: {},
      wind: { station: "Central Pier", dir: "East", force: 2, speed: 6, deg: 90 }
    }
  };

  let hkoData = JSON.parse(JSON.stringify(INITIAL_HKO_DATA));

  // Station region grouping
  const HK_ISLAND_STATIONS = new Set(["香港公園", "跑馬地", "黃竹坑", "筲箕灣", "赤柱", "Hong Kong Park", "Happy Valley", "Wong Chuk Hang", "Shau Kei Wan", "Stanley"]);
  const KOWLOON_STATIONS = new Set(["香港天文台", "京士柏", "九龍城", "啟德跑道公園", "黃大仙", "觀塘", "深水埗", "Hong Kong Observatory", "King's Park", "Kowloon City", "Kai Tak Runway Park", "Wong Tai Sin", "Kwun Tong", "Sham Shui Po"]);

  // =========================================================================
  // 2. I18N & HKO WEATHER CODE MAPPING
  // =========================================================================
  const I18N = {
    tc: {
      title: "香港天文台 · 3D 氣象景觀",
      subtitle: "VICTORIA HARBOUR · 22°18'N 114°10'E · 開放數據每日自動更新",
      updatedPrefix: "天文台更新：",
      camPanorama: "維港全景",
      camPeak: "太平山俯瞰",
      camHarbour: "海面近景",
      regional: "分區實況",
      lab: "天氣特效室",
      pure: "純景",
      pureExit: "退出純景",
      langToggle: "EN",
      todayLive: "今日實時 · 香港天文台",
      forecastEyebrow: "九天預報 · ",
      labEyebrow: "特效室模擬 · ",
      rh: "相對濕度",
      wind: "風向風力",
      uv: "紫外線指數",
      sea: "北角海溫",
      outlookBtn: "本港天氣概況與展望",
      regionalTitle: "全港分區實時氣溫",
      regAll: "全部", regHK: "港島", regKLN: "九龍", regNT: "新界及離島",
      fndTitle: "即時及未來九天天氣預報",
      tourPlay: "巡覽九日天氣",
      tourStop: "停止巡覽",
      source: "資料來源：香港天文台 (DATA.GOV.HK)",
      todayCard: "今日實時",
      labTitle: "天氣特效室 · 即時模擬",
      labPresets: "氣象情景",
      labTime: "維港光影時段",
      todDawn: "清晨", todDay: "日間", todSunset: "黃昏", todNight: "夜景",
      slCloud: "雲量", slWind: "風力", slRain: "降雨強度", slFog: "煙霞薄霧",
      lasers: "幻彩詠香江光束 (夜景)",
      orbit: "鏡頭緩慢巡航",
      camHint: "拖曳旋轉視角 · 滾輪縮放 · 點擊九日預報切換 3D 天氣",
      forceUnit: "級",
      uvNight: "0 (晚間)",
      seaPlace: "北角",
      weekShort: { "星期一": "週一", "星期二": "週二", "星期三": "週三", "星期四": "週四", "星期五": "週五", "星期六": "週六", "星期日": "週日" }
    },
    en: {
      title: "HKO · 3D Weather Landscape",
      subtitle: "VICTORIA HARBOUR · 22°18'N 114°10'E · OPEN DATA LIVE SYNC",
      updatedPrefix: "HKO Updated: ",
      camPanorama: "Panorama",
      camPeak: "Peak View",
      camHarbour: "Harbour",
      regional: "Districts",
      lab: "Weather Lab",
      pure: "Pure",
      pureExit: "Exit Pure View",
      langToggle: "繁",
      todayLive: "LIVE NOW · HK OBSERVATORY",
      forecastEyebrow: "9-DAY FORECAST · ",
      labEyebrow: "SIMULATION · ",
      rh: "Humidity",
      wind: "Wind",
      uv: "UV Index",
      sea: "Sea Temp",
      outlookBtn: "General Situation & Outlook",
      regionalTitle: "Hong Kong Regional Temperatures",
      regAll: "All", regHK: "HK Island", regKLN: "Kowloon", regNT: "NT & Islands",
      fndTitle: "Current & 9-Day Weather Forecast",
      tourPlay: "Tour 9-Day Weather",
      tourStop: "Stop Tour",
      source: "Source: Hong Kong Observatory (DATA.GOV.HK)",
      todayCard: "Live Now",
      labTitle: "Weather Effects Lab",
      labPresets: "Weather Scenarios",
      labTime: "Time of Day",
      todDawn: "Dawn", todDay: "Day", todSunset: "Sunset", todNight: "Night",
      slCloud: "Cloud Cover", slWind: "Wind Force", slRain: "Rain Intensity", slFog: "Haze & Mist",
      lasers: "Symphony of Lights (Night)",
      orbit: "Gentle Auto-Orbit",
      camHint: "Drag to orbit · Scroll to zoom · Click forecast cards to morph 3D weather",
      forceUnit: "F",
      uvNight: "0 (Night)",
      seaPlace: "North Point",
      weekShort: { "Monday": "Mon", "Tuesday": "Tue", "Wednesday": "Wed", "Thursday": "Thu", "Friday": "Fri", "Saturday": "Sat", "Sunday": "Sun" }
    }
  };

  function mapIconToMeta(iconCode) {
    const c = Number(iconCode) || 51;
    const table = {
      50: { tc: "陽光充沛", en: "Sunny", type: "sunny", cloud: 14, rain: 0, fog: 10, lightning: 0, wind: 2 },
      51: { tc: "間有陽光", en: "Sunny Periods", type: "partly", cloud: 36, rain: 0, fog: 16, lightning: 0, wind: 2.5 },
      52: { tc: "短暫陽光", en: "Sunny Intervals", type: "partly", cloud: 52, rain: 0, fog: 20, lightning: 0, wind: 3.5 },
      53: { tc: "陽光驟雨", en: "Sunny & Showers", type: "showers", cloud: 58, rain: 28, fog: 22, lightning: 0, wind: 3.5 },
      54: { tc: "短暫陽光驟雨", en: "Intervals & Showers", type: "showers", cloud: 68, rain: 38, fog: 26, lightning: 0, wind: 4 },
      60: { tc: "大致多雲", en: "Cloudy", type: "cloudy", cloud: 72, rain: 0, fog: 24, lightning: 0, wind: 3 },
      61: { tc: "密雲", en: "Overcast", type: "overcast", cloud: 90, rain: 6, fog: 34, lightning: 0, wind: 3.5 },
      62: { tc: "微雨", en: "Light Rain", type: "rain", cloud: 80, rain: 36, fog: 36, lightning: 0, wind: 4 },
      63: { tc: "有雨", en: "Rain", type: "rain", cloud: 88, rain: 68, fog: 48, lightning: 0, wind: 5 },
      64: { tc: "傾盆大雨", en: "Heavy Rain", type: "heavyrain", cloud: 96, rain: 95, fog: 64, lightning: 0.35, wind: 6.5 },
      65: { tc: "雷暴", en: "Thunderstorm", type: "thunder", cloud: 96, rain: 86, fog: 55, lightning: 1.0, wind: 7 },
      70: { tc: "天色良好", en: "Fine", type: "sunny", cloud: 12, rain: 0, fog: 10, lightning: 0, wind: 2 },
      71: { tc: "天色良好", en: "Fine", type: "sunny", cloud: 12, rain: 0, fog: 10, lightning: 0, wind: 2 },
      72: { tc: "天色良好", en: "Fine", type: "sunny", cloud: 15, rain: 0, fog: 12, lightning: 0, wind: 2 },
      73: { tc: "天色良好", en: "Fine", type: "sunny", cloud: 15, rain: 0, fog: 12, lightning: 0, wind: 2 },
      74: { tc: "天色良好", en: "Fine", type: "sunny", cloud: 15, rain: 0, fog: 12, lightning: 0, wind: 2 },
      75: { tc: "天色良好", en: "Fine", type: "sunny", cloud: 15, rain: 0, fog: 12, lightning: 0, wind: 2 },
      76: { tc: "大致多雲", en: "Mainly Cloudy", type: "cloudy", cloud: 72, rain: 0, fog: 22, lightning: 0, wind: 3 },
      77: { tc: "天色大致良好", en: "Mainly Fine", type: "partly", cloud: 28, rain: 0, fog: 14, lightning: 0, wind: 2 },
      80: { tc: "大風", en: "Windy", type: "windy", cloud: 65, rain: 15, fog: 30, lightning: 0, wind: 8 },
      81: { tc: "乾燥", en: "Dry", type: "sunny", cloud: 18, rain: 0, fog: 8, lightning: 0, wind: 3 },
      82: { tc: "潮濕", en: "Humid", type: "fog", cloud: 68, rain: 5, fog: 58, lightning: 0, wind: 2 },
      83: { tc: "有霧", en: "Foggy", type: "fog", cloud: 75, rain: 0, fog: 85, lightning: 0, wind: 1.5 },
      84: { tc: "薄霧", en: "Mist", type: "fog", cloud: 60, rain: 0, fog: 68, lightning: 0, wind: 2 },
      85: { tc: "煙霞", en: "Haze", type: "fog", cloud: 45, rain: 0, fog: 62, lightning: 0, wind: 1.5 },
      90: { tc: "炎熱", en: "Hot", type: "sunny", cloud: 20, rain: 0, fog: 18, lightning: 0, wind: 2 },
      91: { tc: "溫暖", en: "Warm", type: "partly", cloud: 34, rain: 0, fog: 16, lightning: 0, wind: 2.5 },
      92: { tc: "清涼", en: "Cool", type: "cloudy", cloud: 64, rain: 0, fog: 20, lightning: 0, wind: 4.5 },
      93: { tc: "寒冷", en: "Cold", type: "overcast", cloud: 78, rain: 8, fog: 30, lightning: 0, wind: 5.5 }
    };
    return table[c] || table[60];
  }

  function weatherSvg(type, size = 32) {
    const s = size;
    if (type === "sunny") {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="6.8" fill="#fbbf24"/>
        <g stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round">
          <line x1="18" y1="3.5" x2="18" y2="7.5"/><line x1="18" y1="28.5" x2="18" y2="32.5"/>
          <line x1="3.5" y1="18" x2="7.5" y2="18"/><line x1="28.5" y1="18" x2="32.5" y2="18"/>
          <line x1="7.7" y1="7.7" x2="10.5" y2="10.5"/><line x1="25.5" y1="25.5" x2="28.3" y2="28.3"/>
          <line x1="28.3" y1="7.7" x2="25.5" y2="10.5"/><line x1="10.5" y1="25.5" x2="7.7" y2="28.3"/>
        </g>
      </svg>`;
    }
    if (type === "partly") {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
        <circle cx="14" cy="13" r="5" fill="#fbbf24"/>
        <g stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round">
          <line x1="14" y1="4.5" x2="14" y2="6.5"/><line x1="5.5" y1="13" x2="7.5" y2="13"/>
          <line x1="8" y1="7" x2="9.5" y2="8.5"/><line x1="20" y1="7" x2="18.5" y2="8.5"/>
        </g>
        <path d="M12 26.5h14.5a4.8 4.8 0 0 0 .6-9.55A6.5 6.5 0 0 0 14.5 15a5.5 5.5 0 0 0-2.5 11.5Z" fill="#e2e8f0"/>
      </svg>`;
    }
    if (type === "showers") {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
        <circle cx="13" cy="12" r="4.3" fill="#fbbf24"/>
        <path d="M11 23.5h15a4.4 4.4 0 0 0 .5-8.75A6 6 0 0 0 15 13a5 5 0 0 0-4 10.5Z" fill="#cbd5e1"/>
        <g stroke="#38bdf8" stroke-width="2" stroke-linecap="round">
          <line x1="14" y1="26.5" x2="12.5" y2="30.5"/><line x1="19.5" y1="26.5" x2="18" y2="30.5"/><line x1="25" y1="26.5" x2="23.5" y2="30.5"/>
        </g>
      </svg>`;
    }
    if (type === "rain" || type === "heavyrain") {
      const col = type === "heavyrain" ? "#94a3b8" : "#cbd5e1";
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
        <path d="M10 23h16.5a4.8 4.8 0 0 0 .6-9.55A6.5 6.5 0 0 0 14.4 11.5 5.4 5.4 0 0 0 10 23Z" fill="${col}"/>
        <g stroke="#38bdf8" stroke-width="2" stroke-linecap="round">
          <line x1="12.5" y1="26" x2="10.8" y2="31"/><line x1="18" y1="26" x2="16.3" y2="31"/>
          <line x1="23.5" y1="26" x2="21.8" y2="31"/>
          ${type === "heavyrain" ? '<line x1="28" y1="25.5" x2="26.3" y2="30.5"/>' : ''}
        </g>
      </svg>`;
    }
    if (type === "thunder") {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
        <path d="M9.5 22.5h17a4.8 4.8 0 0 0 .6-9.55A6.5 6.5 0 0 0 14.3 11a5.4 5.4 0 0 0-4.8 11.5Z" fill="#94a3b8"/>
        <path d="M19.5 21.5L15 28h4l-1.8 5.5 6.8-7.5h-4l2-4.5h-2.5Z" fill="#facc15"/>
      </svg>`;
    }
    if (type === "fog") {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
        <path d="M10 20h16a4.4 4.4 0 0 0 .5-8.75A6 6 0 0 0 14.8 9.5 5 5 0 0 0 10 20Z" fill="#cbd5e1"/>
        <g stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round">
          <line x1="7" y1="24.5" x2="29" y2="24.5"/><line x1="10" y1="29" x2="26" y2="29"/>
        </g>
      </svg>`;
    }
    if (type === "windy" || type === "typhoon") {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
        <path d="M6 14h17a3.5 3.5 0 1 0-3.5-3.5" stroke="#7dd3fc" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M6 20h21a3.5 3.5 0 1 1-3.5 3.5" stroke="#cbd5e1" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M9 26h11a2.5 2.5 0 1 1-2.5 2.5" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/>
      </svg>`;
    }
    // cloudy / overcast
    return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none">
      <path d="M9.5 25.5h17a5 5 0 0 0 .6-9.95A6.8 6.8 0 0 0 14 13.5a5.6 5.6 0 0 0-4.5 12Z" fill="${type === 'overcast' ? '#94a3b8' : '#dbe4ee'}"/>
    </svg>`;
  }

  function parseWindFromText(text, lang) {
    if (!text) return { short: lang === 'tc' ? "微風 2 級" : "Light F2", force: 2, deg: 90 };
    const nums = text.match(/\d+/g);
    const force = nums ? Number(nums[nums.length - 1]) : 2.5;
    let deg = 90;
    let dirTc = "東風", dirEn = "E";
    if (/東北|Northeast|NE/i.test(text)) { deg = 45; dirTc = "東北風"; dirEn = "NE"; }
    else if (/東南|Southeast|SE/i.test(text)) { deg = 135; dirTc = "東南風"; dirEn = "SE"; }
    else if (/西北|Northwest|NW/i.test(text)) { deg = 315; dirTc = "西北風"; dirEn = "NW"; }
    else if (/西南|Southwest|SW/i.test(text)) { deg = 225; dirTc = "西南風"; dirEn = "SW"; }
    else if (/北|North/i.test(text)) { deg = 0; dirTc = "北風"; dirEn = "N"; }
    else if (/南|South/i.test(text)) { deg = 180; dirTc = "南風"; dirEn = "S"; }
    else if (/西|West/i.test(text)) { deg = 270; dirTc = "西風"; dirEn = "W"; }
    else if (/微風|Light/i.test(text)) { deg = 90; dirTc = "微風"; dirEn = "Light"; }

    const rangeStr = nums && nums.length >= 2 && Number(nums[1]) > Number(nums[0])
      ? `${nums[0]}-${nums[1]}` : (nums ? nums[0] : "2");
    const short = lang === 'tc' ? `${dirTc} ${rangeStr} 級` : `${dirEn} F${rangeStr}`;
    return { short, force: Math.min(10, Math.max(1, force)), deg };
  }

  // =========================================================================
  // 3. LAB WEATHER SCENARIOS
  // =========================================================================
  const LAB_PRESETS = [
    { id: "live", tc: "實時同步", en: "Live HKO", live: true },
    { id: "sunny", tc: "陽光充沛", en: "Sunny", type: "sunny", temp: 28, rh: 63, uv: "6 (高)", windTextTc: "微風 2 級", windTextEn: "Light F2", deg: 90, cloud: 14, wind: 2, rain: 0, fog: 10, lightning: 0, warnTc: "", warnEn: "" },
    { id: "partly", tc: "間有陽光", en: "Partly Cloudy", type: "partly", temp: 26, rh: 70, uv: "4 (中等)", windTextTc: "東風 3 級", windTextEn: "East F3", deg: 90, cloud: 40, wind: 3, rain: 0, fog: 16, lightning: 0, warnTc: "", warnEn: "" },
    { id: "overcast", tc: "密雲陰天", en: "Overcast", type: "overcast", temp: 23, rh: 82, uv: "2 (低)", windTextTc: "東北風 4 級", windTextEn: "NE F4", deg: 45, cloud: 88, wind: 4, rain: 6, fog: 34, lightning: 0, warnTc: "", warnEn: "" },
    { id: "fog", tc: "薄霧煙霞", en: "Harbour Mist", type: "fog", temp: 24, rh: 96, uv: "1 (低)", windTextTc: "東南風 2 級", windTextEn: "SE F2", deg: 135, cloud: 62, wind: 1.8, rain: 0, fog: 88, lightning: 0, warnTc: "", warnEn: "" },
    { id: "showers", tc: "驟雨微雨", en: "Showers", type: "rain", temp: 24, rh: 90, uv: "1 (低)", windTextTc: "東南風 4 級", windTextEn: "SE F4", deg: 135, cloud: 80, wind: 4.5, rain: 42, fog: 40, lightning: 0, warnTc: "", warnEn: "" },
    { id: "blackrain", tc: "黑色暴雨", en: "Black Rain", type: "heavyrain", temp: 23, rh: 98, uv: "0 (低)", windTextTc: "西南風 6 級", windTextEn: "SW F6", deg: 225, cloud: 98, wind: 6.5, rain: 100, fog: 68, lightning: 0.45, warnTc: "黑色暴雨警告", warnEn: "Black Rainstorm" },
    { id: "thunder", tc: "雷暴閃電", en: "Thunderstorm", type: "thunder", temp: 25, rh: 94, uv: "0 (低)", windTextTc: "南風 6 級", windTextEn: "South F6", deg: 180, cloud: 96, wind: 6.5, rain: 80, fog: 52, lightning: 1.0, warnTc: "雷暴警告生效", warnEn: "Thunderstorm Warning" },
    { id: "typhoon", tc: "八號風球", en: "Typhoon T8", type: "typhoon", temp: 24, rh: 96, uv: "0 (低)", windTextTc: "東北烈風 9 級", windTextEn: "NE Gale F9", deg: 45, cloud: 100, wind: 9.5, rain: 90, fog: 72, lightning: 0.55, warnTc: "八號東北烈風或暴風信號", warnEn: "No. 8 NE Gale Signal" }
  ];

  // =========================================================================
  // 4. APPLICATION STATE
  // =========================================================================
  const state = {
    lang: 'tc',
    selectedIndex: 0, // 0 = Today Live, 1..9 = 9-day forecast
    labMode: false,
    labPresetId: 'live',
    tod: 'day', // 'dawn' | 'day' | 'sunset' | 'night'
    regionFilter: 'all',
    touring: false,
    tourTimer: null,
    lasersEnabled: true,
    autoOrbit: false,
    // Target 3D weather parameters (smoothly lerped inside render loop)
    targetWx: {
      cloud: 58,
      wind: 2.5,
      windDeg: 90,
      rain: 0,
      fog: 22,
      lightning: 0,
      tod: 'day'
    },
    // Current smoothed 3D parameters
    wx: {
      cloud: 58,
      wind: 2.5,
      windDeg: 90,
      rain: 0,
      fog: 22,
      lightning: 0,
      sunElev: 0.62,
      sunAzim: 1.95,
      night: 0.0,
      sunset: 0.0
    }
  };

  // =========================================================================
  // 5. LINEAR ALGEBRA HELPERS (ZERO EXTERNAL DEPS)
  // =========================================================================
  const M4 = {
    create: () => new Float32Array(16),
    identity(o) {
      o.fill(0); o[0] = o[5] = o[10] = o[15] = 1; return o;
    },
    multiply(o, a, b) {
      const r = new Float32Array(16);
      for (let c = 0; c < 4; c++) {
        for (let row = 0; row < 4; row++) {
          r[c * 4 + row] =
            a[0 * 4 + row] * b[c * 4 + 0] +
            a[1 * 4 + row] * b[c * 4 + 1] +
            a[2 * 4 + row] * b[c * 4 + 2] +
            a[3 * 4 + row] * b[c * 4 + 3];
        }
      }
      o.set(r); return o;
    },
    perspective(o, fovy, aspect, near, far) {
      const f = 1.0 / Math.tan(fovy * 0.5);
      const nf = 1 / (near - far);
      o.fill(0);
      o[0] = f / aspect;
      o[5] = f;
      o[10] = (far + near) * nf;
      o[11] = -1;
      o[14] = (2 * far * near) * nf;
      return o;
    },
    ortho(o, left, right, bottom, top, near, far) {
      const lr = 1 / (left - right), bt = 1 / (bottom - top), nf = 1 / (near - far);
      o.fill(0);
      o[0] = -2 * lr;
      o[5] = -2 * bt;
      o[10] = 2 * nf;
      o[12] = (left + right) * lr;
      o[13] = (top + bottom) * bt;
      o[14] = (far + near) * nf;
      o[15] = 1;
      return o;
    },
    lookAt(o, eye, center, up) {
      let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
      let len = Math.hypot(zx, zy, zz) || 1;
      zx /= len; zy /= len; zz /= len;
      let xx = up[1] * zz - up[2] * zy;
      let xy = up[2] * zx - up[0] * zz;
      let xz = up[0] * zy - up[1] * zx;
      len = Math.hypot(xx, xy, xz) || 1;
      xx /= len; xy /= len; xz /= len;
      const yx = zy * xz - zz * xy;
      const yy = zz * xx - zx * xz;
      const yz = zx * xy - zy * xx;
      o[0] = xx; o[1] = yx; o[2] = zx; o[3] = 0;
      o[4] = xy; o[5] = yy; o[6] = zy; o[7] = 0;
      o[8] = xz; o[9] = yz; o[10] = zz; o[11] = 0;
      o[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
      o[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
      o[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
      o[15] = 1;
      return o;
    },
    invert(o, a) {
      const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3],
            a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7],
            a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11],
            a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10,
            b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12,
            b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30,
            b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
      let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) return M4.identity(o);
      det = 1.0 / det;
      o[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      o[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      o[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      o[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
      o[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      o[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      o[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      o[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
      o[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      o[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      o[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      o[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
      o[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
      o[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
      o[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
      o[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
      return o;
    },
    trs(o, tx, ty, tz, rx, ry, rz, sx, sy, sz) {
      const cx = Math.cos(rx), sxr = Math.sin(rx);
      const cy = Math.cos(ry), syr = Math.sin(ry);
      const cz = Math.cos(rz), szr = Math.sin(rz);
      // Y * X * Z rotation order
      const r00 = cy * cz + syr * sxr * szr;
      const r01 = cx * szr;
      const r02 = -syr * cz + cy * sxr * szr;
      const r10 = -cy * szr + syr * sxr * cz;
      const r11 = cx * cz;
      const r12 = syr * szr + cy * sxr * cz;
      const r20 = syr * cx;
      const r21 = -sxr;
      const r22 = cy * cx;
      o[0] = r00 * sx; o[1] = r01 * sx; o[2] = r02 * sx; o[3] = 0;
      o[4] = r10 * sy; o[5] = r11 * sy; o[6] = r12 * sy; o[7] = 0;
      o[8] = r20 * sz; o[9] = r21 * sz; o[10] = r22 * sz; o[11] = 0;
      o[12] = tx;      o[13] = ty;      o[14] = tz;      o[15] = 1;
      return o;
    }
  };

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerpColor(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // =========================================================================
  // 6. 3D GEOMETRY BUILDER (13 floats/vertex: pos3, norm3, col3, meta4)
  //    meta.x: 0=matte architecture, 1=glass skyscraper (windows at night),
  //            2=terrain/foliage, 3=emissive light/beacon, 4=cloud
  // =========================================================================
  class GeoBuilder {
    constructor() { this.data = []; }
    pushTri(p0, p1, p2, c0, c1, c2, meta, customNormals) {
      let n0, n1, n2;
      if (customNormals) {
        [n0, n1, n2] = customNormals;
      } else {
        const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2];
        const bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
        let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len; ny /= len; nz /= len;
        n0 = n1 = n2 = [nx, ny, nz];
      }
      const d = this.data;
      const m0 = meta[0], m1 = meta[1], m2 = meta[2], m3 = meta[3];
      d.push(
        p0[0], p0[1], p0[2], n0[0], n0[1], n0[2], c0[0], c0[1], c0[2], m0, m1, m2, m3,
        p1[0], p1[1], p1[2], n1[0], n1[1], n1[2], c1[0], c1[1], c1[2], m0, m1, m2, m3,
        p2[0], p2[1], p2[2], n2[0], n2[1], n2[2], c2[0], c2[1], c2[2], m0, m1, m2, m3
      );
    }
    pushQuad(p0, p1, p2, p3, col, meta, roofCol) {
      const c = roofCol || col;
      this.pushTri(p0, p1, p2, c, c, c, meta);
      this.pushTri(p0, p2, p3, c, c, c, meta);
    }
    addBox(cx, y0, cz, w, h, d, col, meta = [0, 0.7, 0.25, 0], rotY = 0, topCol = null) {
      const hw = w * 0.5, hd = d * 0.5, y1 = y0 + h;
      const cs = Math.cos(rotY), sn = Math.sin(rotY);
      const tf = (x, y, z) => [cx + x * cs - z * sn, y, cz + x * sn + z * cs];
      const v000 = tf(-hw, y0, -hd), v100 = tf(hw, y0, -hd), v101 = tf(hw, y0, hd), v001 = tf(-hw, y0, hd);
      const v010 = tf(-hw, y1, -hd), v110 = tf(hw, y1, -hd), v111 = tf(hw, y1, hd), v011 = tf(-hw, y1, hd);
      const rc = topCol || [Math.min(1, col[0] * 1.08), Math.min(1, col[1] * 1.08), Math.min(1, col[2] * 1.08)];
      this.pushQuad(v011, v111, v110, v010, rc, meta); // top
      this.pushQuad(v001, v101, v111, v011, col, meta); // front +Z
      this.pushQuad(v100, v000, v010, v110, col, meta); // back -Z
      this.pushQuad(v101, v100, v110, v111, col, meta); // right +X
      this.pushQuad(v000, v001, v011, v010, col, meta); // left -X
    }
    addPrism(cx, y0, cz, rBottom, rTop, h, sides, col, meta = [0, 0.7, 0.3, 0], rotY = 0, capTop = true) {
      const y1 = y0 + h;
      const rc = [Math.min(1, col[0] * 1.08), Math.min(1, col[1] * 1.08), Math.min(1, col[2] * 1.08)];
      for (let i = 0; i < sides; i++) {
        const a0 = rotY + (i / sides) * Math.PI * 2;
        const a1 = rotY + ((i + 1) / sides) * Math.PI * 2;
        const c0 = Math.cos(a0), s0 = Math.sin(a0);
        const c1 = Math.cos(a1), s1 = Math.sin(a1);
        const b0 = [cx + c0 * rBottom, y0, cz + s0 * rBottom];
        const b1 = [cx + c1 * rBottom, y0, cz + s1 * rBottom];
        const t0 = [cx + c0 * rTop, y1, cz + s0 * rTop];
        const t1 = [cx + c1 * rTop, y1, cz + s1 * rTop];
        if (rTop > 0.001) {
          this.pushQuad(b0, b1, t1, t0, col, meta);
          if (capTop) this.pushTri([cx, y1, cz], t0, t1, rc, rc, rc, meta);
        } else {
          this.pushTri(b0, b1, [cx, y1, cz], col, col, rc, meta);
        }
      }
    }
    addSlantedTriPrism(cx, y0, cz, pA, pB, pC, hA, hB, hC, col, meta) {
      const bA = [cx + pA[0], y0, cz + pA[1]];
      const bB = [cx + pB[0], y0, cz + pB[1]];
      const bC = [cx + pC[0], y0, cz + pC[1]];
      const tA = [cx + pA[0], y0 + hA, cz + pA[1]];
      const tB = [cx + pB[0], y0 + hB, cz + pB[1]];
      const tC = [cx + pC[0], y0 + hC, cz + pC[1]];
      const rc = [Math.min(1, col[0] * 1.15), Math.min(1, col[1] * 1.15), Math.min(1, col[2] * 1.18)];
      this.pushQuad(bA, bB, tB, tA, col, meta);
      this.pushQuad(bB, bC, tC, tB, col, meta);
      this.pushQuad(bC, bA, tA, tC, col, meta);
      this.pushTri(tA, tB, tC, rc, rc, rc, meta);
    }
    addSphere(cx, cy, cz, rx, ry, rz, segsU, segsV, col, meta, halfOnly = false) {
      const maxV = halfOnly ? Math.floor(segsV / 2) : segsV;
      for (let v = 0; v < maxV; v++) {
        const t0 = (v / segsV) * Math.PI;
        const t1 = ((v + 1) / segsV) * Math.PI;
        for (let u = 0; u < segsU; u++) {
          const p0 = (u / segsU) * Math.PI * 2;
          const p1 = ((u + 1) / segsU) * Math.PI * 2;
          const pt = (t, p) => {
            const st = Math.sin(t), ct = Math.cos(t), cp = Math.cos(p), sp = Math.sin(p);
            return [cx + rx * st * cp, cy + ry * ct, cz + rz * st * sp];
          };
          const nm = (t, p) => {
            const st = Math.sin(t), ct = Math.cos(t), cp = Math.cos(p), sp = Math.sin(p);
            const nx = st * cp / rx, ny = ct / ry, nz = st * sp / rz;
            const l = Math.hypot(nx, ny, nz) || 1;
            return [nx / l, ny / l, nz / l];
          };
          const a = pt(t0, p0), b = pt(t1, p0), c = pt(t1, p1), d = pt(t0, p1);
          const na = nm(t0, p0), nb = nm(t1, p0), nc = nm(t1, p1), nd = nm(t0, p1);
          if (v > 0) this.pushTri(a, b, c, col, col, col, meta, [na, nb, nc]);
          if (v < segsV - 1) this.pushTri(a, c, d, col, col, col, meta, [na, nc, nd]);
        }
      }
    }
    toFloat32() { return new Float32Array(this.data); }
    vertexCount() { return this.data.length / 13; }
  }

  // =========================================================================
  // 7. BUILD VICTORIA HARBOUR 3D SCENE (HK ISLAND + KOWLOON + BOATS + CLOUDS)
  // =========================================================================
  function buildVictoriaHarbourStatic() {
    const g = new GeoBuilder();
    const rng = mulberry32(20261203);

    // ---- A. HONG KONG ISLAND WATERFRONT & SEAWALL (z = 4.5 .. 12) ----
    g.addBox(1.5, -0.35, 8.8, 32, 0.56, 8.8, [0.58, 0.64, 0.68], [0, 0, 0.15, 0], 0, [0.64, 0.70, 0.74]);
    g.addBox(1.5, -0.3, 4.35, 32, 0.56, 0.5, [0.72, 0.76, 0.79], [0, 0, 0.12, 0]);
    for (let i = 0; i < 6; i++) {
      const px = -6.8 + i * 1.05;
      g.addBox(px, -0.2, 3.65, 0.42, 0.46, 1.5, [0.76, 0.79, 0.82], [0, 0, 0.15, 0]);
      g.addBox(px, 0.26, 3.65, 0.46, 0.14, 1.25, [0.32, 0.52, 0.48], [0, 0, 0.2, 0]);
    }
    g.addBox(-1.55, 0.36, 3.55, 0.52, 0.18, 0.45, [0.85, 0.87, 0.88], [0, 0, 0.2, 0]);
    g.addBox(3.9, -0.3, 4.1, 3.8, 0.54, 2.3, [0.68, 0.73, 0.76], [0, 0, 0.15, 0]);

    // ---- B. ICONIC HONG KONG ISLAND LANDMARKS ----
    // 1. TWO IFC
    const ifcCol = [0.74, 0.81, 0.86];
    const ifcMeta = [1, 0.92, 0.55, 1.1];
    g.addBox(-4.6, 0.2, 5.9, 1.25, 4.9, 1.25, ifcCol, ifcMeta);
    g.addBox(-4.6, 5.1, 5.9, 1.08, 1.4, 1.08, [0.79, 0.85, 0.90], ifcMeta);
    g.addBox(-4.6, 6.5, 5.9, 0.90, 0.85, 0.90, [0.83, 0.89, 0.93], ifcMeta);
    for (const dx of [-0.36, 0.36]) {
      for (const dz of [-0.36, 0.36]) {
        g.addBox(-4.6 + dx, 7.35, 5.9 + dz, 0.16, 0.42, 0.16, [0.88, 0.92, 0.96], [0, 0, 0.5, 0]);
      }
    }
    g.addBox(-4.6, 7.75, 5.9, 0.06, 0.07, 0.06, [1.0, 0.25, 0.22], [3, 1.0, 0, 0]);

    // 2. ONE IFC
    g.addBox(-6.15, 0.2, 6.4, 0.95, 4.1, 0.95, [0.71, 0.78, 0.83], [1, 0.85, 0.5, 2.2]);

    // 3. EXCHANGE SQUARE
    g.addBox(-3.55, 0.2, 6.7, 0.82, 3.6, 0.82, [0.78, 0.77, 0.74], [1, 0.82, 0.4, 3.3]);
    g.addBox(-2.65, 0.2, 6.9, 0.82, 3.6, 0.82, [0.78, 0.77, 0.74], [1, 0.82, 0.4, 3.7]);

    // 4. JARDINE HOUSE
    g.addBox(-3.1, 0.2, 5.7, 1.05, 3.5, 0.55, [0.86, 0.88, 0.90], [1, 0.85, 0.35, 4.1]);

    // 5. HSBC MAIN BUILDING
    g.addBox(-1.75, 0.2, 7.3, 1.15, 2.6, 0.85, [0.68, 0.73, 0.77], [1, 0.9, 0.45, 5.2]);
    g.addBox(-1.75, 2.8, 7.3, 0.85, 0.9, 0.75, [0.72, 0.77, 0.81], [1, 0.9, 0.45, 5.4]);

    // 6. BANK OF CHINA TOWER
    const bocCol = [0.67, 0.76, 0.83];
    const bocMeta = [1, 0.95, 0.65, 6.1];
    const bx = -0.35, bz = 7.9, bs = 0.62;
    g.addSlantedTriPrism(bx, 0.2, bz, [0, 0], [bs, -bs], [bs, bs], 3.4, 2.5, 2.5, bocCol, bocMeta);
    g.addSlantedTriPrism(bx, 0.2, bz, [0, 0], [-bs, -bs], [bs, -bs], 4.6, 3.5, 3.5, [0.72, 0.81, 0.88], bocMeta);
    g.addSlantedTriPrism(bx, 0.2, bz, [0, 0], [-bs, bs], [-bs, -bs], 5.8, 4.7, 4.7, [0.76, 0.85, 0.91], bocMeta);
    g.addSlantedTriPrism(bx, 0.2, bz, [0, 0], [bs, bs], [-bs, bs], 6.7, 5.7, 5.7, [0.81, 0.89, 0.95], bocMeta);
    g.addPrism(bx - 0.16, 6.5, bz + 0.14, 0.04, 0.008, 1.35, 6, [0.9, 0.94, 0.98], [0, 0, 0.5, 0]);
    g.addPrism(bx + 0.14, 6.2, bz - 0.14, 0.04, 0.008, 1.25, 6, [0.9, 0.94, 0.98], [0, 0, 0.5, 0]);
    g.addBox(bx - 0.16, 7.82, bz + 0.14, 0.055, 0.06, 0.055, [1.0, 0.25, 0.22], [3, 1.0, 0, 0]);

    // 7. CHEUNG KONG CENTER
    g.addBox(-1.45, 0.2, 8.6, 0.95, 5.2, 0.95, [0.54, 0.61, 0.68], [1, 0.9, 0.6, 7.1]);

    // 8. THE CENTER
    g.addPrism(-7.8, 0.2, 7.6, 0.66, 0.62, 5.7, 8, [0.70, 0.77, 0.84], [1, 0.9, 0.55, 8.1], Math.PI / 8);
    g.addPrism(-7.8, 5.9, 7.6, 0.45, 0.18, 0.65, 8, [0.78, 0.85, 0.92], [1, 0.95, 0.6, 8.2], Math.PI / 8);
    g.addPrism(-7.8, 6.55, 7.6, 0.05, 0.01, 1.05, 6, [0.9, 0.95, 1.0], [0, 0, 0.4, 0]);

    // 9. LIPPO CENTRE
    for (const [lx, lh] of [[0.95, 3.6], [1.75, 3.1]]) {
      g.addBox(lx, 0.2, 7.5, 0.62, lh, 0.62, [0.62, 0.73, 0.80], [1, 0.82, 0.55, lx]);
      g.addBox(lx - 0.12, 1.3, 7.38, 0.56, 0.75, 0.56, [0.68, 0.79, 0.86], [1, 0.85, 0.55, lx + 0.5]);
      g.addBox(lx + 0.1, 2.2, 7.62, 0.54, 0.72, 0.54, [0.71, 0.81, 0.88], [1, 0.85, 0.55, lx + 1.0]);
    }

    // 10. HONG KONG CONVENTION & EXHIBITION CENTRE (HKCEC)
    const cecX = 3.9, cecZ = 4.25;
    g.addBox(cecX, 0.22, cecZ, 2.75, 0.65, 1.35, [0.75, 0.81, 0.86], [1, 0.75, 0.45, 9.1]);
    for (let tier = 0; tier < 3; tier++) {
      const tz = cecZ - 0.35 + tier * 0.35;
      const ty = 0.92 + tier * 0.12;
      const segs = 10;
      const wSpan = 2.85 - tier * 0.25;
      for (let i = 0; i < segs; i++) {
        const u0 = (i / segs) - 0.5, u1 = ((i + 1) / segs) - 0.5;
        const x0 = cecX + u0 * wSpan, x1 = cecX + u1 * wSpan;
        const arch0 = Math.cos(u0 * Math.PI) * 0.48 + Math.sin(u0 * Math.PI * 2) * 0.08;
        const arch1 = Math.cos(u1 * Math.PI) * 0.48 + Math.sin(u1 * Math.PI * 2) * 0.08;
        const p0 = [x0, ty + arch0, tz - 0.22], p1 = [x1, ty + arch1, tz - 0.22];
        const p2 = [x1, ty + arch1 - 0.08, tz + 0.22], p3 = [x0, ty + arch0 - 0.08, tz + 0.22];
        g.pushQuad(p0, p1, p2, p3, [0.89, 0.92, 0.95], [0, 0, 0.45, 0]);
      }
    }
    g.addPrism(cecX + 1.55, 0.26, cecZ - 0.55, 0.12, 0.08, 0.32, 6, [0.95, 0.76, 0.24], [3, 0.45, 0.6, 0]);

    // 11. CENTRAL PLAZA
    g.addPrism(4.85, 0.2, 7.1, 0.72, 0.70, 5.8, 3, [0.83, 0.80, 0.74], [1, 0.92, 0.5, 10.1], Math.PI / 6);
    g.addPrism(4.85, 6.0, 7.1, 0.56, 0.30, 0.75, 3, [0.88, 0.85, 0.79], [1, 0.95, 0.5, 10.2], Math.PI / 6);
    g.addPrism(4.85, 6.75, 7.1, 0.06, 0.01, 1.15, 6, [0.92, 0.95, 0.98], [0, 0, 0.5, 0]);
    g.addBox(4.85, 7.88, 7.1, 0.06, 0.065, 0.06, [1.0, 0.25, 0.22], [3, 1.0, 0, 0]);

    // 12. HOPEWELL CENTRE
    g.addPrism(3.15, 0.2, 9.2, 0.46, 0.46, 4.35, 16, [0.87, 0.89, 0.91], [1, 0.82, 0.35, 11.1]);

    // 13. HONG KONG OBSERVATION WHEEL SUPPORT PYLONS
    g.addBox(-2.2, 0.22, 4.65, 0.12, 1.05, 0.12, [0.84, 0.88, 0.91], [0, 0, 0.3, 0]);
    g.addBox(-2.2, 0.22, 4.95, 0.12, 1.05, 0.12, [0.84, 0.88, 0.91], [0, 0, 0.3, 0]);

    // ---- C. PROCEDURAL HONG KONG ISLAND SKYLINE FILL ----
    const hkBlocks = [
      [-12.5, 6.0, 1.4, 2.3], [-11.0, 5.8, 1.2, 2.9], [-9.6, 6.2, 1.3, 3.2], [-8.8, 5.6, 1.0, 2.4],
      [-10.4, 7.8, 1.4, 3.6], [-9.0, 8.6, 1.2, 3.1], [-6.6, 8.4, 1.1, 3.8], [-5.2, 8.6, 1.0, 3.4],
      [-5.6, 7.4, 0.9, 2.8], [-4.2, 8.5, 1.0, 3.1], [-2.5, 8.6, 0.95, 2.9], [0.2, 6.4, 0.95, 2.6],
      [1.8, 6.2, 0.95, 2.9], [2.4, 8.3, 1.1, 3.5], [1.4, 9.4, 1.15, 3.8],
      [3.5, 6.4, 0.9, 2.7], [5.9, 6.2, 1.1, 3.2], [6.4, 7.9, 1.05, 3.8], [7.4, 6.0, 0.95, 2.8],
      [7.8, 7.6, 1.15, 4.0], [8.9, 6.4, 1.0, 3.1], [9.4, 8.2, 1.2, 3.6], [10.4, 6.2, 1.1, 2.9],
      [11.0, 7.8, 1.2, 3.3], [12.1, 6.4, 1.15, 2.6], [12.8, 8.1, 1.3, 2.9], [14.0, 6.6, 1.2, 2.4]
    ];
    for (let i = 0; i < hkBlocks.length; i++) {
      const [bx0, bz0, bw, bh] = hkBlocks[i];
      const shade = 0.62 + rng() * 0.22;
      const tint = rng() * 0.08;
      const col = [shade - tint * 0.3, shade + 0.03, shade + 0.06 + tint * 0.4];
      const isGlass = rng() > 0.22 ? 1 : 0;
      g.addBox(bx0, 0.2, bz0, bw * (0.78 + rng() * 0.25), bh * (0.88 + rng() * 0.22), bw * (0.72 + rng() * 0.25),
        col, [isGlass, 0.65 + rng() * 0.3, 0.35, i * 1.7 + 12.0], (rng() - 0.5) * 0.14);
      if (rng() > 0.45) {
        g.addBox(bx0, 0.2 + bh * 0.95, bz0, bw * 0.42, 0.24, bw * 0.42,
          [shade + 0.05, shade + 0.07, shade + 0.09], [0, 0, 0.2, 0]);
      }
    }

    // ---- D. VICTORIA PEAK & HONG KONG ISLAND MOUNTAIN RIDGE (z = 10.5 .. 26) ----
    const gridX = 44, gridZ = 22;
    const peakHeight = (x, z) => {
      if (z < 10.2) return 0.18;
      const t = clamp((z - 10.2) / 14.5, 0, 1);
      const ridgeEnv = Math.sin(t * Math.PI) * Math.pow(t, 0.65);
      const g1 = 6.9 * Math.exp(-((x + 3.2) ** 2 / 24 + (z - 16.5) ** 2 / 14));
      const g2 = 5.4 * Math.exp(-((x + 9.6) ** 2 / 18 + (z - 16.2) ** 2 / 12));
      const g3 = 5.6 * Math.exp(-((x - 2.6) ** 2 / 22 + (z - 17.8) ** 2 / 16));
      const g4 = 5.0 * Math.exp(-((x - 9.4) ** 2 / 24 + (z - 16.8) ** 2 / 14));
      const undul = Math.sin(x * 0.55) * 0.45 + Math.cos(x * 1.1 + z * 0.7) * 0.28;
      return Math.max(0.18, 0.22 + (g1 + g2 + g3 + g4) * 0.92 + ridgeEnv * (1.2 + undul));
    };
    for (let iz = 0; iz < gridZ; iz++) {
      for (let ix = 0; ix < gridX; ix++) {
        const x0 = -17.5 + (ix / gridX) * 35.0;
        const x1 = -17.5 + ((ix + 1) / gridX) * 35.0;
        const z0 = 10.2 + (iz / gridZ) * 15.0;
        const z1 = 10.2 + ((iz + 1) / gridZ) * 15.0;
        const h00 = peakHeight(x0, z0), h10 = peakHeight(x1, z0), h11 = peakHeight(x1, z1), h01 = peakHeight(x0, z1);
        const mCol = (h) => {
          const e = clamp((h - 0.3) / 6.8, 0, 1);
          return [
            lerp(0.32, 0.44, e),
            lerp(0.47, 0.58, e),
            lerp(0.41, 0.48, e)
          ];
        };
        const p00 = [x0, h00, z0], p10 = [x1, h10, z0], p11 = [x1, h11, z1], p01 = [x0, h01, z1];
        const c00 = mCol(h00), c10 = mCol(h10), c11 = mCol(h11), c01 = mCol(h01);
        g.pushTri(p00, p10, p11, c00, c10, c11, [2, 0, 0.08, 0]);
        g.pushTri(p00, p11, p01, c00, c11, c01, [2, 0, 0.08, 0]);
      }
    }
    // Peak Tower
    const pkX = -2.4, pkZ = 14.3, pkY = peakHeight(pkX, pkZ) - 0.15;
    g.addBox(pkX, pkY, pkZ, 0.95, 0.42, 0.55, [0.82, 0.84, 0.86], [1, 0.85, 0.35, 33.1]);
    g.addBox(pkX, pkY + 0.42, pkZ, 1.38, 0.20, 0.62, [0.92, 0.93, 0.95], [0, 0, 0.3, 0]);
    g.addBox(pkX - 0.58, pkY + 0.56, pkZ, 0.36, 0.16, 0.58, [0.90, 0.92, 0.94], [0, 0, 0.3, 0]);
    g.addBox(pkX + 0.58, pkY + 0.56, pkZ, 0.36, 0.16, 0.58, [0.90, 0.92, 0.94], [0, 0, 0.3, 0]);

    // ---- E. KOWLOON PENINSULA WATERFRONT (z = -5.2 .. -14.5) ----
    g.addBox(-0.5, -0.35, -9.8, 34, 0.56, 9.2, [0.60, 0.66, 0.70], [0, 0, 0.15, 0], 0, [0.66, 0.72, 0.76]);
    g.addBox(-0.5, -0.3, -5.25, 34, 0.56, 0.5, [0.74, 0.78, 0.81], [0, 0, 0.12, 0]);
    g.addBox(-6.6, -0.22, -4.1, 0.95, 0.48, 2.3, [0.76, 0.80, 0.84], [0, 0, 0.2, 0]);
    g.addBox(-6.6, 0.26, -4.15, 0.72, 0.36, 1.9, [0.85, 0.88, 0.91], [1, 0.7, 0.3, 41.1]);
    g.addBox(-4.35, -0.2, -4.55, 0.82, 0.46, 1.15, [0.75, 0.79, 0.82], [0, 0, 0.15, 0]);
    g.addBox(-4.35, 0.26, -4.55, 0.86, 0.15, 1.0, [0.30, 0.52, 0.46], [0, 0, 0.2, 0]);

    // ---- F. ICONIC KOWLOON LANDMARKS ----
    // 1. ICC (International Commerce Centre)
    const iccX = -10.2, iccZ = -7.2;
    g.addBox(iccX, 0.2, iccZ, 1.55, 5.4, 1.55, [0.68, 0.76, 0.84], [1, 0.94, 0.6, 51.1]);
    g.addBox(iccX, 5.6, iccZ, 1.38, 2.3, 1.38, [0.74, 0.82, 0.89], [1, 0.95, 0.65, 51.2]);
    g.addBox(iccX, 7.9, iccZ, 1.24, 0.62, 1.24, [0.80, 0.87, 0.93], [1, 0.96, 0.7, 51.3]);
    g.addBox(iccX, 8.52, iccZ, 0.14, 0.14, 0.14, [1.0, 0.25, 0.22], [3, 1.0, 0, 0]);
    // M+ Museum
    g.addBox(-11.8, 0.2, -5.8, 2.1, 0.42, 0.95, [0.72, 0.75, 0.78], [0, 0, 0.2, 0]);
    g.addBox(-11.8, 0.62, -5.8, 1.45, 1.35, 0.38, [0.40, 0.46, 0.54], [1, 0.85, 0.5, 52.1]);

    // 2. TSIM SHA TSUI CLOCK TOWER
    g.addBox(-3.55, 0.22, -5.3, 0.36, 1.35, 0.36, [0.76, 0.41, 0.34], [0, 0, 0.2, 0]);
    g.addBox(-3.55, 1.57, -5.3, 0.40, 0.22, 0.40, [0.90, 0.89, 0.85], [0, 0, 0.2, 0]);
    g.addPrism(-3.55, 1.79, -5.3, 0.14, 0.02, 0.45, 6, [0.85, 0.87, 0.89], [0, 0, 0.3, 0]);

    // 3. HONG KONG CULTURAL CENTRE
    g.addBox(-2.45, 0.22, -5.7, 1.55, 0.78, 0.95, [0.80, 0.77, 0.74], [0, 0, 0.2, 0]);
    g.addBox(-2.45, 1.0, -5.7, 1.62, 0.20, 1.02, [0.86, 0.83, 0.80], [0, 0, 0.22, 0]);

    // 4. HONG KONG SPACE MUSEUM
    g.addSphere(-1.05, 0.25, -5.6, 0.54, 0.48, 0.54, 14, 10, [0.93, 0.94, 0.95], [0, 0, 0.35, 0], true);

    // 5. K11 MUSEA / VICTORIA DOCKSIDE
    g.addBox(0.55, 0.22, -6.1, 1.25, 4.3, 1.05, [0.78, 0.79, 0.80], [1, 0.9, 0.55, 55.1]);
    g.addBox(0.55, 4.52, -6.1, 1.0, 1.25, 0.85, [0.83, 0.84, 0.86], [1, 0.92, 0.55, 55.2]);

    // ---- G. KOWLOON SKYLINE INFILL ----
    const klnBlocks = [
      [-12.6, -8.5, 1.3, 3.8], [-11.5, -9.2, 1.1, 4.4], [-9.2, -9.0, 1.2, 4.2], [-8.2, -7.2, 1.0, 3.1],
      [-7.6, -9.2, 1.3, 3.5], [-6.2, -7.4, 1.1, 2.8], [-5.2, -8.8, 1.2, 3.2], [-4.0, -8.2, 1.15, 2.9],
      [-2.8, -8.6, 1.1, 3.3], [-1.4, -8.2, 1.2, 3.0], [2.1, -6.5, 1.1, 2.8], [3.3, -6.8, 1.15, 3.2],
      [4.5, -6.5, 1.05, 2.9], [5.8, -7.2, 1.2, 3.4], [7.2, -6.8, 1.15, 3.0], [8.6, -7.4, 1.2, 3.2],
      [10.2, -7.0, 1.3, 2.7], [11.8, -7.6, 1.2, 2.5], [2.8, -9.2, 1.3, 3.5], [5.2, -9.6, 1.25, 3.1],
      [7.8, -9.4, 1.3, 2.9], [-0.2, -9.8, 1.2, 3.4]
    ];
    for (let i = 0; i < klnBlocks.length; i++) {
      const [kx, kz, kw, kh] = klnBlocks[i];
      const sh = 0.64 + rng() * 0.2;
      const col = [sh, sh + 0.03, sh + 0.07];
      g.addBox(kx, 0.2, kz, kw * (0.8 + rng() * 0.24), kh * (0.88 + rng() * 0.22), kw * (0.75 + rng() * 0.22),
        col, [rng() > 0.25 ? 1 : 0, 0.65 + rng() * 0.3, 0.35, i * 2.1 + 60], (rng() - 0.5) * 0.12);
    }

    // ---- H. LION ROCK & KOWLOON HILLS BACKDROP (z = -14.5 .. -25.5) ----
    const kGridX = 32, kGridZ = 12;
    const klnHeight = (x, z) => {
      if (z > -14.5) return 0.18;
      const t = clamp((-14.5 - z) / 11.0, 0, 1);
      const env = Math.sin(t * Math.PI) * Math.pow(t, 0.7);
      const lionRock = 5.4 * Math.exp(-((x - 1.5) ** 2 / 22 + (z + 20.5) ** 2 / 12));
      const klnPeak = 5.8 * Math.exp(-((x - 10.2) ** 2 / 26 + (z + 20.0) ** 2 / 14));
      const beaconHill = 4.6 * Math.exp(-((x + 6.8) ** 2 / 28 + (z + 20.8) ** 2 / 14));
      return Math.max(0.18, 0.2 + (lionRock + klnPeak + beaconHill) * 0.85 + env * (1.0 + Math.sin(x * 0.45) * 0.4));
    };
    for (let iz = 0; iz < kGridZ; iz++) {
      for (let ix = 0; ix < kGridX; ix++) {
        const x0 = -18 + (ix / kGridX) * 36, x1 = -18 + ((ix + 1) / kGridX) * 36;
        const z0 = -14.5 - (iz / kGridZ) * 11, z1 = -14.5 - ((iz + 1) / kGridZ) * 11;
        const h00 = klnHeight(x0, z0), h10 = klnHeight(x1, z0), h11 = klnHeight(x1, z1), h01 = klnHeight(x0, z1);
        const col = (h) => {
          const e = clamp(h / 6.0, 0, 1);
          return [lerp(0.36, 0.48, e), lerp(0.49, 0.59, e), lerp(0.45, 0.54, e)];
        };
        g.pushTri([x0, h00, z0], [x1, h11, z1], [x1, h10, z0], col(h00), col(h11), col(h10), [2, 0, 0.08, 0]);
        g.pushTri([x0, h00, z0], [x0, h01, z1], [x1, h11, z1], col(h00), col(h01), col(h11), [2, 0, 0.08, 0]);
      }
    }

    return g;
  }

  // Dynamic reusable meshes:
  // 1. Star Ferry (classic HK green & cream double-decker ferry)
  function buildStarFerryMesh() {
    const g = new GeoBuilder();
    g.addBox(0, 0.02, 0, 0.44, 0.14, 1.05, [0.14, 0.44, 0.33], [0, 0, 0.35, 0]);
    g.addBox(0, 0.16, 0, 0.42, 0.11, 0.92, [0.92, 0.94, 0.93], [0, 0, 0.3, 0]);
    g.addBox(0, 0.18, 0, 0.43, 0.06, 0.72, [1.0, 0.88, 0.56], [3, 0.75, 0.2, 0]);
    g.addBox(0, 0.27, 0, 0.38, 0.11, 0.74, [0.95, 0.95, 0.92], [0, 0, 0.25, 0]);
    g.addBox(0, 0.38, 0, 0.39, 0.04, 0.76, [0.16, 0.42, 0.32], [0, 0, 0.2, 0]);
    g.addPrism(0, 0.42, 0, 0.055, 0.045, 0.16, 8, [0.90, 0.85, 0.65], [0, 0, 0.2, 0]);
    return g;
  }

  // 2. Aqua Luna (traditional wooden junk with 3 crimson sails)
  function buildAquaLunaMesh() {
    const g = new GeoBuilder();
    g.addBox(0, 0.02, 0, 0.40, 0.15, 1.02, [0.42, 0.24, 0.16], [0, 0, 0.2, 0]);
    g.addBox(0, 0.17, -0.34, 0.36, 0.12, 0.30, [0.50, 0.29, 0.19], [0, 0, 0.2, 0]);
    g.addBox(0, 0.22, 0.24, 0.26, 0.07, 0.30, [1.0, 0.72, 0.32], [3, 0.85, 0.2, 0]);
    const sailCol = [0.80, 0.19, 0.20];
    for (const [sz, sh, sw] of [[-0.26, 0.76, 0.44], [0.02, 0.92, 0.52], [0.30, 0.62, 0.36]]) {
      g.addPrism(0, 0.17, sz, 0.02, 0.015, sh, 6, [0.34, 0.20, 0.14], [0, 0, 0.1, 0]);
      g.addBox(0.03, 0.24, sz, 0.04, sh * 0.78, sw, sailCol, [0, 0, 0.15, 0], 0.24);
    }
    return g;
  }

  // 3. Harbour White Ferry / Vessel
  function buildHarbourBoatMesh(accentColor) {
    const g = new GeoBuilder();
    g.addBox(0, 0.02, 0, 0.40, 0.14, 0.96, [0.88, 0.90, 0.92], [0, 0, 0.3, 0]);
    g.addBox(0, 0.16, 0.04, 0.32, 0.14, 0.64, [0.96, 0.97, 0.98], [0, 0, 0.3, 0]);
    g.addBox(0, 0.22, 0.22, 0.26, 0.08, 0.20, accentColor, [0, 0, 0.3, 0]);
    g.addBox(0, 0.19, 0.28, 0.28, 0.05, 0.12, [1.0, 0.9, 0.6], [3, 0.8, 0.2, 0]);
    return g;
  }

  // 4. Red Cargo / Harbour Barge
  function buildBargeMesh() {
    const g = new GeoBuilder();
    g.addBox(0, 0.02, 0, 0.56, 0.13, 1.15, [0.76, 0.33, 0.32], [0, 0, 0.2, 0]);
    g.addBox(0, 0.15, -0.34, 0.42, 0.18, 0.32, [0.88, 0.90, 0.92], [0, 0, 0.25, 0]);
    g.addBox(0, 0.15, 0.16, 0.44, 0.14, 0.52, [0.68, 0.30, 0.30], [0, 0, 0.2, 0]);
    return g;
  }

  // 5. Stylized Multi-Puff 3D Cloud Cluster
  function buildCloudMesh() {
    const g = new GeoBuilder();
    const c = [0.97, 0.98, 1.0];
    const m = [4, 0, 0.05, 0];
    g.addSphere(0, 0.15, 0, 1.05, 0.52, 0.82, 10, 7, c, m);
    g.addSphere(-0.78, 0.02, 0.14, 0.72, 0.42, 0.64, 9, 6, c, m);
    g.addSphere(0.76, 0.04, -0.10, 0.78, 0.44, 0.66, 9, 6, c, m);
    g.addSphere(0.18, 0.34, 0.22, 0.64, 0.42, 0.58, 9, 6, c, m);
    g.addSphere(-0.34, 0.28, -0.22, 0.58, 0.36, 0.52, 8, 6, c, m);
    return g;
  }

  // 6. Observation Wheel Rotating Rim + 12 Gondolas
  function buildWheelMesh() {
    const g = new GeoBuilder();
    const segs = 12, R = 0.72;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const x0 = Math.cos(a0) * R, y0 = Math.sin(a0) * R;
      const x1 = Math.cos(a1) * R, y1 = Math.sin(a1) * R;
      const mx = (x0 + x1) * 0.5, my = (y0 + y1) * 0.5;
      g.addBox(mx, my - 0.03, 0, 0.40, 0.06, 0.08, [0.92, 0.95, 0.98], [0, 0, 0.4, 0]);
      g.addBox(x0 * 0.5, y0 * 0.5 - 0.015, 0, Math.abs(x0) + 0.04, 0.03, 0.04, [0.85, 0.90, 0.94], [0, 0, 0.3, 0]);
      g.addBox(x0, y0 - 0.05, 0, 0.11, 0.11, 0.13, [0.95, 0.97, 1.0], [3, 0.55, 0.3, 0]);
    }
    return g;
  }

  // 7. Subdivided Victoria Harbour Water Grid
  function buildWaterMesh() {
    const nx = 84, nz = 56;
    const minX = -30, maxX = 30, minZ = -22, maxZ = 22;
    const verts = [];
    for (let iz = 0; iz < nz; iz++) {
      const z0 = minZ + (iz / nz) * (maxZ - minZ);
      const z1 = minZ + ((iz + 1) / nz) * (maxZ - minZ);
      for (let ix = 0; ix < nx; ix++) {
        const x0 = minX + (ix / nx) * (maxX - minX);
        const x1 = minX + ((ix + 1) / nx) * (maxX - minX);
        verts.push(x0, 0, z0, x0, 0, z1, x1, 0, z1);
        verts.push(x0, 0, z0, x1, 0, z1, x1, 0, z0);
      }
    }
    return new Float32Array(verts);
  }

  // =========================================================================
  // 8. GLSL SHADERS (WebGL1 & WebGL2 Universal Compatible)
  // =========================================================================
  const SHADER_HEADER = `#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n`;

  const DEPTH_PACK_GLSL = `
    vec4 packDepth(float d) {
      const vec4 bitShift = vec4(16777216.0, 65536.0, 256.0, 1.0);
      const vec4 bitMask  = vec4(0.0, 1.0/256.0, 1.0/256.0, 1.0/256.0);
      vec4 res = fract(d * bitShift);
      res -= res.xxyz * bitMask;
      return res;
    }
    float unpackDepth(vec4 rgba) {
      const vec4 bitShift = vec4(1.0/16777216.0, 1.0/65536.0, 1.0/256.0, 1.0);
      return dot(rgba, bitShift);
    }
  `;

  const SHADOW_VS = `
    attribute vec3 aPos;
    uniform mat4 uLightVP;
    uniform mat4 uModel;
    void main() {
      gl_Position = uLightVP * uModel * vec4(aPos, 1.0);
    }
  `;
  const SHADOW_FS = SHADER_HEADER + DEPTH_PACK_GLSL + `
    void main() {
      gl_FragColor = packDepth(gl_FragCoord.z);
    }
  `;

  const SKY_VS = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos;
      gl_Position = vec4(aPos, 0.9999, 1.0);
    }
  `;
  const SKY_FS = SHADER_HEADER + `
    varying vec2 vUv;
    uniform mat4 uInvVP;
    uniform vec3 uCamPos;
    uniform vec3 uSunDir;
    uniform vec3 uSkyZenith;
    uniform vec3 uSkyHorizon;
    uniform vec3 uSunGlowCol;
    uniform float uNight;
    uniform float uCloudFactor;
    uniform float uLightning;
    uniform float uTime;

    float hash21(vec2 p) {
      p = fract(p * vec2(234.34, 435.345));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    void main() {
      vec4 farPt = uInvVP * vec4(vUv, 1.0, 1.0);
      vec3 dir = normalize(farPt.xyz / farPt.w - uCamPos);
      float h = clamp(dir.y, -0.1, 1.0);
      float t = pow(clamp(h, 0.0, 1.0), 0.58);
      vec3 col = mix(uSkyHorizon, uSkyZenith, t);

      float band = exp(-abs(dir.y) * 9.0);
      col = mix(col, uSkyHorizon * 1.06, band * 0.35);

      float sd = max(dot(dir, normalize(uSunDir)), 0.0);
      float sunHalo = pow(sd, 10.0) * (1.0 - uCloudFactor * 0.72) * 0.45;
      float sunDisc = smoothstep(0.9978, 0.9992, sd) * (1.0 - uCloudFactor * 0.85);
      col += uSunGlowCol * (sunHalo + sunDisc * 1.15);

      if (uNight > 0.05 && dir.y > 0.04) {
        vec3 moonDir = normalize(vec3(-0.45, 0.52, -0.72));
        float md = max(dot(dir, moonDir), 0.0);
        float moon = smoothstep(0.9985, 0.9993, md) * (1.0 - uCloudFactor * 0.85);
        float moonHalo = pow(md, 22.0) * 0.25 * (1.0 - uCloudFactor * 0.8);
        col += vec3(0.82, 0.90, 1.0) * (moon * 0.95 + moonHalo) * uNight;

        vec2 starUv = floor(dir.xz / max(dir.y, 0.12) * 95.0);
        float st = hash21(starUv);
        if (st > 0.993) {
          float tw = 0.65 + 0.35 * sin(uTime * 2.4 + st * 90.0);
          col += vec3(0.85, 0.92, 1.0) * tw * uNight * (1.0 - uCloudFactor * 0.85) * smoothstep(0.08, 0.35, dir.y);
        }
      }

      col += vec3(0.55, 0.70, 0.95) * uLightning * 0.45;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const SCENE_VS = `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec3 aCol;
    attribute vec4 aMeta;

    uniform mat4 uVP;
    uniform mat4 uModel;
    uniform mat4 uLightVP;

    varying vec3 vWorldPos;
    varying vec3 vNorm;
    varying vec3 vCol;
    varying vec4 vMeta;
    varying vec4 vLightPos;

    void main() {
      vec4 wp = uModel * vec4(aPos, 1.0);
      vWorldPos = wp.xyz;
      vNorm = normalize(mat3(uModel) * aNorm);
      vCol = aCol;
      vMeta = aMeta;
      vLightPos = uLightVP * wp;
      gl_Position = uVP * wp;
    }
  `;

  const SCENE_FS = SHADER_HEADER + DEPTH_PACK_GLSL + `
    varying vec3 vWorldPos;
    varying vec3 vNorm;
    varying vec3 vCol;
    varying vec4 vMeta;
    varying vec4 vLightPos;

    uniform sampler2D uShadowMap;
    uniform vec3 uCamPos;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uAmbientSky;
    uniform vec3 uAmbientGround;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uNight;
    uniform float uLightning;
    uniform vec3 uCloudTint;
    uniform float uCloudAlpha;
    uniform float uShadowStrength;

    float sampleShadow(vec4 lp, float ndl) {
      vec3 proj = lp.xyz / lp.w * 0.5 + 0.5;
      if (proj.x < 0.01 || proj.x > 0.99 || proj.y < 0.01 || proj.y > 0.99 || proj.z > 0.999) return 1.0;
      float bias = max(0.0028 * (1.0 - ndl), 0.0012);
      float sum = 0.0;
      float texel = 1.0 / 1024.0;
      for (int x = -1; x <= 1; x++) {
        for (int y = -1; y <= 1; y++) {
          float d = unpackDepth(texture2D(uShadowMap, proj.xy + vec2(float(x), float(y)) * texel * 1.4));
          sum += (proj.z - bias <= d) ? 1.0 : 0.0;
        }
      }
      return mix(1.0, sum / 9.0, uShadowStrength);
    }

    float hash2(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    void main() {
      vec3 N = normalize(vNorm);
      vec3 L = normalize(uSunDir);
      vec3 V = normalize(uCamPos - vWorldPos);
      float matType = vMeta.x;

      if (matType > 3.5) {
        float wrap = clamp(dot(N, L) * 0.55 + 0.55, 0.0, 1.0);
        vec3 cCol = mix(uCloudTint * 0.72, uCloudTint * 1.08, wrap);
        cCol += vec3(0.55, 0.72, 1.0) * uLightning * 0.55;
        float dist = length(uCamPos - vWorldPos);
        float fogF = 1.0 - exp(-pow(dist * uFogDensity * 0.55, 1.6));
        cCol = mix(cCol, uFogColor, clamp(fogF, 0.0, 0.85));
        gl_FragColor = vec4(cCol, uCloudAlpha);
        return;
      }

      if (matType > 2.5 && matType < 3.5) {
        vec3 em = vCol * mix(0.95, 1.75, uNight);
        float dist = length(uCamPos - vWorldPos);
        float fogF = 1.0 - exp(-pow(dist * uFogDensity * 0.7, 1.6));
        gl_FragColor = vec4(mix(em, uFogColor, clamp(fogF * 0.6, 0.0, 0.7)), 1.0);
        return;
      }

      float ndl = max(dot(N, L), 0.0);
      float sh = sampleShadow(vLightPos, ndl);
      float hemi = N.y * 0.5 + 0.5;
      vec3 ambient = mix(uAmbientGround, uAmbientSky, hemi);

      float ao = mix(0.76, 1.0, smoothstep(0.0, 2.2, vWorldPos.y));

      vec3 H = normalize(L + V);
      float spec = pow(max(dot(N, H), 0.0), 28.0) * vMeta.z * sh;

      vec3 baseCol = vCol;
      if (matType > 0.5 && matType < 1.5 && abs(N.y) < 0.45) {
        float floorBand = smoothstep(0.35, 0.55, fract(vWorldPos.y * 5.2));
        baseCol *= mix(0.93, 1.03, floorBand);
      }

      vec3 lit = baseCol * (ambient * ao * 0.72 + uSunColor * ndl * sh * 0.66) + uSunColor * spec * 0.28;

      if (matType > 0.5 && matType < 1.5 && abs(N.y) < 0.45 && uNight > 0.02) {
        float sideCoord = abs(N.x) > 0.5 ? vWorldPos.z : vWorldPos.x;
        vec2 cell = vec2(floor(sideCoord * 6.5), floor(vWorldPos.y * 5.2));
        vec2 f = fract(vec2(sideCoord * 6.5, vWorldPos.y * 5.2));
        float pane = step(0.18, f.x) * step(f.x, 0.82) * step(0.22, f.y) * step(f.y, 0.76);
        float rnd = hash2(cell + vec2(vMeta.w * 7.3, vMeta.w * 3.1));
        float on = step(0.42, rnd) * pane * vMeta.y;
        vec3 winCol = mix(vec3(1.0, 0.84, 0.52), vec3(0.68, 0.90, 1.0), step(0.78, rnd));
        lit += winCol * on * uNight * 0.95;
      }

      lit += baseCol * vec3(0.45, 0.62, 0.95) * uLightning * (0.25 + 0.35 * max(N.y, 0.0));

      float dist = length(uCamPos - vWorldPos);
      float fogF = 1.0 - exp(-pow(dist * uFogDensity, 1.65));
      lit = mix(lit, uFogColor, clamp(fogF, 0.0, 0.94));

      lit = lit / (vec3(1.0) + lit * 0.18) * 1.12;

      gl_FragColor = vec4(lit, 1.0);
    }
  `;

  const WATER_VS = `
    attribute vec3 aPos;
    uniform mat4 uVP;
    uniform mat4 uLightVP;
    uniform float uTime;
    uniform float uWaveAmp;
    uniform vec2 uWindVec;

    varying vec3 vWorldPos;
    varying vec4 vLightPos;

    void main() {
      vec3 p = aPos;
      float d1 = dot(p.xz, uWindVec) * 0.9 + uTime * (1.4 + uWaveAmp * 6.0);
      float d2 = dot(p.xz, vec2(-uWindVec.y, uWindVec.x)) * 1.4 - uTime * 1.1;
      p.y += (sin(d1) * 0.65 + cos(d2) * 0.35) * uWaveAmp;
      vWorldPos = p;
      vLightPos = uLightVP * vec4(p, 1.0);
      gl_Position = uVP * vec4(p, 1.0);
    }
  `;

  const WATER_FS = SHADER_HEADER + DEPTH_PACK_GLSL + `
    varying vec3 vWorldPos;
    varying vec4 vLightPos;

    uniform sampler2D uShadowMap;
    uniform vec3 uCamPos;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uSkyHorizon;
    uniform vec3 uWaterDeep;
    uniform vec3 uWaterShallow;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uTime;
    uniform float uWaveAmp;
    uniform vec2 uWindVec;
    uniform float uRain;
    uniform float uNight;
    uniform float uLightning;
    uniform float uShadowStrength;
    uniform vec4 uBoatWake0;
    uniform vec4 uBoatWake1;
    uniform vec4 uBoatWake2;

    float sampleShadow(vec4 lp) {
      vec3 proj = lp.xyz / lp.w * 0.5 + 0.5;
      if (proj.x < 0.01 || proj.x > 0.99 || proj.y < 0.01 || proj.y > 0.99 || proj.z > 0.999) return 1.0;
      float sum = 0.0;
      float texel = 1.0 / 1024.0;
      for (int x = -1; x <= 1; x++) {
        for (int y = -1; y <= 1; y++) {
          float d = unpackDepth(texture2D(uShadowMap, proj.xy + vec2(float(x), float(y)) * texel * 1.6));
          sum += (proj.z - 0.002 <= d) ? 1.0 : 0.0;
        }
      }
      return mix(1.0, sum / 9.0, uShadowStrength * 0.72);
    }

    float wakeMask(vec2 p, vec4 bw) {
      vec2 d = p - bw.xy;
      float along = dot(d, bw.zw);
      float perp = abs(dot(d, vec2(-bw.w, bw.z)));
      if (along > 0.1 || along < -2.6) return 0.0;
      float spread = 0.14 + (-along) * 0.24;
      float edge = smoothstep(spread, spread * 0.15, perp);
      float fade = smoothstep(-2.6, -0.15, along);
      return edge * fade * 0.42;
    }

    void main() {
      vec2 p = vWorldPos.xz;
      float t = uTime;
      float chop = 0.045 + uWaveAmp * 0.85;

      float w1 = sin(dot(p, uWindVec) * 2.2 + t * 2.4) * cos(p.x * 1.1 - t * 1.3);
      float w2 = cos(dot(p, vec2(-uWindVec.y, uWindVec.x)) * 3.1 - t * 1.9 + p.y * 0.7);
      float w3 = sin((p.x + p.y) * 5.2 + t * 3.2) * 0.45;
      vec3 N = normalize(vec3((w1 + w3) * chop, 1.0, (w2 - w3) * chop));

      float rainSparkle = 0.0;
      if (uRain > 0.05) {
        vec2 rp = p * 2.6;
        vec2 id = floor(rp);
        vec2 f = fract(rp) - 0.5;
        float ph = fract(t * 1.8 + sin(dot(id, vec2(12.9898, 78.233))) * 43758.54);
        float ring = abs(length(f) - ph * 0.46);
        rainSparkle = smoothstep(0.05, 0.0, ring) * (1.0 - ph) * uRain * 0.28;
      }

      vec3 V = normalize(uCamPos - vWorldPos);
      vec3 L = normalize(uSunDir);
      float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);

      float channel = smoothstep(14.0, 2.0, abs(p.y));
      vec3 waterBase = mix(uWaterDeep, uWaterShallow, channel * 0.75);

      float sh = sampleShadow(vLightPos);
      vec3 col = mix(waterBase * mix(0.68, 1.0, sh), uSkyHorizon * 0.94, clamp(fresnel * 0.46 + 0.08, 0.0, 0.60));

      vec3 H = normalize(L + V);
      float spec = pow(max(dot(N, H), 0.0), 110.0) * sh;
      col += uSunColor * spec * (0.48 - uRain * 0.25);

      if (uNight > 0.04) {
        float hkDist = exp(-abs(p.y - 4.0) * 0.42);
        float klnDist = exp(-abs(p.y + 4.8) * 0.45);
        float shimmer = 0.5 + 0.5 * sin(p.x * 3.4 + N.x * 16.0 + t * 2.6);
        float shimmer2 = 0.5 + 0.5 * cos(p.x * 5.8 - N.z * 14.0 - t * 2.1);
        vec3 cityRef = mix(vec3(0.95, 0.72, 0.35), vec3(0.32, 0.80, 1.0), shimmer2);
        col += cityRef * (hkDist + klnDist * 0.85) * shimmer * uNight * 0.36;
      }

      float shore = smoothstep(0.45, 0.0, abs(p.y - 4.1)) + smoothstep(0.45, 0.0, abs(p.y + 5.0));
      float wake = wakeMask(p, uBoatWake0) + wakeMask(p, uBoatWake1) + wakeMask(p, uBoatWake2);
      col = mix(col, vec3(0.86, 0.93, 0.97), clamp(shore * 0.14 + wake + rainSparkle, 0.0, 0.65));

      col += vec3(0.45, 0.65, 0.95) * uLightning * 0.38;

      float dist = length(uCamPos - vWorldPos);
      float fogF = 1.0 - exp(-pow(dist * uFogDensity, 1.65));
      col = mix(col, uFogColor, clamp(fogF, 0.0, 0.96));

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const FX_VS = `
    attribute vec3 aPos;
    attribute vec4 aCol;
    uniform mat4 uVP;
    varying vec4 vCol;
    void main() {
      vCol = aCol;
      gl_Position = uVP * vec4(aPos, 1.0);
    }
  `;
  const FX_FS = SHADER_HEADER + `
    varying vec4 vCol;
    void main() {
      gl_FragColor = vCol;
    }
  `;

  // =========================================================================
  // 9. WEBGL RENDERER & INTERACTIVE CAMERA CONTROLLER
  // =========================================================================
  const canvas = document.getElementById('gl-canvas');
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' })
          || canvas.getContext('webgl', { antialias: true, alpha: false });

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader error:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }
  function createProgram(vsSrc, fsSrc) {
    const p = gl.createProgram();
    gl.attachShader(p, compileShader(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(p, compileShader(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(p));
      return null;
    }
    return p;
  }

  let cam = {
    yaw: 2.66, pitch: 0.41, dist: 22.8, target: [0.0, 1.8, 1.6],
    tYaw: 2.66, tPitch: 0.41, tDist: 22.8, tTarget: [0.0, 1.8, 1.6]
  };

  const CAM_PRESETS = {
    panorama: { yaw: 2.66, pitch: 0.41, dist: 22.8, target: [0.0, 1.8, 1.6] },
    peak:     { yaw: 0.34, pitch: 0.54, dist: 23.5, target: [-0.8, 1.6, 1.4] },
    harbour:  { yaw: 2.46, pitch: 0.17, dist: 12.6, target: [-1.2, 1.4, 2.0] }
  };

  function setCameraPreset(name) {
    const p = CAM_PRESETS[name] || CAM_PRESETS.panorama;
    cam.tYaw = p.yaw;
    cam.tPitch = p.pitch;
    cam.tDist = p.dist;
    cam.tTarget = [...p.target];
    document.querySelectorAll('.cam-btn').forEach(b => b.classList.toggle('active', b.dataset.cam === name));
  }

  // Orbit / Zoom / Touch Controls
  let dragging = false, rightDrag = false, lastX = 0, lastY = 0, pinchDist = 0;
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    rightDrag = e.button === 2;
    lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    if (rightDrag) {
      const panScale = cam.tDist * 0.0016;
      cam.tTarget[0] = clamp(cam.tTarget[0] - (Math.cos(cam.yaw) * dx) * panScale, -10, 10);
      cam.tTarget[2] = clamp(cam.tTarget[2] - (Math.sin(cam.yaw) * dx) * panScale, -8, 10);
    } else {
      cam.tYaw -= dx * 0.0062;
      cam.tPitch = clamp(cam.tPitch + dy * 0.0052, 0.11, 1.28);
    }
  });
  canvas.addEventListener('pointerup', () => { dragging = false; rightDrag = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    cam.tDist = clamp(cam.tDist * (1 + Math.sign(e.deltaY) * 0.085), 7.5, 34.0);
  }, { passive: false });
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    }
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2) {
      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      if (pinchDist > 0) cam.tDist = clamp(cam.tDist * (pinchDist / d), 7.5, 34.0);
      pinchDist = d;
    }
  }, { passive: true });

  if (gl) {
    const shadowProg = createProgram(SHADOW_VS, SHADOW_FS);
    const skyProg = createProgram(SKY_VS, SKY_FS);
    const sceneProg = createProgram(SCENE_VS, SCENE_FS);
    const waterProg = createProgram(WATER_VS, WATER_FS);
    const fxProg = createProgram(FX_VS, FX_FS);

    const SHADOW_SIZE = 1024;
    const shadowTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, shadowTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SHADOW_SIZE, SHADOW_SIZE, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const shadowRB = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, shadowRB);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, SHADOW_SIZE, SHADOW_SIZE);

    const shadowFBO = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFBO);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, shadowTex, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, shadowRB);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    function uploadGeo(builder) {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, builder.toFloat32(), gl.STATIC_DRAW);
      return { buf, count: builder.vertexCount() };
    }

    const staticCity = uploadGeo(buildVictoriaHarbourStatic());
    const starFerryMesh = uploadGeo(buildStarFerryMesh());
    const aquaLunaMesh = uploadGeo(buildAquaLunaMesh());
    const harbourBoatMesh = uploadGeo(buildHarbourBoatMesh([0.16, 0.56, 0.78]));
    const bargeMesh = uploadGeo(buildBargeMesh());
    const cloudMesh = uploadGeo(buildCloudMesh());
    const wheelMesh = uploadGeo(buildWheelMesh());

    const waterVerts = buildWaterMesh();
    const waterBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, waterBuf);
    gl.bufferData(gl.ARRAY_BUFFER, waterVerts, gl.STATIC_DRAW);
    const waterCount = waterVerts.length / 3;

    const skyBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const fxBuf = gl.createBuffer();

    const crng = mulberry32(987654);
    const clouds = [];
    for (let i = 0; i < 34; i++) {
      clouds.push({
        x: (crng() - 0.5) * 44,
        y: 8.6 + crng() * 5.2,
        z: (crng() - 0.5) * 34,
        sx: 1.5 + crng() * 2.6,
        sy: 0.9 + crng() * 1.1,
        sz: 1.3 + crng() * 2.1,
        rotY: crng() * Math.PI * 2,
        speedMul: 0.7 + crng() * 0.65,
        threshold: i / 34
      });
    }

    const MAX_RAIN = 1400;
    const raindrops = [];
    for (let i = 0; i < MAX_RAIN; i++) {
      raindrops.push({
        x: (crng() - 0.5) * 36,
        y: crng() * 18,
        z: (crng() - 0.5) * 28,
        spd: 12 + crng() * 9,
        len: 0.55 + crng() * 0.45
      });
    }

    const windStreaks = [];
    for (let i = 0; i < 45; i++) {
      windStreaks.push({
        x: (crng() - 0.5) * 34,
        y: 0.6 + crng() * 6.5,
        z: (crng() - 0.5) * 16,
        spd: 3.5 + crng() * 4.5,
        len: 1.8 + crng() * 2.4
      });
    }

    let lightningFlash = 0;
    let lightningTimer = 2.0;
    let lightningBoltVerts = [];

    const vessels = [
      { mesh: starFerryMesh, type: 'ferry', phase: 0.0, speed: 0.062, x0: -1.6, z0: 2.75, x1: -4.2, z1: -3.7, scale: 1.05, wake: [0,0,0,1] },
      { mesh: starFerryMesh, type: 'ferry', phase: 0.52, speed: 0.058, x0: -4.0, z0: -3.7, x1: -1.35, z1: 2.75, scale: 1.05, wake: [0,0,0,1] },
      { mesh: aquaLunaMesh, type: 'loop', phase: 0.2, speed: 0.14, cx: 0.8, cz: -0.5, rx: 4.8, rz: 1.9, scale: 1.12, wake: [0,0,0,1] },
      { mesh: harbourBoatMesh, type: 'channel', phase: 0.1, speed: 0.048, z: 0.55, xMin: -13.5, xMax: 13.5, dir: 1, scale: 1.0, wake: [0,0,0,1] },
      { mesh: bargeMesh, type: 'channel', phase: 0.68, speed: 0.032, z: -2.15, xMin: -14.0, xMax: 14.0, dir: -1, scale: 0.96, wake: [0,0,0,1] }
    ];

    const locShadow = {
      aPos: gl.getAttribLocation(shadowProg, 'aPos'),
      uLightVP: gl.getUniformLocation(shadowProg, 'uLightVP'),
      uModel: gl.getUniformLocation(shadowProg, 'uModel')
    };
    const locSky = {
      aPos: gl.getAttribLocation(skyProg, 'aPos'),
      uInvVP: gl.getUniformLocation(skyProg, 'uInvVP'),
      uCamPos: gl.getUniformLocation(skyProg, 'uCamPos'),
      uSunDir: gl.getUniformLocation(skyProg, 'uSunDir'),
      uSkyZenith: gl.getUniformLocation(skyProg, 'uSkyZenith'),
      uSkyHorizon: gl.getUniformLocation(skyProg, 'uSkyHorizon'),
      uSunGlowCol: gl.getUniformLocation(skyProg, 'uSunGlowCol'),
      uNight: gl.getUniformLocation(skyProg, 'uNight'),
      uCloudFactor: gl.getUniformLocation(skyProg, 'uCloudFactor'),
      uLightning: gl.getUniformLocation(skyProg, 'uLightning'),
      uTime: gl.getUniformLocation(skyProg, 'uTime')
    };
    const locScene = {
      aPos: gl.getAttribLocation(sceneProg, 'aPos'),
      aNorm: gl.getAttribLocation(sceneProg, 'aNorm'),
      aCol: gl.getAttribLocation(sceneProg, 'aCol'),
      aMeta: gl.getAttribLocation(sceneProg, 'aMeta'),
      uVP: gl.getUniformLocation(sceneProg, 'uVP'),
      uModel: gl.getUniformLocation(sceneProg, 'uModel'),
      uLightVP: gl.getUniformLocation(sceneProg, 'uLightVP'),
      uShadowMap: gl.getUniformLocation(sceneProg, 'uShadowMap'),
      uCamPos: gl.getUniformLocation(sceneProg, 'uCamPos'),
      uSunDir: gl.getUniformLocation(sceneProg, 'uSunDir'),
      uSunColor: gl.getUniformLocation(sceneProg, 'uSunColor'),
      uAmbientSky: gl.getUniformLocation(sceneProg, 'uAmbientSky'),
      uAmbientGround: gl.getUniformLocation(sceneProg, 'uAmbientGround'),
      uFogColor: gl.getUniformLocation(sceneProg, 'uFogColor'),
      uFogDensity: gl.getUniformLocation(sceneProg, 'uFogDensity'),
      uNight: gl.getUniformLocation(sceneProg, 'uNight'),
      uLightning: gl.getUniformLocation(sceneProg, 'uLightning'),
      uCloudTint: gl.getUniformLocation(sceneProg, 'uCloudTint'),
      uCloudAlpha: gl.getUniformLocation(sceneProg, 'uCloudAlpha'),
      uShadowStrength: gl.getUniformLocation(sceneProg, 'uShadowStrength')
    };
    const locWater = {
      aPos: gl.getAttribLocation(waterProg, 'aPos'),
      uVP: gl.getUniformLocation(waterProg, 'uVP'),
      uLightVP: gl.getUniformLocation(waterProg, 'uLightVP'),
      uShadowMap: gl.getUniformLocation(waterProg, 'uShadowMap'),
      uCamPos: gl.getUniformLocation(waterProg, 'uCamPos'),
      uSunDir: gl.getUniformLocation(waterProg, 'uSunDir'),
      uSunColor: gl.getUniformLocation(waterProg, 'uSunColor'),
      uSkyHorizon: gl.getUniformLocation(waterProg, 'uSkyHorizon'),
      uWaterDeep: gl.getUniformLocation(waterProg, 'uWaterDeep'),
      uWaterShallow: gl.getUniformLocation(waterProg, 'uWaterShallow'),
      uFogColor: gl.getUniformLocation(waterProg, 'uFogColor'),
      uFogDensity: gl.getUniformLocation(waterProg, 'uFogDensity'),
      uTime: gl.getUniformLocation(waterProg, 'uTime'),
      uWaveAmp: gl.getUniformLocation(waterProg, 'uWaveAmp'),
      uWindVec: gl.getUniformLocation(waterProg, 'uWindVec'),
      uRain: gl.getUniformLocation(waterProg, 'uRain'),
      uNight: gl.getUniformLocation(waterProg, 'uNight'),
      uLightning: gl.getUniformLocation(waterProg, 'uLightning'),
      uShadowStrength: gl.getUniformLocation(waterProg, 'uShadowStrength'),
      uBoatWake0: gl.getUniformLocation(waterProg, 'uBoatWake0'),
      uBoatWake1: gl.getUniformLocation(waterProg, 'uBoatWake1'),
      uBoatWake2: gl.getUniformLocation(waterProg, 'uBoatWake2')
    };
    const locFx = {
      aPos: gl.getAttribLocation(fxProg, 'aPos'),
      aCol: gl.getAttribLocation(fxProg, 'aCol'),
      uVP: gl.getUniformLocation(fxProg, 'uVP')
    };

    function bindSceneGeo(mesh, progType) {
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
      const stride = 13 * 4;
      if (progType === 'shadow') {
        gl.enableVertexAttribArray(locShadow.aPos);
        gl.vertexAttribPointer(locShadow.aPos, 3, gl.FLOAT, false, stride, 0);
      } else {
        gl.enableVertexAttribArray(locScene.aPos);
        gl.vertexAttribPointer(locScene.aPos, 3, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(locScene.aNorm);
        gl.vertexAttribPointer(locScene.aNorm, 3, gl.FLOAT, false, stride, 3 * 4);
        gl.enableVertexAttribArray(locScene.aCol);
        gl.vertexAttribPointer(locScene.aCol, 3, gl.FLOAT, false, stride, 6 * 4);
        gl.enableVertexAttribArray(locScene.aMeta);
        gl.vertexAttribPointer(locScene.aMeta, 4, gl.FLOAT, false, stride, 9 * 4);
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
      }
    }
    resize();
    window.addEventListener('resize', resize);

    const matProj = M4.create(), matView = M4.create(), matVP = M4.create(), matInvVP = M4.create();
    const matLightProj = M4.create(), matLightView = M4.create(), matLightVP = M4.create();
    const matModel = M4.create(), matIdentity = M4.identity(M4.create());

    let lastTime = performance.now();

    function getTodTargets(tod) {
      if (tod === 'dawn')   return { elev: 0.24, azim: 1.55, night: 0.16, sunset: 0.72 };
      if (tod === 'sunset') return { elev: 0.19, azim: -1.15, night: 0.22, sunset: 1.0 };
      if (tod === 'night')  return { elev: 0.48, azim: 2.1, night: 1.0, sunset: 0.0 };
      return { elev: 0.62, azim: 1.95, night: 0.0, sunset: 0.0 };
    }

    function computeVesselTransform(v, time, waveAmp) {
      let x = 0, z = 0, heading = 0;
      if (v.type === 'ferry') {
        const cyc = (time * v.speed + v.phase) % 2.0;
        const fwd = cyc < 1.0;
        const u = fwd ? cyc : (2.0 - cyc);
        const s = u * u * (3 - 2 * u);
        x = lerp(v.x0, v.x1, s) + Math.sin(u * Math.PI) * (fwd ? 0.55 : -0.55);
        z = lerp(v.z0, v.z1, s);
        const dx = (v.x1 - v.x0) * (fwd ? 1 : -1);
        const dz = (v.z1 - v.z0) * (fwd ? 1 : -1);
        heading = Math.atan2(dx, dz);
      } else if (v.type === 'loop') {
        const a = time * v.speed + v.phase * Math.PI * 2;
        x = v.cx + Math.cos(a) * v.rx;
        z = v.cz + Math.sin(a) * v.rz;
        const dx = -Math.sin(a) * v.rx;
        const dz = Math.cos(a) * v.rz;
        heading = Math.atan2(dx, dz);
      } else {
        const u = ((time * v.speed + v.phase) % 1.0);
        x = v.dir > 0 ? lerp(v.xMin, v.xMax, u) : lerp(v.xMax, v.xMin, u);
        z = v.z + Math.sin(x * 0.22) * 0.35;
        heading = v.dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      }
      const bobY = Math.sin(time * 2.2 + v.phase * 10) * (0.02 + waveAmp * 0.55);
      const roll = Math.sin(time * 2.6 + v.phase * 8) * (0.025 + waveAmp * 0.55);
      const pitch = Math.cos(time * 1.9 + v.phase * 6) * (0.018 + waveAmp * 0.35);
      v.wake = [x, z, Math.sin(heading), Math.cos(heading)];
      return { x, y: bobY, z, heading, roll, pitch, scale: v.scale };
    }

    function spawnLightningBolt() {
      const bx = (Math.random() - 0.5) * 18;
      const bz = (Math.random() - 0.5) * 12;
      const pts = [[bx, 11.5, bz]];
      let cx = bx, cy = 11.5, cz = bz;
      for (let i = 0; i < 8; i++) {
        cy -= 1.35;
        cx += (Math.random() - 0.5) * 1.4;
        cz += (Math.random() - 0.5) * 1.2;
        pts.push([cx, Math.max(0.2, cy), cz]);
      }
      lightningBoltVerts = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        lightningBoltVerts.push(a[0], a[1], a[2], 0.92, 0.97, 1.0, 0.95);
        lightningBoltVerts.push(b[0], b[1], b[2], 0.72, 0.88, 1.0, 0.95);
        if (i === 2 || i === 4) {
          const br = [b[0] + (Math.random() - 0.5) * 2.2, b[1] - 1.5, b[2] + (Math.random() - 0.5) * 1.8];
          lightningBoltVerts.push(b[0], b[1], b[2], 0.8, 0.92, 1.0, 0.75);
          lightningBoltVerts.push(br[0], br[1], br[2], 0.6, 0.8, 1.0, 0.25);
        }
      }
    }

    function frame(now) {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      const t = now * 0.001;

      const sp = 1 - Math.exp(-dt * 3.2);
      const todT = getTodTargets(state.targetWx.tod);
      state.wx.cloud = lerp(state.wx.cloud, state.targetWx.cloud, sp);
      state.wx.wind = lerp(state.wx.wind, state.targetWx.wind, sp);
      state.wx.windDeg = lerp(state.wx.windDeg, state.targetWx.windDeg, sp);
      state.wx.rain = lerp(state.wx.rain, state.targetWx.rain, sp);
      state.wx.fog = lerp(state.wx.fog, state.targetWx.fog, sp);
      state.wx.lightning = lerp(state.wx.lightning, state.targetWx.lightning, sp);
      state.wx.sunElev = lerp(state.wx.sunElev, todT.elev, sp);
      state.wx.sunAzim = lerp(state.wx.sunAzim, todT.azim, sp);
      state.wx.night = lerp(state.wx.night, todT.night, sp);
      state.wx.sunset = lerp(state.wx.sunset, todT.sunset, sp);

      if (state.wx.lightning > 0.15) {
        lightningTimer -= dt;
        if (lightningTimer <= 0) {
          lightningFlash = 0.75 + Math.random() * 0.45;
          spawnLightningBolt();
          lightningTimer = (1.6 + Math.random() * 3.8) / Math.max(0.35, state.wx.lightning);
        }
      }
      lightningFlash = Math.max(0, lightningFlash - dt * 3.8);

      if (state.autoOrbit && !dragging) cam.tYaw += dt * 0.11;
      const csp = 1 - Math.exp(-dt * 6.5);
      cam.yaw = lerp(cam.yaw, cam.tYaw, csp);
      cam.pitch = lerp(cam.pitch, cam.tPitch, csp);
      cam.dist = lerp(cam.dist, cam.tDist, csp);
      for (let i = 0; i < 3; i++) cam.target[i] = lerp(cam.target[i], cam.tTarget[i], csp);

      const camPos = [
        cam.target[0] + Math.cos(cam.pitch) * Math.sin(cam.yaw) * cam.dist,
        cam.target[1] + Math.sin(cam.pitch) * cam.dist,
        cam.target[2] + Math.cos(cam.pitch) * Math.cos(cam.yaw) * cam.dist
      ];

      const aspect = canvas.width / Math.max(1, canvas.height);
      M4.perspective(matProj, 0.74, aspect, 0.4, 150.0);
      M4.lookAt(matView, camPos, cam.target, [0, 1, 0]);
      M4.multiply(matVP, matProj, matView);
      M4.invert(matInvVP, matVP);

      const cloudF = state.wx.cloud / 100;
      const rainF = state.wx.rain / 100;
      const fogF = state.wx.fog / 100;
      const stormF = clamp(rainF * 0.7 + Math.max(0, cloudF - 0.55) * 0.9, 0, 1);
      const nightF = state.wx.night;
      const sunsetF = state.wx.sunset;

      let skyZenith = lerpColor([0.24, 0.45, 0.62], [0.18, 0.25, 0.33], stormF);
      let skyHorizon = lerpColor([0.52, 0.66, 0.74], [0.38, 0.46, 0.53], stormF);
      let sunCol = lerpColor([1.0, 0.96, 0.90], [0.52, 0.60, 0.68], stormF);
      let sunGlow = lerpColor([1.0, 0.91, 0.76], [0.58, 0.66, 0.74], stormF);
      let ambSky = lerpColor([0.46, 0.57, 0.66], [0.34, 0.41, 0.48], stormF);
      let ambGnd = lerpColor([0.25, 0.32, 0.38], [0.18, 0.23, 0.28], stormF);
      let waterDeep = lerpColor([0.16, 0.33, 0.41], [0.11, 0.21, 0.27], stormF);
      let waterShallow = lerpColor([0.28, 0.48, 0.55], [0.20, 0.32, 0.38], stormF);
      let cloudTint = lerpColor([0.92, 0.95, 0.98], [0.46, 0.52, 0.59], stormF);

      if (sunsetF > 0.01) {
        skyZenith = lerpColor(skyZenith, [0.20, 0.27, 0.46], sunsetF);
        skyHorizon = lerpColor(skyHorizon, [0.92, 0.56, 0.38], sunsetF * (1 - stormF * 0.55));
        sunCol = lerpColor(sunCol, [1.0, 0.64, 0.36], sunsetF);
        sunGlow = lerpColor(sunGlow, [1.0, 0.56, 0.28], sunsetF);
        ambSky = lerpColor(ambSky, [0.55, 0.42, 0.48], sunsetF);
        waterDeep = lerpColor(waterDeep, [0.16, 0.24, 0.38], sunsetF);
        waterShallow = lerpColor(waterShallow, [0.44, 0.42, 0.50], sunsetF);
        cloudTint = lerpColor(cloudTint, [0.98, 0.72, 0.56], sunsetF * (1 - stormF * 0.5));
      }
      if (nightF > 0.01) {
        skyZenith = lerpColor(skyZenith, [0.03, 0.06, 0.13], nightF);
        skyHorizon = lerpColor(skyHorizon, [0.09, 0.16, 0.26], nightF);
        sunCol = lerpColor(sunCol, [0.34, 0.46, 0.66], nightF);
        sunGlow = lerpColor(sunGlow, [0.22, 0.32, 0.48], nightF);
        ambSky = lerpColor(ambSky, [0.15, 0.23, 0.35], nightF);
        ambGnd = lerpColor(ambGnd, [0.09, 0.13, 0.20], nightF);
        waterDeep = lerpColor(waterDeep, [0.04, 0.10, 0.18], nightF);
        waterShallow = lerpColor(waterShallow, [0.08, 0.18, 0.28], nightF);
        cloudTint = lerpColor(cloudTint, [0.20, 0.26, 0.36], nightF);
      }

      const fogCol = lerpColor(skyHorizon, [0.70, 0.77, 0.81], fogF * 0.45 * (1 - nightF));
      const fogDensity = 0.0085 + fogF * 0.034 + rainF * 0.012;
      const shadowStrength = (1 - stormF * 0.72) * (1 - nightF * 0.55) * (1 - fogF * 0.45);

      const sunDir = [
        Math.cos(state.wx.sunElev) * Math.sin(state.wx.sunAzim),
        Math.sin(state.wx.sunElev),
        Math.cos(state.wx.sunElev) * Math.cos(state.wx.sunAzim)
      ];

      const windRad = (state.wx.windDeg * Math.PI) / 180;
      const windVec = [-Math.sin(windRad), Math.cos(windRad)];
      const waveAmp = 0.015 + Math.pow(state.wx.wind / 10, 1.4) * 0.14;

      const lightPos = [sunDir[0] * 32, sunDir[1] * 32 + 4, sunDir[2] * 32];
      M4.ortho(matLightProj, -22, 22, -20, 20, 2.0, 82.0);
      M4.lookAt(matLightView, lightPos, [0, 0.5, 1.5], [0, 1, 0]);
      M4.multiply(matLightVP, matLightProj, matLightView);

      const vesselTfs = vessels.map(v => ({ v, tf: computeVesselTransform(v, t, waveAmp) }));

      // ---- PASS 1: REAL-TIME SHADOW MAP ----
      gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFBO);
      gl.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
      gl.clearColor(1, 1, 1, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      gl.useProgram(shadowProg);
      gl.uniformMatrix4fv(locShadow.uLightVP, false, matLightVP);

      gl.uniformMatrix4fv(locShadow.uModel, false, matIdentity);
      bindSceneGeo(staticCity, 'shadow');
      gl.drawArrays(gl.TRIANGLES, 0, staticCity.count);

      for (const { v, tf } of vesselTfs) {
        M4.trs(matModel, tf.x, tf.y, tf.z, tf.pitch, tf.heading, tf.roll, tf.scale, tf.scale, tf.scale);
        gl.uniformMatrix4fv(locShadow.uModel, false, matModel);
        bindSceneGeo(v.mesh, 'shadow');
        gl.drawArrays(gl.TRIANGLES, 0, v.mesh.count);
      }

      // ---- PASS 2: MAIN VIEWPORT ----
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(fogCol[0], fogCol[1], fogCol[2], 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // 2A. Sky Dome
      gl.disable(gl.DEPTH_TEST);
      gl.useProgram(skyProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf);
      gl.enableVertexAttribArray(locSky.aPos);
      gl.vertexAttribPointer(locSky.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(locSky.uInvVP, false, matInvVP);
      gl.uniform3fv(locSky.uCamPos, camPos);
      gl.uniform3fv(locSky.uSunDir, sunDir);
      gl.uniform3fv(locSky.uSkyZenith, skyZenith);
      gl.uniform3fv(locSky.uSkyHorizon, skyHorizon);
      gl.uniform3fv(locSky.uSunGlowCol, sunGlow);
      gl.uniform1f(locSky.uNight, nightF);
      gl.uniform1f(locSky.uCloudFactor, cloudF);
      gl.uniform1f(locSky.uLightning, lightningFlash);
      gl.uniform1f(locSky.uTime, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // 2B. Static Architecture, Mountains, Vessels & Rotating Wheel
      gl.enable(gl.DEPTH_TEST);
      gl.useProgram(sceneProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, shadowTex);
      gl.uniform1i(locScene.uShadowMap, 0);
      gl.uniformMatrix4fv(locScene.uVP, false, matVP);
      gl.uniformMatrix4fv(locScene.uLightVP, false, matLightVP);
      gl.uniform3fv(locScene.uCamPos, camPos);
      gl.uniform3fv(locScene.uSunDir, sunDir);
      gl.uniform3fv(locScene.uSunColor, sunCol);
      gl.uniform3fv(locScene.uAmbientSky, ambSky);
      gl.uniform3fv(locScene.uAmbientGround, ambGnd);
      gl.uniform3fv(locScene.uFogColor, fogCol);
      gl.uniform1f(locScene.uFogDensity, fogDensity);
      gl.uniform1f(locScene.uNight, nightF);
      gl.uniform1f(locScene.uLightning, lightningFlash);
      gl.uniform3fv(locScene.uCloudTint, cloudTint);
      gl.uniform1f(locScene.uCloudAlpha, 1.0);
      gl.uniform1f(locScene.uShadowStrength, shadowStrength);

      gl.uniformMatrix4fv(locScene.uModel, false, matIdentity);
      bindSceneGeo(staticCity, 'scene');
      gl.drawArrays(gl.TRIANGLES, 0, staticCity.count);

      M4.trs(matModel, -2.2, 1.32, 4.8, 0, 0, t * 0.28, 1, 1, 1);
      gl.uniformMatrix4fv(locScene.uModel, false, matModel);
      bindSceneGeo(wheelMesh, 'scene');
      gl.drawArrays(gl.TRIANGLES, 0, wheelMesh.count);

      for (const { v, tf } of vesselTfs) {
        M4.trs(matModel, tf.x, tf.y, tf.z, tf.pitch, tf.heading, tf.roll, tf.scale, tf.scale, tf.scale);
        gl.uniformMatrix4fv(locScene.uModel, false, matModel);
        bindSceneGeo(v.mesh, 'scene');
        gl.drawArrays(gl.TRIANGLES, 0, v.mesh.count);
      }

      // 2C. Victoria Harbour Animated Water
      gl.useProgram(waterProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, shadowTex);
      gl.uniform1i(locWater.uShadowMap, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, waterBuf);
      gl.enableVertexAttribArray(locWater.aPos);
      gl.vertexAttribPointer(locWater.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(locWater.uVP, false, matVP);
      gl.uniformMatrix4fv(locWater.uLightVP, false, matLightVP);
      gl.uniform3fv(locWater.uCamPos, camPos);
      gl.uniform3fv(locWater.uSunDir, sunDir);
      gl.uniform3fv(locWater.uSunColor, sunCol);
      gl.uniform3fv(locWater.uSkyHorizon, skyHorizon);
      gl.uniform3fv(locWater.uWaterDeep, waterDeep);
      gl.uniform3fv(locWater.uWaterShallow, waterShallow);
      gl.uniform3fv(locWater.uFogColor, fogCol);
      gl.uniform1f(locWater.uFogDensity, fogDensity);
      gl.uniform1f(locWater.uTime, t);
      gl.uniform1f(locWater.uWaveAmp, waveAmp);
      gl.uniform2fv(locWater.uWindVec, windVec);
      gl.uniform1f(locWater.uRain, rainF);
      gl.uniform1f(locWater.uNight, nightF);
      gl.uniform1f(locWater.uLightning, lightningFlash);
      gl.uniform1f(locWater.uShadowStrength, shadowStrength);
      gl.uniform4fv(locWater.uBoatWake0, vessels[0].wake);
      gl.uniform4fv(locWater.uBoatWake1, vessels[1].wake);
      gl.uniform4fv(locWater.uBoatWake2, vessels[2].wake);
      gl.drawArrays(gl.TRIANGLES, 0, waterCount);

      // 2D. 3D Drifting Low-Poly Cloud Deck
      if (cloudF > 0.04) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.useProgram(sceneProg);
        bindSceneGeo(cloudMesh, 'scene');
        const cloudDrift = (0.35 + state.wx.wind * 0.42) * dt;
        const altDrop = stormF * 2.1;
        for (let i = 0; i < clouds.length; i++) {
          const cl = clouds[i];
          cl.x += windVec[0] * cloudDrift * cl.speedMul;
          cl.z += windVec[1] * cloudDrift * cl.speedMul;
          if (cl.x > 24) cl.x -= 48; else if (cl.x < -24) cl.x += 48;
          if (cl.z > 19) cl.z -= 38; else if (cl.z < -19) cl.z += 38;
          const vis = clamp((cloudF - cl.threshold * 0.92) * 3.8, 0, 1);
          if (vis <= 0.02) continue;
          const sc = (0.6 + vis * 0.55) * (1 + stormF * 0.25);
          gl.uniform1f(locScene.uCloudAlpha, vis * lerp(0.74, 0.90, stormF));
          M4.trs(matModel, cl.x, cl.y - altDrop, cl.z, 0, cl.rotY, 0, cl.sx * sc, cl.sy * sc, cl.sz * sc);
          gl.uniformMatrix4fv(locScene.uModel, false, matModel);
          gl.drawArrays(gl.TRIANGLES, 0, cloudMesh.count);
        }
        gl.depthMask(true);
      }

      // 2E. Weather FX: Rain Streaks, Wind Flow Lines, Lightning Bolts & Night Symphony of Lights
      const fxLineData = [];
      if (rainF > 0.03) {
        const activeRain = Math.floor(MAX_RAIN * rainF);
        const slantX = windVec[0] * state.wx.wind * 0.14;
        const slantZ = windVec[1] * state.wx.wind * 0.14;
        const rAlpha = clamp(0.24 + rainF * 0.42, 0, 0.72);
        for (let i = 0; i < activeRain; i++) {
          const r = raindrops[i];
          r.y -= r.spd * dt * (0.8 + rainF * 0.5);
          r.x += slantX * r.spd * dt * 0.45;
          r.z += slantZ * r.spd * dt * 0.45;
          if (r.y < 0.0) {
            r.y = 14 + Math.random() * 5;
            r.x = (Math.random() - 0.5) * 34;
            r.z = (Math.random() - 0.5) * 26;
          }
          fxLineData.push(
            r.x, r.y, r.z, 0.76, 0.88, 0.98, rAlpha,
            r.x - slantX * r.len, r.y + r.len, r.z - slantZ * r.len, 0.76, 0.88, 0.98, 0.04
          );
        }
      }
      if (state.wx.wind >= 3.2) {
        const wAlpha = clamp((state.wx.wind - 3.2) / 6.5 * 0.36, 0, 0.42);
        for (let i = 0; i < windStreaks.length; i++) {
          const w = windStreaks[i];
          const spW = w.spd * (0.5 + state.wx.wind * 0.22);
          w.x += windVec[0] * spW * dt;
          w.z += windVec[1] * spW * dt;
          if (w.x > 18) w.x -= 36; else if (w.x < -18) w.x += 36;
          if (w.z > 10) w.z -= 20; else if (w.z < -10) w.z += 20;
          fxLineData.push(
            w.x, w.y, w.z, 0.85, 0.94, 1.0, wAlpha,
            w.x - windVec[0] * w.len, w.y, w.z - windVec[1] * w.len, 0.85, 0.94, 1.0, 0.0
          );
        }
      }
      if (lightningFlash > 0.12 && lightningBoltVerts.length > 0) {
        for (let i = 0; i < lightningBoltVerts.length; i += 7) {
          fxLineData.push(
            lightningBoltVerts[i], lightningBoltVerts[i + 1], lightningBoltVerts[i + 2],
            lightningBoltVerts[i + 3], lightningBoltVerts[i + 4], lightningBoltVerts[i + 5],
            lightningBoltVerts[i + 6] * lightningFlash
          );
        }
      }

      if (fxLineData.length > 0) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.useProgram(fxProg);
        gl.uniformMatrix4fv(locFx.uVP, false, matVP);
        gl.bindBuffer(gl.ARRAY_BUFFER, fxBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(fxLineData), gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(locFx.aPos);
        gl.vertexAttribPointer(locFx.aPos, 3, gl.FLOAT, false, 7 * 4, 0);
        gl.enableVertexAttribArray(locFx.aCol);
        gl.vertexAttribPointer(locFx.aCol, 4, gl.FLOAT, false, 7 * 4, 3 * 4);
        gl.drawArrays(gl.LINES, 0, fxLineData.length / 7);
        gl.depthMask(true);
      }

      if (nightF > 0.35 && state.lasersEnabled) {
        const beamSpecs = [
          { x: -4.6, y: 7.7, z: 5.9, col: [0.22, 0.78, 1.0], ph: 0.0 },
          { x: -0.35, y: 7.4, z: 7.9, col: [0.45, 0.86, 1.0], ph: 1.4 },
          { x: 4.85, y: 7.6, z: 7.1, col: [0.98, 0.74, 0.32], ph: 2.6 },
          { x: -10.2, y: 8.5, z: -7.2, col: [0.35, 0.90, 0.85], ph: 3.9 },
          { x: 0.55, y: 5.8, z: -6.1, col: [0.96, 0.58, 0.42], ph: 5.1 }
        ];
        const beamTri = [];
        const bAlpha = (nightF - 0.35) / 0.65 * 0.24;
        for (const b of beamSpecs) {
          const swayX = Math.sin(t * 0.55 + b.ph) * 4.8;
          const swayZ = Math.cos(t * 0.42 + b.ph) * 3.8;
          const topX = b.x + swayX, topY = b.y + 11.5, topZ = b.z + swayZ;
          const w = 0.72;
          beamTri.push(
            b.x, b.y, b.z, b.col[0], b.col[1], b.col[2], bAlpha,
            topX - w, topY, topZ, b.col[0], b.col[1], b.col[2], 0.0,
            topX + w, topY, topZ, b.col[0], b.col[1], b.col[2], 0.0,
            b.x, b.y, b.z, b.col[0], b.col[1], b.col[2], bAlpha,
            topX, topY, topZ - w, b.col[0], b.col[1], b.col[2], 0.0,
            topX, topY, topZ + w, b.col[0], b.col[1], b.col[2], 0.0
          );
        }
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.depthMask(false);
        gl.useProgram(fxProg);
        gl.uniformMatrix4fv(locFx.uVP, false, matVP);
        gl.bindBuffer(gl.ARRAY_BUFFER, fxBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(beamTri), gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(locFx.aPos);
        gl.vertexAttribPointer(locFx.aPos, 3, gl.FLOAT, false, 7 * 4, 0);
        gl.enableVertexAttribArray(locFx.aCol);
        gl.vertexAttribPointer(locFx.aCol, 4, gl.FLOAT, false, 7 * 4, 3 * 4);
        gl.drawArrays(gl.TRIANGLES, 0, beamTri.length / 7);
        gl.depthMask(true);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  // =========================================================================
  // 10. LIVE HKO API FETCH + GRACEFUL FALLBACK
  // =========================================================================
  async function syncLiveHKO() {
    const iconEl = document.getElementById('refresh-icon');
    iconEl.classList.add('spinning');
    try {
      const fetchJson = async (type, lang) => {
        const res = await fetch(`https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=${type}&lang=${lang}`, { cache: 'no-store' });
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      };
      const [rTc, fTc, flwTc, wTc, rEn, fEn, flwEn, wEn] = await Promise.all([
        fetchJson('rhrread', 'tc'), fetchJson('fnd', 'tc'), fetchJson('flw', 'tc'), fetchJson('warnsum', 'tc'),
        fetchJson('rhrread', 'en'), fetchJson('fnd', 'en'), fetchJson('flw', 'en'), fetchJson('warnsum', 'en')
      ]);
      hkoData.tc.rhrread = rTc; hkoData.tc.fnd = fTc; hkoData.tc.flw = flwTc; hkoData.tc.warnsum = wTc;
      hkoData.en.rhrread = rEn; hkoData.en.fnd = fEn; hkoData.en.flw = flwEn; hkoData.en.warnsum = wEn;
      document.getElementById('sync-dot').className = 'w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot';
    } catch (_) {
      // Offline or restricted network fallback: seamlessly retain embedded HKO snapshot
      document.getElementById('sync-dot').className = 'w-1.5 h-1.5 rounded-full bg-sky-400 live-dot';
    } finally {
      setTimeout(() => iconEl.classList.remove('spinning'), 450);
      renderUI();
    }
  }

  // =========================================================================
  // 11. UI RENDERING & INTERACTION BINDING
  // =========================================================================
  function formatHkoTime(iso, lang) {
    if (!iso) return "";
    const m = iso.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (!m) return iso;
    const mon = Number(m[2]), day = Number(m[3]), hh = m[4], mm = m[5];
    if (lang === 'en') {
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return `${months[mon - 1]} ${day}, ${hh}:${mm} HKT`;
    }
    return `${mon}月${day}日 ${hh}:${mm} HKT`;
  }

  function applySceneWeather(wx) {
    state.targetWx.cloud = clamp(wx.cloud, 0, 100);
    state.targetWx.wind = clamp(wx.wind, 0, 10);
    state.targetWx.windDeg = wx.windDeg !== undefined ? wx.windDeg : 90;
    state.targetWx.rain = clamp(wx.rain, 0, 100);
    state.targetWx.fog = clamp(wx.fog, 0, 100);
    state.targetWx.lightning = clamp(wx.lightning || 0, 0, 1);
    state.targetWx.tod = state.tod;

    document.getElementById('sl-cloud').value = Math.round(state.targetWx.cloud);
    document.getElementById('sl-cloud-val').textContent = `${Math.round(state.targetWx.cloud)}%`;
    document.getElementById('sl-wind').value = state.targetWx.wind;
    document.getElementById('sl-wind-val').textContent = `${Number(state.targetWx.wind).toFixed(1).replace(/\.0$/, '')} ${I18N[state.lang].forceUnit}`;
    document.getElementById('sl-rain').value = Math.round(state.targetWx.rain);
    document.getElementById('sl-rain-val').textContent = `${Math.round(state.targetWx.rain)}%`;
    document.getElementById('sl-fog').value = Math.round(state.targetWx.fog);
    document.getElementById('sl-fog-val').textContent = `${Math.round(state.targetWx.fog)}%`;
  }

  function renderUI() {
    const lang = state.lang;
    const tr = I18N[lang];
    const data = hkoData[lang];
    const rhr = data.rhrread;
    const fnd = data.fnd;
    const flw = data.flw;

    document.getElementById('app-title').textContent = tr.title;
    document.getElementById('app-subtitle').textContent = tr.subtitle;
    document.getElementById('update-time-text').textContent = tr.updatedPrefix + formatHkoTime(rhr.updateTime, lang);
    document.querySelector('[data-cam="panorama"]').textContent = tr.camPanorama;
    document.querySelector('[data-cam="peak"]').textContent = tr.camPeak;
    document.querySelector('[data-cam="harbour"]').textContent = tr.camHarbour;
    document.getElementById('lbl-regional').textContent = tr.regional;
    document.getElementById('lbl-lab').textContent = tr.lab;
    document.getElementById('btn-pure').textContent = tr.pure;
    document.getElementById('pure-exit-label').textContent = tr.pureExit;
    document.getElementById('btn-lang').textContent = tr.langToggle;
    document.getElementById('lbl-rh').textContent = tr.rh;
    document.getElementById('lbl-wind').textContent = tr.wind;
    document.getElementById('lbl-uv').textContent = tr.uv;
    document.getElementById('lbl-sea').textContent = tr.sea;
    document.getElementById('lbl-outlook').textContent = tr.outlookBtn;
    document.getElementById('regional-title').textContent = tr.regionalTitle;
    document.querySelector('[data-reg="all"]').textContent = tr.regAll;
    document.querySelector('[data-reg="hk"]').textContent = tr.regHK;
    document.querySelector('[data-reg="kln"]').textContent = tr.regKLN;
    document.querySelector('[data-reg="nt"]').textContent = tr.regNT;
    document.getElementById('fnd-title').textContent = tr.fndTitle;
    document.getElementById('tour-label').textContent = state.touring ? tr.tourStop : tr.tourPlay;
    document.getElementById('tour-icon').textContent = state.touring ? '⏸' : '▶';
    document.getElementById('fnd-source').textContent = tr.source;
    document.getElementById('lab-title').textContent = tr.labTitle;
    document.getElementById('lab-presets-lbl').textContent = tr.labPresets;
    document.getElementById('lab-time-lbl').textContent = tr.labTime;
    document.querySelector('[data-tod="dawn"]').textContent = tr.todDawn;
    document.querySelector('[data-tod="day"]').textContent = tr.todDay;
    document.querySelector('[data-tod="sunset"]').textContent = tr.todSunset;
    document.querySelector('[data-tod="night"]').textContent = tr.todNight;
    document.getElementById('sl-cloud-lbl').textContent = tr.slCloud;
    document.getElementById('sl-wind-lbl').textContent = tr.slWind;
    document.getElementById('sl-rain-lbl').textContent = tr.slRain;
    document.getElementById('sl-fog-lbl').textContent = tr.slFog;
    document.getElementById('lbl-lasers').textContent = tr.lasers;
    document.getElementById('lbl-orbit').textContent = tr.orbit;
    document.getElementById('cam-hint-text').textContent = tr.camHint;

    const presetGrid = document.getElementById('lab-presets-grid');
    presetGrid.innerHTML = LAB_PRESETS.map(p => {
      const act = state.labPresetId === p.id;
      return `<button data-preset="${p.id}" class="preset-btn pill-btn ${act ? 'active border-sky-400/70' : 'border-white/10'} border rounded-lg px-2 py-1.5 text-center truncate cursor-pointer">${lang === 'tc' ? p.tc : p.en}</button>`;
    }).join('');
    presetGrid.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => selectLabPreset(btn.dataset.preset));
    });

    const hkoStation = (rhr.temperature && rhr.temperature.data || []).find(s => /天文台|Observatory/i.test(s.place)) || { value: 25 };
    const rhVal = rhr.humidity && rhr.humidity.data && rhr.humidity.data[0] ? rhr.humidity.data[0].value : 72;
    const seaTempVal = fnd.seaTemp ? fnd.seaTemp.value : 24;
    const seaPlace = fnd.seaTemp ? fnd.seaTemp.place : tr.seaPlace;

    let uvStr = tr.uvNight;
    if (rhr.uvindex && rhr.uvindex.data && rhr.uvindex.data[0]) {
      const u = rhr.uvindex.data[0];
      uvStr = `${u.value} (${u.desc || ''})`;
    }

    const warnPill = document.getElementById('warning-pill');
    const warnText = document.getElementById('warning-text');

    if (state.labMode && state.labPresetId !== 'live') {
      const p = LAB_PRESETS.find(x => x.id === state.labPresetId) || LAB_PRESETS[1];
      document.getElementById('card-eyebrow').textContent = tr.labEyebrow + (lang === 'tc' ? p.tc : p.en);
      document.getElementById('main-temp').textContent = `${p.temp}°`;
      document.getElementById('main-icon').innerHTML = weatherSvg(p.type, 34);
      document.getElementById('main-cond').textContent = lang === 'tc' ? p.tc : p.en;
      document.getElementById('val-rh').textContent = `${p.rh}%`;
      document.getElementById('val-wind').textContent = lang === 'tc' ? p.windTextTc : p.windTextEn;
      document.getElementById('wind-arrow').style.transform = `rotate(${p.deg}deg)`;
      document.getElementById('val-uv').textContent = p.uv;
      document.getElementById('val-sea').textContent = `${seaTempVal}°C (${seaPlace})`;
      document.getElementById('main-desc').textContent = lang === 'tc'
        ? `目前正於「天氣特效室」即時模擬「${p.tc}」維港 3D 氣象景觀。可於右側微調雲量、風速、雨量及光影時段。`
        : `Simulating "${p.en}" over Victoria Harbour in real-time 3D. Adjust clouds, wind, rain and lighting in the Weather Lab.`;
      const wLabel = lang === 'tc' ? p.warnTc : p.warnEn;
      if (wLabel) {
        warnPill.classList.remove('hidden');
        warnText.textContent = wLabel;
      } else {
        warnPill.classList.add('hidden');
      }
      applySceneWeather({ cloud: p.cloud, wind: p.wind, windDeg: p.deg, rain: p.rain, fog: p.fog, lightning: p.lightning });
    } else if (state.selectedIndex === 0) {
      const ic = mapIconToMeta(rhr.icon && rhr.icon[0]);
      document.getElementById('card-eyebrow').textContent = tr.todayLive;
      document.getElementById('main-temp').textContent = `${hkoStation.value}°`;
      document.getElementById('main-icon').innerHTML = weatherSvg(ic.type, 34);
      document.getElementById('main-cond').textContent = lang === 'tc' ? ic.tc : ic.en;
      document.getElementById('val-rh').textContent = `${rhVal}%`;
      const w = data.wind || { dir: lang === 'tc' ? "東風" : "East", force: 2, deg: 90 };
      document.getElementById('val-wind').textContent = lang === 'tc' ? `${w.dir} ${w.force} 級` : `${w.dir} F${w.force}`;
      document.getElementById('wind-arrow').style.transform = `rotate(${w.deg}deg)`;
      document.getElementById('val-uv').textContent = uvStr;
      document.getElementById('val-sea').textContent = `${seaTempVal}°C (${seaPlace})`;
      document.getElementById('main-desc').textContent = flw.forecastDesc || fnd.generalSituation || "";

      const warns = data.warnsum ? Object.values(data.warnsum) : [];
      if (warns.length > 0 && warns[0].name) {
        warnPill.classList.remove('hidden');
        warnText.textContent = warns[0].name;
      } else {
        warnPill.classList.add('hidden');
      }
      applySceneWeather({ cloud: ic.cloud, wind: w.force, windDeg: w.deg, rain: ic.rain, fog: ic.fog, lightning: ic.lightning });
    } else {
      const day = fnd.weatherForecast[state.selectedIndex - 1];
      const ic = mapIconToMeta(day.ForecastIcon);
      const wParsed = parseWindFromText(day.forecastWind, lang);
      const mmdd = `${day.forecastDate.slice(4, 6)}/${day.forecastDate.slice(6, 8)}`;
      document.getElementById('card-eyebrow').textContent = `${tr.forecastEyebrow}${day.week} ${mmdd}`;
      document.getElementById('main-temp').textContent = `${day.forecastMaxtemp.value}°`;
      document.getElementById('main-icon').innerHTML = weatherSvg(ic.type, 34);
      document.getElementById('main-cond').textContent = lang === 'tc' ? ic.tc : ic.en;
      document.getElementById('val-rh').textContent = `${day.forecastMinrh.value}–${day.forecastMaxrh.value}%`;
      document.getElementById('val-wind').textContent = wParsed.short;
      document.getElementById('wind-arrow').style.transform = `rotate(${wParsed.deg}deg)`;
      document.getElementById('val-uv').textContent = `${lang === 'tc' ? '降雨概率' : 'Rain Prob'}: ${day.PSR || '-'}`;
      document.getElementById('val-sea').textContent = `${day.forecastMintemp.value}° – ${day.forecastMaxtemp.value}°C`;
      document.getElementById('main-desc').textContent = day.forecastWeather;
      warnPill.classList.add('hidden');
      applySceneWeather({ cloud: ic.cloud, wind: wParsed.force, windDeg: wParsed.deg, rain: ic.rain, fog: ic.fog, lightning: ic.lightning });
    }

    document.getElementById('val-situation').textContent = flw.generalSituation || fnd.generalSituation || "";
    document.getElementById('val-outlook').textContent = flw.outlook || "";

    renderRegionalDrawer();
    renderForecastStrip();
  }

  function renderRegionalDrawer() {
    const lang = state.lang;
    const temps = (hkoData[lang].rhrread.temperature && hkoData[lang].rhrread.temperature.data) || [];
    const filtered = temps.filter(st => {
      if (state.regionFilter === 'all') return true;
      if (state.regionFilter === 'hk') return HK_ISLAND_STATIONS.has(st.place);
      if (state.regionFilter === 'kln') return KOWLOON_STATIONS.has(st.place);
      return !HK_ISLAND_STATIONS.has(st.place) && !KOWLOON_STATIONS.has(st.place);
    });
    const grid = document.getElementById('regional-grid');
    grid.innerHTML = filtered.map(st => {
      const t = st.value;
      const badgeColor = t >= 28 ? 'text-amber-300' : (t <= 22 ? 'text-cyan-300' : 'text-sky-200');
      return `<div class="shrink-0 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-3 py-1.5 flex items-center gap-2 transition">
        <span class="text-xs text-slate-200 whitespace-nowrap">${st.place}</span>
        <span class="text-xs font-bold tabular ${badgeColor}">${t}°C</span>
      </div>`;
    }).join('');
  }

  function renderForecastStrip() {
    const lang = state.lang;
    const tr = I18N[lang];
    const data = hkoData[lang];
    const days = data.fnd.weatherForecast || [];
    const strip = document.getElementById('forecast-strip');

    let globalMin = 99, globalMax = -99;
    for (const d of days) {
      if (d.forecastMintemp.value < globalMin) globalMin = d.forecastMintemp.value;
      if (d.forecastMaxtemp.value > globalMax) globalMax = d.forecastMaxtemp.value;
    }
    globalMin = Math.min(globalMin, 18);
    globalMax = Math.max(globalMax, 30);
    const span = Math.max(1, globalMax - globalMin);

    const todayIcon = mapIconToMeta(data.rhrread.icon && data.rhrread.icon[0]);
    const todayTemps = (data.rhrread.temperature && data.rhrread.temperature.data || []).map(x => x.value);
    const tMin = todayTemps.length ? Math.min(...todayTemps) : 23;
    const tMax = todayTemps.length ? Math.max(...todayTemps) : 27;
    const todayDate = (data.rhrread.updateTime || "2026-12-03").slice(5, 10).replace('-', '/');
    const todayWind = data.wind ? (lang === 'tc' ? `${data.wind.dir} ${data.wind.force} 級` : `${data.wind.dir} F${data.wind.force}`) : "";

    const buildCard = (idx, title, mmdd, icMeta, minT, maxT, windShort) => {
      const act = !state.labMode && state.selectedIndex === idx;
      const leftPct = clamp(((minT - globalMin) / span) * 100, 0, 82);
      const widthPct = clamp(((maxT - minT) / span) * 100, 14, 100 - leftPct);
      return `<button data-day="${idx}" class="forecast-card ${act ? 'active' : ''} shrink-0 w-[124px] sm:w-[134px] rounded-xl px-2.5 py-2 text-left flex flex-col gap-1 cursor-pointer">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-white truncate">${title}</span>
          <span class="text-[11px] text-slate-400 tabular">${mmdd}</span>
        </div>
        <div class="flex items-center gap-1.5 my-0.5">
          <span class="shrink-0">${weatherSvg(icMeta.type, 24)}</span>
          <span class="text-xs text-slate-100 truncate font-medium">${lang === 'tc' ? icMeta.tc : icMeta.en}</span>
        </div>
        <div class="flex items-center gap-1.5 text-[11px] tabular">
          <span class="text-slate-300">${minT}°</span>
          <div class="flex-1 h-1.5 rounded-full bg-white/10 relative overflow-hidden">
            <div class="absolute top-0 bottom-0 rounded-full" style="left:${leftPct}%;width:${widthPct}%;background:linear-gradient(90deg,#38bdf8,#fbbf24);"></div>
          </div>
          <span class="font-semibold text-white">${maxT}°</span>
        </div>
        <div class="text-[11px] text-slate-400 truncate">${windShort}</div>
      </button>`;
    };

    let html = buildCard(0, tr.todayCard, todayDate, todayIcon, tMin, tMax, todayWind);
    days.forEach((d, i) => {
      const ic = mapIconToMeta(d.ForecastIcon);
      const mmdd = `${d.forecastDate.slice(4, 6)}/${d.forecastDate.slice(6, 8)}`;
      const wk = tr.weekShort[d.week] || d.week;
      const wShort = parseWindFromText(d.forecastWind, lang).short;
      html += buildCard(i + 1, wk, mmdd, ic, d.forecastMintemp.value, d.forecastMaxtemp.value, wShort);
    });
    strip.innerHTML = html;

    strip.querySelectorAll('.forecast-card').forEach(btn => {
      btn.addEventListener('click', () => {
        stopTour();
        state.labMode = false;
        state.labPresetId = 'live';
        state.selectedIndex = Number(btn.dataset.day);
        renderUI();
      });
    });
  }

  function selectLabPreset(presetId) {
    stopTour();
    state.labPresetId = presetId;
    state.labMode = (presetId !== 'live');
    if (!state.labMode) state.selectedIndex = 0;
    renderUI();
  }

  function stopTour() {
    state.touring = false;
    if (state.tourTimer) { clearInterval(state.tourTimer); state.tourTimer = null; }
  }

  function toggleTour() {
    if (state.touring) {
      stopTour();
      renderUI();
      return;
    }
    state.labMode = false;
    state.labPresetId = 'live';
    state.touring = true;
    const total = 1 + (hkoData[state.lang].fnd.weatherForecast || []).length;
    state.selectedIndex = (state.selectedIndex + 1) % total;
    renderUI();
    state.tourTimer = setInterval(() => {
      state.selectedIndex = (state.selectedIndex + 1) % total;
      renderUI();
      const activeCard = document.querySelector(`.forecast-card[data-day="${state.selectedIndex}"]`);
      if (activeCard) activeCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }, 3200);
  }

  // Event Listeners
  document.querySelectorAll('.cam-btn').forEach(btn => {
    btn.addEventListener('click', () => setCameraPreset(btn.dataset.cam));
  });

  document.getElementById('btn-refresh').addEventListener('click', syncLiveHKO);

  document.getElementById('btn-regional').addEventListener('click', () => {
    const dr = document.getElementById('regional-drawer');
    const open = dr.classList.contains('hidden');
    dr.classList.toggle('hidden', !open);
    dr.classList.toggle('flex', open);
    document.getElementById('btn-regional').classList.toggle('active', open);
  });
  document.getElementById('btn-regional-close').addEventListener('click', () => {
    const dr = document.getElementById('regional-drawer');
    dr.classList.add('hidden'); dr.classList.remove('flex');
    document.getElementById('btn-regional').classList.remove('active');
  });

  document.querySelectorAll('.reg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.regionFilter = btn.dataset.reg;
      document.querySelectorAll('.reg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderRegionalDrawer();
    });
  });

  document.getElementById('btn-lab').addEventListener('click', () => {
    const lp = document.getElementById('lab-panel');
    const open = lp.classList.contains('hidden');
    lp.classList.toggle('hidden', !open);
    lp.classList.toggle('flex', open);
    document.getElementById('btn-lab').classList.toggle('active', open);
  });
  document.getElementById('btn-lab-close').addEventListener('click', () => {
    const lp = document.getElementById('lab-panel');
    lp.classList.add('hidden'); lp.classList.remove('flex');
    document.getElementById('btn-lab').classList.remove('active');
  });

  document.getElementById('btn-pure').addEventListener('click', () => document.body.classList.add('pure-mode'));
  document.getElementById('pure-exit-btn').addEventListener('click', () => document.body.classList.remove('pure-mode'));

  document.getElementById('btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'tc' ? 'en' : 'tc';
    renderUI();
  });

  document.getElementById('btn-outlook-toggle').addEventListener('click', () => {
    const body = document.getElementById('outlook-body');
    const open = body.classList.contains('hidden');
    body.classList.toggle('hidden', !open);
    document.getElementById('outlook-caret').style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
  });

  document.getElementById('btn-tour').addEventListener('click', toggleTour);

  document.querySelectorAll('.tod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.tod = btn.dataset.tod;
      state.targetWx.tod = state.tod;
      document.querySelectorAll('.tod-btn').forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('sl-cloud').addEventListener('input', (e) => {
    state.targetWx.cloud = Number(e.target.value);
    document.getElementById('sl-cloud-val').textContent = `${e.target.value}%`;
  });
  document.getElementById('sl-wind').addEventListener('input', (e) => {
    state.targetWx.wind = Number(e.target.value);
    document.getElementById('sl-wind-val').textContent = `${e.target.value} ${I18N[state.lang].forceUnit}`;
  });
  document.getElementById('sl-rain').addEventListener('input', (e) => {
    state.targetWx.rain = Number(e.target.value);
    document.getElementById('sl-rain-val').textContent = `${e.target.value}%`;
  });
  document.getElementById('sl-fog').addEventListener('input', (e) => {
    state.targetWx.fog = Number(e.target.value);
    document.getElementById('sl-fog-val').textContent = `${e.target.value}%`;
  });
  document.getElementById('chk-lasers').addEventListener('change', (e) => { state.lasersEnabled = e.target.checked; });
  document.getElementById('chk-orbit').addEventListener('change', (e) => { state.autoOrbit = e.target.checked; });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.body.classList.remove('pure-mode');
  });

  // Initial Paint + Live HKO Sync (and periodic 10-min refresh)
  renderUI();
  syncLiveHKO();
  setInterval(syncLiveHKO, 10 * 60 * 1000);
})();
