# 词光 · Word Atlas(Android 中文本地化版)

一份中文的雅思图解词汇 Android 应用:7,298 个词条,每词一幅插画、英美双发音、原创例句,以及 FSRS 间隔复习。

本仓库是 [appxa/word-atlas-android](https://github.com/appxa/word-atlas-android)(波斯语版)的中文本地化版本,界面与词库全部改为中文。

## 功能

- **今日学习**:每日 10 个新词,配合 FSRS 间隔复习
- **词库**:7,298 词,按 CEFR A1–C2 与 19 个雅思话题筛选,支持英文/中文释义搜索
- **词卡**:中文释义、中英例句、搭配、词族、易混提示、英美双发音
- **练习**:单词 / 例句 / 听写三种打字模式
- **星图**:按主题可视化学习进度
- **离线下载**:按等级下载全部媒体(插画/发音/例句朗读),断网可用,逐文件 SHA-256 校验、支持断点续传

## 数据与授权

- 代码:[MIT](LICENSE)
- 词库与媒体:[CC BY 4.0](CONTENT_LICENSE.md),署名 **"Word Atlas contributors"**
- 中文数据与媒体来自开源项目 [designfuchen/word-atlas](https://github.com/designfuchen/word-atlas);媒体在线地址:`https://0xlei.tech/words/atlas/`
- 本项目与上游项目无隶属关系,是独立的社区本地化版本

## 构建

前置:Node.js 20+、JDK 17、Android SDK(platform 35)、Gradle 8.x。

```bash
npm ci
npm test

# 注意:必须用相对 base 构建,否则 WebView 内 /atlas 路径无法被本地资产加载器接管
ATLAS_BASE=./ npm run build

cd android
./gradlew assembleDebug     # 或使用本机安装的 gradle
```

产物:`android/app/build/outputs/apk/debug/app-debug.apk`

> 媒体采用在线流式加载(未离线下载时),因此 APK 体积约 14 MB;完整离线包约 990 MB,在应用内「我的 → 数据与离线」中按需下载。

## 目录结构

```
src/                 React 应用(页面、组件、状态、星图)
public/atlas/        词库数据(index.json + entries 分片)
public/sfx/          界面音效与配音
android/             Kotlin WebView 壳 + 离线下载(OfflineManager)
android/app/src/main/assets/offline/   6 个等级的离线媒体清单(路径/大小/sha256)
```

## 说明

- 学习进度只保存在设备本地,无账号、无服务器;换设备可用「导出/导入备份」迁移。
- 离线清单内嵌于 APK,必须与在线媒体逐字节一致;更换媒体源后需重新生成清单。
