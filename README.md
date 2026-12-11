# Ming Studio · 名笺

Find a Chinese name that carries something of your own name into Mandarin. Enter both your given name and family name in the order you use, then choose a gender option. For gender-neutral suggestions, choose the nonbinary / prefer not to say option. You can also supply your pronunciation and explain what your name means to you. Suggestions are generated on your device.

[Find my Chinese name](https://createwithhao.github.io/app-ming-studio/) · [Download the offline edition](https://github.com/CreateWithHao/app-ming-studio/raw/refs/heads/main/Ming-Studio.html)

**Try Sophia Wu.** Enter *Sophia* as the given name and *Wu* as the family name. Choose Female and the first suggestion is 吴颂安 (*Wú Sòng’ān*). Three names are shown initially. Expand the list to compare all nine. Each card includes pinyin, a character-by-character explanation and Mandarin audio when your device has a compatible voice.

## 中文

名笺根据原名的读音和含义推荐中文姓名。按自己的习惯先填姓或先填名，两项均须填写。名笺会先按所选性别筛选用字，再从近音字中匹配寓意，例如男性候选里的 nà 可以用「纳」。选择「非二元／不便透露」时会推荐中性名字。也可以补充自己的读音或寓意。起名过程在设备本地完成。

[打开名笺](https://createwithhao.github.io/app-ming-studio/) · [下载离线版](https://github.com/CreateWithHao/app-ming-studio/raw/refs/heads/main/Ming-Studio.html)

**试试 Sophia Wu**。名填 Sophia，姓填 Wu，选择「女」后，首选为「吴颂安」（Wú Sòng’ān）。姓名卡默认显示三个候选，展开后可比较全部九个名字的拼音、字义和推荐理由。设备装有兼容的普通话语音时，还可以试听。

## Run locally · 本地运行

Open the downloaded `Ming-Studio.html` in your browser to use the app offline. To preview the source version, run the following command from the repository directory. 下载单文件后，用浏览器打开即可离线使用。开发预览可在仓库目录运行下列命令，然后访问 [localhost:8000](http://localhost:8000/)。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

To rebuild the offline edition after a change, run the command below. 修改源码后，在仓库目录运行以下命令即可更新离线版。

```sh
python3 build_offline.py
```

## Credits · 素材署名

Tap the image caption in the corner to open the full background and see its creator or collection, source and reuse terms. 点击页面角落的图注，可查看完整图像、摄影者或馆藏机构、原作链接及许可。[Image credits · 图像清单](photos.js)

US English pronunciation data comes from CMUdict. The bundled fonts have individual SIL Open Font License notices. 部分美式英语读音取自 CMUdict，字体许可随文件提供。[CMUdict](CMUdict-LICENSE.txt) · [DM Sans](fonts/DM-Sans-OFL.txt) · [Instrument Serif](fonts/Instrument-OFL.txt) · [Ming Text](fonts/Ming-Text-OFL.txt)
