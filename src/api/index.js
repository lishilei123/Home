import fetchJsonp from "fetch-jsonp";

const fetchJson = async (url, errorMessage) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${errorMessage} (${res.status})`);
  }
  return res.json();
};

const normalizeTrack = (track, url) => {
  if (!url) {
    return null;
  }

  return {
    name: track.name || track.title,
    artist: track.artist || track.author,
    url,
    cover: track.cover || track.pic,
    lrc: track.lrc,
  };
};

export const getPlayerList = async (server, type, id) => {
  const songApi = import.meta.env.VITE_SONG_API;
  if (!songApi) {
    throw new Error("未配置音乐 API 地址");
  }
  if (!id) {
    throw new Error("未配置播放器歌单 ID");
  }

  const params = new URLSearchParams({
    server,
    type,
    id,
  });
  const data = await fetchJson(`${songApi}?${params.toString()}`, "播放器歌单加载失败");

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("歌单为空或返回格式不正确");
  }

  const firstTrackUrl = data[0]?.url;
  if (typeof firstTrackUrl !== "string") {
    throw new Error("歌单缺少可播放链接");
  }

  if (!firstTrackUrl.startsWith("@")) {
    const tracks = data
      .map((track) => normalizeTrack(track, track.url))
      .filter(Boolean);

    if (!tracks.length) {
      throw new Error("歌单中没有可播放的歌曲");
    }

    return tracks;
  }

  const [, , , jsonpUrl] = firstTrackUrl.split("@").slice(1);
  if (!jsonpUrl) {
    throw new Error("歌曲链接配置无效");
  }

  const jsonpData = await fetchJsonp(jsonpUrl).then((res) => res.json());
  const sipList = jsonpData?.req_0?.data?.sip;
  const urlInfoList = jsonpData?.req_0?.data?.midurlinfo;

  if (!Array.isArray(sipList) || !Array.isArray(urlInfoList)) {
    throw new Error("歌曲链接解析失败");
  }

  const domain = (sipList.find((item) => typeof item === "string" && !item.startsWith("http://ws")) ||
    sipList[0])?.replace("http://", "https://");

  if (!domain) {
    throw new Error("歌曲资源域名解析失败");
  }

  const tracks = data
    .map((track, index) => normalizeTrack(track, `${domain}${urlInfoList[index]?.purl || ""}`))
    .filter(Boolean);

  if (!tracks.length) {
    throw new Error("歌单中没有可播放的歌曲");
  }

  return tracks;
};

export const getHitokoto = async () => {
  return fetchJson("https://v1.hitokoto.cn", "一言加载失败");
};

export const getAdcode = async (key) => {
  return fetchJson(`https://restapi.amap.com/v3/ip?key=${key}`, "地区信息加载失败");
};

export const getWeather = async (key, city) => {
  return fetchJson(
    `https://restapi.amap.com/v3/weather/weatherInfo?key=${key}&city=${city}`,
    "天气信息加载失败",
  );
};

export const getOtherWeather = async () => {
  return fetchJson("https://api.oioweb.cn/api/weather/GetWeather", "备用天气接口加载失败");
};
