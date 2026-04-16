<template>
  <div class="weather" v-if="weatherData.adCode.city && weatherData.weather.weather">
    <span>{{ weatherData.adCode.city }}&nbsp;</span>
    <span>{{ weatherData.weather.weather }}&nbsp;</span>
    <span>{{ weatherData.weather.temperature }}℃</span>
    <span class="sm-hidden">
      &nbsp;{{
        weatherData.weather.winddirection?.endsWith("风")
          ? weatherData.weather.winddirection
          : weatherData.weather.winddirection + "风"
      }}&nbsp;
    </span>
    <span class="sm-hidden">{{ weatherData.weather.windpower }}&nbsp;级</span>
  </div>
  <div class="weather" v-else>
    <!-- <span>天气数据获取失败</span> -->
  </div>
</template>

<script setup>
import { Error } from "@icon-park/vue-next";
import { getAdcode, getOtherWeather, getWeather } from "@/api";

const mainKey = import.meta.env.VITE_WEATHER_KEY;

const weatherData = reactive({
  adCode: {
    city: null,
    adcode: null,
  },
  weather: {
    weather: null,
    temperature: null,
    winddirection: null,
    windpower: null,
  },
});

const resetWeatherData = () => {
  weatherData.adCode = {
    city: null,
    adcode: null,
  };
  weatherData.weather = {
    weather: null,
    temperature: null,
    winddirection: null,
    windpower: null,
  };
};

const getTemperature = (min, max) => {
  const minNum = Number(min);
  const maxNum = Number(max);
  if (!Number.isFinite(minNum) || !Number.isFinite(maxNum)) {
    return null;
  }
  return Math.round((minNum + maxNum) / 2);
};

const normalizeFallbackWeather = (result) => {
  const data = result?.result;
  const condition = data?.condition;
  const city = data?.city?.City;
  if (!condition || !city) {
    throw new Error("备用天气接口返回格式异常");
  }

  return {
    city,
    weather: condition.day_weather,
    temperature: getTemperature(condition.min_degree, condition.max_degree),
    winddirection: condition.day_wind_direction,
    windpower: condition.day_wind_power,
  };
};

const normalizeAmapWeather = async () => {
  const adCode = await getAdcode(mainKey);
  if (adCode?.infocode !== "10000" || !adCode?.adcode) {
    throw new Error(adCode?.info || "地区查询失败");
  }

  const result = await getWeather(mainKey, adCode.adcode);
  const currentWeather = result?.lives?.[0];
  if (!currentWeather) {
    throw new Error("天气查询失败");
  }

  return {
    city: adCode.city,
    adcode: adCode.adcode,
    weather: currentWeather.weather,
    temperature: currentWeather.temperature,
    winddirection: currentWeather.winddirection,
    windpower: currentWeather.windpower,
  };
};

const applyWeatherData = (data) => {
  weatherData.adCode = {
    city: data.city || "未知地区",
    adcode: data.adcode || null,
  };
  weatherData.weather = {
    weather: data.weather || null,
    temperature: data.temperature ?? null,
    winddirection: data.winddirection || null,
    windpower: data.windpower || null,
  };
};

const onError = (message) => {
  ElMessage({
    message,
    icon: h(Error, {
      theme: "filled",
      fill: "#efefef",
    }),
  });
  console.error(message);
};

const getWeatherData = async () => {
  try {
    const data = mainKey
      ? await normalizeAmapWeather()
      : normalizeFallbackWeather(await getOtherWeather());
    applyWeatherData(data);
  } catch (error) {
    resetWeatherData();
    onError(error instanceof Error ? error.message : "天气信息获取失败");
  }
};

onMounted(() => {
  void getWeatherData();
});
</script>
