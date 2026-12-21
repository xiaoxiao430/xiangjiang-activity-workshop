# 香江路校区 · 如何写好一份学科活动方案

[打开并转发互动课件](https://xiaoxiao430.github.io/xiangjiang-activity-workshop/?share=2)　[下载可编辑源码包](https://github.com/xiaoxiao430/xiangjiang-activity-workshop/archive/refs/heads/main.zip)

在 Safari 打开上方课件，点击浏览器的分享按钮，选择微信。也可以点击课件右上角的纸飞机，复制公开链接、保存封面，也可投屏展示二维码。浏览器支持系统分享时可直接选用。转发链接不含填写内容。若聊天软件没有显示缩略图，可以把封面和链接一起发送。

## 交给 WorkBuddy 编辑

下载 ZIP 并解压，用 WorkBuddy 打开包含 `index.html` 的整个文件夹。直接打开 `index.html` 可以预览，无需安装依赖。修改后刷新浏览器即可查看。

可以这样告诉 WorkBuddy

> 把第 10 页的语文示例换成七年级诗歌朗诵会。保留八项顺序、四句口诀和其他学科示例。请同时检查讲解提示、手机排版和 Word 导出。

| 要改的内容 | 对应文件 |
| --- | --- |
| 八项名称、导语、讲解提示、场地、写法对照与迁移练习 | `content.js` |
| 首页、运动会案例、导图、互动演示、实操和核对 | `app.js` |
| 页面顶栏、导航、项目入口 | `index.html` |
| 转发标题、摘要、横版和方版封面 | `index.html`、`preview.html`、`assets/share-*.jpg` |
| 排版、颜色和手机适配 | `style.css` |
| 校园照片和教学情境图 | `assets/` |
| 本组方案的 Word 导出 | `export.js` |
| 讲义、模板、范例和记录表 | `downloads/` |

配套 Word 可直接编辑。改动课程数据后，请同步更新相应的 Word、PDF。网页和文档优先使用微软雅黑。网页在没有安装该字体的设备上使用系统中文字体。

如需重新生成单文件离线课件，请在安装 Node.js 的电脑上进入项目目录执行 `node build.mjs ../香江路校区·学科活动方案培训.html`。本地预览直接使用根目录的源码。线上版本把首屏图片、样式和脚本合在一起，其他配图按需加载，避免打开时下载全部材料。

如需更新已发布的版本，请先把修改提交到 main 分支。将 gh-pages 分支检出到相邻的 site 目录，回到源码目录执行 `node build.mjs ../site/index.html --web`，再提交并推送 site 目录中的更新。GitHub Pages 从 gh-pages 分支的根目录发布。

若要换转发封面，先调整 `preview.html`，在装有微软雅黑、Chrome 和 Playwright 的环境中执行 `node preview.cjs`。也可以直接提供 1200×630 和 630×630 的两张 JPG，以及 180×180 的苹果设备 PNG 图标。更新时递增 `preview.cjs` 和 `index.html` 中的图片文件名版本号，并同步更新这里的分享链接。重新部署后请从外部检查两张图片均能打开。

## 培训安排

1. 用刚结束的运动会引出问题。读四句话，每句记两项。点开每项查看具体写法。
2. 推演迎面接力、检录、雨天转场和跳绳成绩复核。再遮住答案，试着说全八项。
3. 换成语文、英语、德育或教研活动，先自己说，再看参考。
4. 各组用 15 分钟写初稿，5 分钟互评。会后补齐八项，逐条自查，记录邻组意见和组长复核结果，再导出 Word，按校内渠道报送。

第 11 页点击「扫码实操」，投屏展示二维码，每组请一位老师扫码记录。电脑可用左右键翻页，F 键切换全屏。每页的「讲解提示」供主讲人使用。草稿只保存在当前浏览器，不自动提交。换设备、使用公共电脑或清除浏览器数据前请先导出 Word。请勿把学生个人信息或内部工作文档提交到公开仓库。

## 资料

- [导图与练习讲义](downloads/guide.pdf) · [空白方案](downloads/plan.docx) · [运动会示例](downloads/example.docx) · [现场记录表](downloads/record.docx)
- [香江路校区全景](https://www.720yun.com/t/aceju5mwzn5?scene_id=113697963#scene_id=113697963) · [学校介绍](https://www.houdeschool.cn/about/show.php?id=90) · [校园风景](https://www.houdeschool.cn/environment/showimg.php?id=22) · [历届体育节影像](https://www.houdeschool.cn/news/shownews.php?id=452)
- 迎面接力和跳绳项目参考初中部第十一届秋季运动会竞赛规程。班级人数、达标值、计数、岗位交接和雨天处置均用于教学推演，实际组织以学校正式安排为准。封面、接力、检录及器材图为 AI 情境图。
- `vendor/` 包含本地 Lucide 图标、fflate 和对应许可。
