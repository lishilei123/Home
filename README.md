<div align="center">
  <img src="./public/images/icon/my.png" alt="木鱼の主页 Logo" width="96" />
  <h1>木鱼の主页</h1>
  <p>基于 <a href="https://github.com/imsyy/home">imsyy/home</a> 的二次开发版本，一个可快速定制的个人主页 / 导航页项目。</p>
  <p>当前仓库已经按实际使用需求调整了默认站点信息、资源入口、配置说明和部分交互逻辑，不再直接沿用上游 README。</p>
  <p>
    <img src="https://img.shields.io/badge/Vue-3-42b883?style=flat-square" alt="Vue 3" />
    <img src="https://img.shields.io/badge/Vite-4-646cff?style=flat-square" alt="Vite 4" />
    <img src="https://img.shields.io/badge/Pinia-Persisted-f7c948?style=flat-square" alt="Pinia Persisted" />
    <img src="https://img.shields.io/badge/PWA-Enabled-5a0fc8?style=flat-square" alt="PWA" />
    <img src="https://img.shields.io/badge/Upstream-imsyy%2Fhome-111111?style=flat-square" alt="Upstream" />
  </p>
</div>

## 项目简介

这是一个基于 Vue 3 + Vite 构建的单页个人主页项目，适合用于个人主页、导航页或落地页场景。当前仓库在上游项目基础上保留了整体视觉结构，并结合实际使用需求调整了默认配置、说明文档和可维护入口。

当前实现更偏向“可快速改成自己的主页模板”：

- 左侧展示站点 Logo、一言文案和社交入口
- 右侧展示时间、天气、音乐控制和站点导航
- 桌面端可展开额外内容面板与全局设置面板
- 支持多种壁纸来源、播放器设置和部分状态持久化
- 支持静态部署，已内置 PWA 配置

## 功能概览

- 动态背景：支持本地背景、Bing 每日一图、随机风景、随机动漫壁纸
- 信息卡片：展示站点 Logo、域名、一言文案和社交链接
- 时间天气：显示实时时间、日期和天气信息
- 音乐播放器：支持播放列表、上一首/下一首、音量调节、歌词展示、循环与顺序设置
- 时光胶囊：展示当天、本周、本月、本年的进度，可选展示建站时长
- 站点导航：通过 JSON 配置右侧网站卡片
- 设置面板：支持切换壁纸源、播放器行为和界面显示项
- 持久化：部分设置保存在浏览器 `localStorage`
- 响应式：适配桌面端和移动端布局

## 交互说明

- 桌面端点击左侧一言卡片可展开右侧扩展面板
- 鼠标中键可切换“壁纸展示状态”
- 页面的右键菜单在 [src/App.vue](./src/App.vue) 中被禁用，如不需要可自行移除
- 设置项使用 Pinia 持久化插件缓存到本地，缓存键名为 `data`

## 技术栈

- Vue 3
- Vite 4
- Pinia + `pinia-plugin-persistedstate`
- Element Plus
- Swiper
- APlayer + `@worstone/vue-aplayer`
- `vite-plugin-pwa`
- SCSS

## 快速开始

### 1. 环境要求

- Node.js 18 LTS 及以上版本
- pnpm 8 及以上版本

### 2. 安装依赖

```bash
pnpm install
```

### 3. 复制环境变量

将 `.env.example` 复制为 `.env`，然后根据自己的站点信息进行修改。

```bash
cp .env.example .env
```

### 4. 启动开发环境

```bash
pnpm dev
```

默认会通过 Vite 在本地启动开发服务器。

### 5. 构建与预览

```bash
pnpm build
pnpm preview
```

构建完成后，静态文件会输出到 `dist/` 目录，可直接部署到任意静态托管平台。

### 6. 代码格式与检查

```bash
pnpm lint
pnpm format
```

## 环境变量说明

### 站点基础信息

| 变量 | 说明 |
| --- | --- |
| `VITE_SITE_NAME` | 页面标题、加载文案、PWA 名称 |
| `VITE_SITE_AUTHOR` | 作者名称，用于页脚等位置 |
| `VITE_SITE_KEYWORDS` | 页面 `meta keywords` |
| `VITE_SITE_DES` | 页面描述和 PWA 描述 |
| `VITE_SITE_URL` | 首页展示域名和站点跳转地址 |
| `VITE_SITE_LOGO` | 浏览器标签页 favicon |
| `VITE_SITE_APPLE_LOGO` | Apple Touch Icon / Bookmark 图标 |
| `VITE_SITE_MAIN_LOGO` | 首页左侧主 Logo |

