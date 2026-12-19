# 森屿自习室 Mori Study（免费单机 PWA）

## 已包含
- 课程、考试日期和倒计时
- 复习任务新增、删除、筛选、完成状态
- 番茄专注计时（结束时间机制，切换页面后可继续计算）
- 笔记管理
- 学习统计
- JSON 备份导出与导入
- localStorage 本机持久化
- Service Worker 离线缓存与 PWA manifest

## 重要的数据说明
本版本不需要账号或服务器数据库，数据保存在当前手机浏览器的 localStorage 中。只在同一设备、同一浏览器和同一网站地址下使用。清理浏览器网站数据、卸载/重置浏览器或更换网址可能导致数据丢失。请定期使用“统计 → 导出备份”。

## 免费部署：GitHub Pages
1. 在 GitHub 创建一个公开仓库，例如 `mori-study`。
2. 将本文件夹内所有文件上传到仓库根目录。
3. 进入仓库 Settings → Pages。
4. 在 Build and deployment 选择 Deploy from a branch；Branch 选择 `main`，目录选择 `/ (root)`，保存。
5. 等待部署完成，网址通常为 `https://你的用户名.github.io/mori-study/`。
6. 用 iPhone Safari 打开网址，点分享按钮 → 添加到主屏幕。

GitHub Pages 提供 HTTPS，PWA Service Worker 需要 HTTPS 或 localhost 才能工作。

## iPhone 添加到主屏幕
使用 Safari 打开已部署网址 → 分享 → 添加到主屏幕 → 添加。首次打开需联网加载，之后已缓存的核心页面可离线打开。

## 本机预览
在电脑安装 Python 后，在本目录运行：
`python -m http.server 8000`
浏览器访问 `http://localhost:8000`。手机不能直接访问电脑 localhost；需部署或在同一局域网使用电脑 IP 预览。

## 当前限制
- 不含跨设备同步、云数据库、账号系统。
- iOS 后台可能暂停网页计时；重新打开页面会根据结束时间校正。
- 数据存储容量和保留受浏览器管理；导出备份是重要保障。
