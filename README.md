# 测测你是哪种宝石

一个纯静态的宝石人格测试页面，包含开始页、12 道情境题、计分逻辑、结果页和 12 张宝石插画。
结果页支持生成一张竖版 PNG 长图：手机端会优先调用系统分享/保存面板，桌面端会下载图片文件。

## 本地预览

在 `gem-test` 目录运行：

```bash
python3 -m http.server 8765
```

然后打开：

```text
http://localhost:8765/
```

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库，例如 `gem-test`。
2. 把当前文件夹推送到仓库的 `main` 分支。
3. 打开仓库的 `Settings -> Pages`。
4. Source 选择 `Deploy from a branch`，Branch 选择 `main` 和 `/root`。
5. 保存后等待部署完成，页面地址通常是：

```text
https://你的用户名.github.io/gem-test/
```

## 结果插画

结果页使用 `assets/gems/` 里的 12 张图片：

```text
assets/gems/
```