### 功能服务配置

| 变量 | 说明 |
| --- | --- |
| `VITE_WEATHER_KEY` | 高德 Web 服务 Key；留空时走备用天气接口 |
| `VITE_SITE_START` | 建站日期，格式支持 `YYYY-MM-DD` 或 `YYYY` |
| `VITE_SITE_ICP` | 页脚备案号，不需要可留空 |
| `VITE_SONG_API` | Meting 兼容音乐 API 地址 |
| `VITE_SONG_SERVER` | 音乐平台，当前支持 `netease` / `tencent` |
| `VITE_SONG_TYPE` | 播放类型，如 `playlist`、`song`、`album` |
| `VITE_SONG_ID` | 对应歌曲、歌单或专辑 ID |

> `.env.example` 中保留了 `VITE_DESC_*` 示例字段，但当前代码未接入这些文案变量；如果你想启用，需要自行在页面组件里补上对应展示逻辑。

## 自定义入口

| 需求 | 文件 | 说明 |
| --- | --- | --- |
| 修改社交链接 | [src/assets/socialLinks.json](./src/assets/socialLinks.json) | 配置左侧社交入口、提示文案和跳转地址 |
| 修改站点导航 | [src/assets/siteLinks.json](./src/assets/siteLinks.json) | 配置右侧网站卡片名称、图标和链接 |
| 新增导航图标 | [src/components/Links.vue](./src/components/Links.vue) | 新图标需要先导入，再加入 `siteIcon` 映射 |
| 自定义扩展内容 | [src/components/MoreContent.vue](./src/components/MoreContent.vue) | 默认留空，适合追加统计、公告或自定义卡片 |
| 修改时光胶囊 | [src/components/TimeCapsule.vue](./src/components/TimeCapsule.vue) | 调整时间进度展示逻辑 |
| 调整设置面板 | [src/components/Set.vue](./src/components/Set.vue) | 增删设置项、切换项和持久化行为 |
| 修改壁纸来源 | [src/components/Background.vue](./src/components/Background.vue) | 控制壁纸类型、随机逻辑和下载按钮 |
| 修改站点元信息 | [.env.example](./.env.example) | 复制为 `.env` 后修改站点名称、域名、图标和服务配置 |
| 修改图标资源 | [public/images/icon](./public/images/icon) | 存放站点 Logo、社交图标和浏览器图标资源 |
| 修改本地背景 | [public/images](./public/images) | 默认本地背景命名为 `background1.jpg` 到 `background10.jpg` |
| 修改字体资源 | [public/font](./public/font) | 包含 Logo 字体和数字时钟字体 |

> 如果你增加或减少本地背景图片数量，请同步修改 [src/components/Background.vue](./src/components/Background.vue) 中 `bgRandom` 的随机范围。

## 部署说明

项目没有绑定特定部署平台，当前更适合按“静态站点”方式发布：

1. 执行 `pnpm build`
2. 将 `dist/` 部署到 Vercel、Netlify、Cloudflare Pages、Nginx、OSS 或其他静态托管环境
3. 如需 PWA 能力，当前配置已在 [vite.config.js](./vite.config.js) 中启用

如果你部署在子路径下，而不是根路径，需要根据实际场景补充 Vite 的 `base` 配置。

## 使用建议

- 如果要彻底改造成自己的项目，建议同步修改 [package.json](./package.json) 中的 `author`、`github`、`home` 等字段
- [src/views/MoreSet/index.vue](./src/views/MoreSet/index.vue) 和 [src/components/Footer.vue](./src/components/Footer.vue) 会读取 `package.json` 中的仓库信息
- 天气功能优先使用高德接口，留空后会切换到备用接口，但稳定性和准确性可能不如高德
- 音乐播放器依赖 Meting 兼容接口，接口可用性会直接影响歌单加载结果
- [public/font/README.md](./public/font/README.md) 中保留了 Logo 字体替换说明

## 上游项目与致谢

- 上游仓库：[imsyy/home](https://github.com/imsyy/home)
- 当前仓库为二次开发版本，不承诺与上游保持同步
- 感谢原项目提供的视觉结构、交互思路和基础实现

如果你计划继续公开分发或商用，请自行确认上游仓库的版权说明、开源协议和署名要求。
