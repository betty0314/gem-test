const GEM_RESULTS = {
  amethyst: {
    name: "紫水晶",
    title: "你是夜色里听见预感的人",
    description: "你敏感、直觉强，对气氛和细节有天然的捕捉力。你不一定总是说出来，但你往往比别人更早感受到变化。",
    poem: "星群坠落之前，你的心海已泛起涟漪。",
    image: "assets/gems/amethyst.png",
    colors: ["#b77cff", "#3b145f", "#f0dcff"]
  },
  ruby: {
    name: "红宝石",
    title: "你是烈焰中起舞的炽红心跳",
    description: "你热烈、果敢，行动总比言语先抵达。你天生带着存在感，像一团不会被忽略的火，点燃自己也照亮他人。",
    poem: "你点燃的每一寸希望，都记得你滚烫的名字。",
    image: "assets/gems/ruby.png",
    colors: ["#ff4d6d", "#68111d", "#ffd0bc"]
  },
  sapphire: {
    name: "蓝宝石",
    title: "你是深湖深处未说出口的答案",
    description: "你冷静、理性，像一片无风的深海。你给周围人可靠的分寸感，不喧哗不吵闹，但需要你的时候你都会在。",
    poem: "沉默是你最深的潮汐，托起所有摇摇欲坠的月亮。",
    image: "assets/gems/sapphire.png",
    colors: ["#4f8dff", "#071c56", "#d4e7ff"]
  },
  emerald: {
    name: "祖母绿",
    title: "你是雨林呼吸间长出的温柔脉络",
    description: "你治愈、温柔，骨子里带着不动声色的生命力。你像春天的第一片新叶，让人忍不住靠近，又不会惊扰任何脆弱。",
    poem: "每一道裂痕里，都住着一场不会干涸的春雨。",
    image: "assets/gems/emerald.png",
    colors: ["#50d790", "#073d2a", "#dbffe6"]
  },
  obsidian: {
    name: "黑曜石",
    title: "你是沉默城墙内握紧的暗色疆域",
    description: "你防御感强，深邃而自有边界。你不轻易让人闯入内心，但一旦被信任，你会是那座永不坍塌的黑色堡垒。",
    poem: "你在静默无言中伫立，如同永不后退的骑士一般。",
    image: "assets/gems/obsidian.png",
    colors: ["#19151f", "#030208", "#c7a56d"]
  },
  moonstone: {
    name: "月光石",
    title: "你是潮汐涨落间忘了收起的梦",
    description: "你梦幻、情绪细腻，浪漫得像月光落在水面上。你能察觉最微小的情绪波纹，也容易为一句诗、一个眼神动容很久。",
    poem: "你是月亮遗落在人间的潮汐，轻轻一碰就泛起银色的涟漪。",
    image: "assets/gems/moonstone.png",
    colors: ["#d9e6ff", "#5f75b4", "#fff8dc"]
  },
  diamond: {
    name: "钻石",
    title: "你是最坚硬的光写下最锋利的一行",
    description: "你坚定、高标准，不容妥协。你自带锋芒，却不伤人，只是让所有伪装都无处可藏。你相信纯粹比圆融更珍贵。",
    poem: "你削薄了所有的模糊，只为让光笔直地穿过自己。",
    image: "assets/gems/diamond.png",
    colors: ["#ffffff", "#82b9d8", "#f2f6ff"]
  },
  pearl: {
    name: "珍珠",
    title: "你是时间慢慢包裹成的一轮温柔",
    description: "你柔和、优雅，慢热而珍贵。你不争不抢，却在岁月里沉淀出温润的光。接近你需要耐心，而你会予以珍重和回报。",
    poem: "每一层疼痛都变成了圆润的月光，你等得起。",
    image: "assets/gems/pearl.png",
    colors: ["#fff2df", "#a98e9a", "#fbfff6"]
  },
  aquamarine: {
    name: "海蓝宝",
    title: "你是天空落进海水里的那声叹息",
    description: "你清透、自由，天生擅长安抚他人的惊涛。你像一阵凉风或一片浅海，让人不自觉地平静下来。",
    poem: "你不曾开口说话，风暴却在你怀里学会了安静。",
    image: "assets/gems/aquamarine.png",
    colors: ["#7ce7ef", "#0c6074", "#e0ffff"]
  },
  garnet: {
    name: "石榴石",
    title: "你是暗处恒久燃烧的深红焰火",
    description: "你忠诚、浓烈，内心有火却不轻易外泄。你认定的人或事，会以沉默而滚烫的方式守护到底。你不张扬，但从未熄灭。",
    poem: "你的火焰从不喧哗，却把漫长的夜烧出一个温热的窟窿。",
    image: "assets/gems/garnet.png",
    colors: ["#9e1737", "#3d0817", "#ffb08d"]
  },
  opal: {
    name: "欧泊",
    title: "你是万花筒里闪烁的千百道光",
    description: "你多变、灵动，想象力像万花筒。你不属于任何一种颜色，却在每一种光里都活得明亮，让人永远猜不到下一刻的模样。",
    poem: "你的眼中藏着一束彩虹，每一次转身，都落成不同的暮色与清晨。",
    image: "assets/gems/opal.png",
    colors: ["#f5d7ff", "#2c8da7", "#fff39a"]
  },
  citrine: {
    name: "黄水晶",
    title: "你是被阳光吻过永不熄灭的光辉",
    description: "你明亮、乐观，自带吸引好运的磁场。你相信阴影只是光还没到达的地方，你的活泼情绪总能影响身边的人。",
    poem: "你是一小罐被拆封的晴朗，甜度刚好够融化一场雨。",
    image: "assets/gems/citrine.png",
    colors: ["#ffc94a", "#8a4d04", "#fff2a8"]
  }
};

const QUIZ_DATA = [
  {
    question: "深夜你独自走在一条很少人的街道上，路灯忽明忽暗。你最先注意到的是？",
    options: [
      { text: "空气里有没有湿冷的味道，风是从哪个方向来的？", scores: { amethyst: 3, moonstone: 1 } },
      { text: "加快脚步，心里想的是“如果突然有人出现，我该往哪边跑”。", scores: { ruby: 2, obsidian: 2 } },
      { text: "抬头看路灯闪烁的规律，猜测是电路问题还是接触不良。", scores: { sapphire: 3 } },
      { text: "注意到街角有一棵被风吹歪的树，觉得它有点可怜。", scores: { emerald: 2, pearl: 1 } }
    ]
  },
  {
    question: "朋友向你倾诉一件很困扰的事，但这已经是 ta 和你说的第三遍了。你会？",
    options: [
      { text: "安静地听，但心里已经感知到 ta 真正没说出口的恐惧是什么。", scores: { amethyst: 3, moonstone: 1 } },
      { text: "打断 ta，直接说“我陪你去把这件事解决掉，现在就走”。", scores: { ruby: 3, garnet: 1 } },
      { text: "帮 ta 梳理逻辑，把混乱的情绪拆成几个可以处理的部分。", scores: { sapphire: 3, diamond: 1 } },
      { text: "默默倾听，时不时回应几句。", scores: { emerald: 2, pearl: 2 } }
    ]
  },
  {
    question: "如果你要独自在一座森林里住三天，你会最自然地靠近哪种地方？",
    options: [
      { text: "林中一小片能看到星星的空地，夜里风很轻。", scores: { moonstone: 3, amethyst: 1 } },
      { text: "一条不算安静的小溪边，水声一直响着，反而让人觉得安全。", scores: { aquamarine: 3, emerald: 1 } },
      { text: "一块巨大的黑色岩石下面，后背有依靠，视线能看清来路。", scores: { obsidian: 3, diamond: 1 } },
      { text: "树冠最密的地方，苔藓很厚，踩上去没有声音。", scores: { emerald: 2, opal: 1 } }
    ]
  },
  {
    question: "你在二手书店里翻到一本没有封面、手写标注密密麻麻的诗集。你会？",
    options: [
      { text: "试图从标注的语气和字迹，推测上一个读者是快乐还是破碎的人。", scores: { amethyst: 3, moonstone: 1 } },
      { text: "写下一行诗句夹进某个页码，然后合上，假装不曾来过。", scores: { opal: 3, citrine: 1 } },
      { text: "不急着读正文，先翻到结尾，看最后一页是否落着某个名字或一声叹息。", scores: { sapphire: 2, diamond: 2 } },
      { text: "用手指轻抚那些被反复划过的句子，那里住着一个旧日灵魂最用力活过的痕迹。", scores: { emerald: 2, pearl: 2 } }
    ]
  },
  {
    question: "一群人因为意见不合吵了起来。你通常是什么状态？",
    options: [
      { text: "像一片被风卷进争执的叶子，先读懂每一道声浪底下藏着哪一条暗流。", scores: { amethyst: 3 } },
      { text: "在火焰最烫的地方伸出手，试图先让灰烬落定，避免争端。", scores: { ruby: 2, diamond: 2 } },
      { text: "退到声音够不到的角落，在心里把乱线一根一根抽成完整的结。", scores: { sapphire: 3 } },
      { text: "看见有人眼睫低垂，便轻轻拨开人群，替他挡住最急的那一阵风。", scores: { emerald: 2, pearl: 1 } }
    ]
  },
  {
    question: "你心中最接近“浪漫”的一个画面是？",
    options: [
      { text: "两个人不说话，只是看着同一片夜空闪烁的星群。", scores: { moonstone: 3, amethyst: 1 } },
      { text: "火焰、奔跑、不顾一切地把一个人从雨里拉回来。", scores: { ruby: 3, garnet: 1 } },
      { text: "深海里光从水面斜着打下来，安静得像世界尽头。", scores: { sapphire: 2, aquamarine: 2 } },
      { text: "一个小小的、只有彼此知道的词汇，每次提起都笑。", scores: { pearl: 3, emerald: 1 } }
    ]
  },
  {
    question: "你更接受哪一种关于“孤独”的描述？",
    options: [
      { text: "孤独是风先于我听见了脚步声，而我回头时，身后只余空旷。", scores: { amethyst: 3, moonstone: 1 } },
      { text: "孤独是火舌舔舐着干柴，却只照亮了自己的影子。", scores: { garnet: 3, ruby: 1 } },
      { text: "孤独是我用沉默砌成的石堡，门由内锁，钥匙早已化成了锈。", scores: { obsidian: 3, diamond: 1 } },
      { text: "孤独是退潮后的礁石缝隙里，一小片忘了返回夜空的月光。", scores: { moonstone: 2, aquamarine: 1 } }
    ]
  },
  {
    question: "如果你可以变成一种自然现象，你会选？",
    options: [
      { text: "一小片永远找不到源头的雾。", scores: { moonstone: 3, opal: 1 } },
      { text: "一场来得快、烧得烈、但不伤人的野火。", scores: { ruby: 2, citrine: 2 } },
      { text: "一条很冷的、但非常清澈的深湖。", scores: { sapphire: 2, obsidian: 2 } },
      { text: "风，不打招呼就走，也不告别。", scores: { aquamarine: 3, opal: 1 } }
    ]
  },
  {
    question: "你更害怕哪一种失去？",
    options: [
      { text: "失去预感的能力——再也读不懂氛围和暗涌。", scores: { amethyst: 3 } },
      { text: "失去行动的速度——想保护的人站在面前，自己却动不了。", scores: { ruby: 2, garnet: 2 } },
      { text: "失去判断的冷静——情绪把自己淹没，再也看不清真相。", scores: { sapphire: 3, diamond: 1 } },
      { text: "失去温柔的耐心——不再愿意等一朵花慢慢开。", scores: { emerald: 2, pearl: 2 } }
    ]
  },
  {
    question: "别人对你的印象，最常出现的词是？",
    options: [
      { text: "不太好猜、直觉很准、有点神秘。", scores: { amethyst: 2, opal: 2 } },
      { text: "有冲劲、说做就做、存在感强。", scores: { citrine: 3, ruby: 1 } },
      { text: "靠谱、冷静、让人安心。", scores: { sapphire: 2, obsidian: 2 } },
      { text: "温柔、舒服、不刺人。", scores: { pearl: 2, emerald: 2 } }
    ]
  },
  {
    question: "如果你是一扇门，你会是什么样子？",
    options: [
      { text: "门上有小窗，夜里会透出淡淡的紫色光。", scores: { amethyst: 2, moonstone: 1 } },
      { text: "铁门，推开的时候有沉重的声音，但关上就很安全。", scores: { obsidian: 3, garnet: 1 } },
      { text: "透明玻璃门，光可以直穿过去，不遮不掩。", scores: { diamond: 3, aquamarine: 1 } },
      { text: "门上缠着藤蔓和很小的花，要轻轻推开才不伤到它们。", scores: { emerald: 2, pearl: 1 } }
    ]
  },
  {
    question: "你在一个阴雨连绵的下午醒来，发现今天原本的计划全被打乱了。你会？",
    options: [
      { text: "拉开窗帘，给自己倒一杯热饮，决定把这一天过成意外的小假期。", scores: { citrine: 3, pearl: 1 } },
      { text: "临时改路线，去一个没去过的地方，看看命运会把你带到哪里。", scores: { opal: 3, aquamarine: 1 } },
      { text: "把被打乱的计划重新排好，删掉多余的部分，只留下真正重要的事。", scores: { diamond: 3, sapphire: 1 } },
      { text: "给一个很久没联系、但一直放在心里的人发消息。", scores: { garnet: 3, emerald: 1 } }
    ]
  }
];

const GEM_KEYS = Object.keys(GEM_RESULTS);
const LABELS = ["A", "B", "C", "D"];
let currentIndex = 0;
let userAnswers = Array(QUIZ_DATA.length).fill(null);
let currentResultKey = null;
let currentResultScores = null;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const progressDots = document.getElementById("progressDots");
const questionCount = document.getElementById("questionCount");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const prevBtn = document.getElementById("prevBtn");
const saveImageBtn = document.getElementById("saveImageBtn");
const saveHint = document.getElementById("saveHint");

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("restartBtn").addEventListener("click", restartQuiz);
document.getElementById("restartSmallBtn").addEventListener("click", restartQuiz);
prevBtn.addEventListener("click", prevQuestion);
saveImageBtn.addEventListener("click", saveResultImage);

function showScreen(target) {
  [startScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.classList.toggle("active", screen === target);
  });
}

function startQuiz() {
  currentIndex = 0;
  userAnswers = Array(QUIZ_DATA.length).fill(null);
  showScreen(quizScreen);
  renderQuestion();
}

function restartQuiz() {
  showScreen(startScreen);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const total = QUIZ_DATA.length;
  const item = QUIZ_DATA[currentIndex];

  progressDots.innerHTML = Array.from({ length: total }, (_, index) => {
    const state = index < currentIndex ? "done" : index === currentIndex ? "current" : "";
    return `<span class="dot ${state}"></span>`;
  }).join("");

  questionCount.textContent = `第 ${currentIndex + 1} 题 / 共 ${total} 题`;
  questionText.textContent = item.question;

  optionsContainer.innerHTML = item.options.map((option, index) => {
    const selected = userAnswers[currentIndex] === index ? " selected" : "";
    return `<button class="option-btn${selected}" type="button" data-index="${index}">${LABELS[index]}. ${option.text}</button>`;
  }).join("");

  optionsContainer.querySelectorAll(".option-btn").forEach((button) => {
    button.addEventListener("click", () => selectOption(Number(button.dataset.index)));
  });

  prevBtn.disabled = currentIndex === 0;
}

function selectOption(optionIndex) {
  userAnswers[currentIndex] = optionIndex;
  renderQuestion();

  window.setTimeout(() => {
    if (currentIndex < QUIZ_DATA.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      renderResult();
    }
  }, 180);
}

function prevQuestion() {
  if (currentIndex === 0) return;
  currentIndex -= 1;
  renderQuestion();
}

function calculateScores() {
  const scores = Object.fromEntries(GEM_KEYS.map((key) => [key, 0]));

  QUIZ_DATA.forEach((item, questionIndex) => {
    const answerIndex = userAnswers[questionIndex];
    if (answerIndex === null) return;

    const scoreMap = item.options[answerIndex].scores;
    Object.entries(scoreMap).forEach(([key, value]) => {
      scores[key] += value;
    });
  });

  return scores;
}

function getTopGem(scores) {
  return GEM_KEYS.reduce((topKey, key) => {
    if (scores[key] > scores[topKey]) return key;
    return topKey;
  }, GEM_KEYS[0]);
}

function renderResult() {
  const scores = calculateScores();
  const topKey = getTopGem(scores);
  const result = GEM_RESULTS[topKey];
  const maxScore = Math.max(...Object.values(scores), 1);
  currentResultKey = topKey;
  currentResultScores = scores;
  saveHint.textContent = "";

  showScreen(resultScreen);
  document.getElementById("resultName").textContent = result.name;
  document.getElementById("resultTitle").textContent = result.title;
  document.getElementById("resultPoem").textContent = result.poem;
  document.getElementById("resultDesc").textContent = result.description;

  const gemVisual = document.getElementById("gemVisual");
  gemVisual.style.setProperty("--c1", result.colors[0]);
  gemVisual.style.setProperty("--c2", result.colors[1]);
  gemVisual.style.setProperty("--c3", result.colors[2]);
  gemVisual.innerHTML = result.image
    ? `<img src="${result.image}" alt="${result.name}插画">`
    : "";
  gemVisual.classList.toggle("has-image", Boolean(result.image));

  const sortedScores = GEM_KEYS
    .map((key) => [key, scores[key]])
    .sort((a, b) => b[1] - a[1]);

  document.getElementById("scoreBars").innerHTML = sortedScores.map(([key, value]) => {
    const pct = Math.round((value / maxScore) * 100);
    return `
      <div class="score-row">
        <span class="score-name">${GEM_RESULTS[key].name}</span>
        <span class="score-track"><span class="score-fill" style="width:${pct}%"></span></span>
        <span class="score-value">${value}</span>
      </div>
    `;
  }).join("");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function saveResultImage() {
  if (!currentResultKey || !currentResultScores) return;

  saveImageBtn.disabled = true;
  saveImageBtn.textContent = "生成中...";
  saveHint.textContent = "正在把结果绘制成长图";

  try {
    const blob = await createResultPosterBlob(currentResultKey, currentResultScores);
    const fileName = `gem-result-${currentResultKey}.png`;
    const file = new File([blob], fileName, { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "我的宝石测试结果",
        text: "测测你是哪种宝石"
      });
      saveHint.textContent = "长图已生成，可在分享面板保存到相册。";
    } else {
      downloadBlob(blob, fileName);
      saveHint.textContent = "长图已下载。手机端可从下载项保存到相册。";
    }
  } catch (error) {
    saveHint.textContent = "长图生成失败，请刷新后再试一次。";
    console.error(error);
  } finally {
    saveImageBtn.disabled = false;
    saveImageBtn.textContent = "保存结果长图";
  }
}

async function createResultPosterBlob(resultKey, scores) {
  const result = GEM_RESULTS[resultKey];
  const sortedScores = GEM_KEYS
    .map((key) => [key, scores[key]])
    .sort((a, b) => b[1] - a[1]);
  const maxScore = Math.max(...Object.values(scores), 1);
  const canvas = document.createElement("canvas");
  const width = 1080;
  const height = 1920;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  drawPosterBackground(ctx, width, height, result.colors);

  ctx.textAlign = "center";
  ctx.fillStyle = "#d9c7ff";
  ctx.font = "500 24px 'Noto Serif SC', serif";
  ctx.letterSpacing = "4px";
  ctx.fillText("MIDNIGHT GEM TEST", width / 2, 92);
  ctx.letterSpacing = "0px";

  const image = await loadImage(result.image);
  const imageSize = 560;
  drawRoundedImage(ctx, image, (width - imageSize) / 2, 136, imageSize, imageSize, 44);

  ctx.fillStyle = "#b9a8cf";
  ctx.font = "400 26px 'Noto Serif SC', serif";
  ctx.fillText("你的宝石是", width / 2, 760);

  ctx.fillStyle = "#fffaf4";
  ctx.font = "600 64px 'Noto Serif SC', serif";
  ctx.fillText(result.name, width / 2, 840);

  ctx.fillStyle = "#eee4ff";
  ctx.font = "400 34px 'Noto Serif SC', serif";
  wrapCanvasText(ctx, result.title, width / 2, 908, 820, 50, "center");

  drawDivider(ctx, 170, 1012, 740);

  ctx.fillStyle = "#f5dfb5";
  ctx.font = "400 31px 'Noto Serif SC', serif";
  let y = wrapCanvasText(ctx, result.poem, width / 2, 1070, 820, 52, "center");

  drawDivider(ctx, 170, y + 38, 740);
  y += 104;

  ctx.fillStyle = "#dcd3ef";
  ctx.font = "400 29px 'Noto Serif SC', serif";
  y = wrapCanvasText(ctx, result.description, 190, y, 700, 52, "left");

  y += 74;
  ctx.fillStyle = "#bfa4ff";
  ctx.font = "500 27px 'Noto Serif SC', serif";
  ctx.textAlign = "center";
  ctx.fillText("宝石能量分布", width / 2, y);
  y += 54;

  sortedScores.forEach(([key, value]) => {
    const pct = value / maxScore;
    drawScoreBar(ctx, GEM_RESULTS[key].name, value, pct, 138, y, 804, key === resultKey);
    y += 46;
  });

  ctx.fillStyle = "rgba(220, 205, 245, .72)";
  ctx.font = "400 22px 'Noto Serif SC', serif";
  ctx.textAlign = "center";
  ctx.fillText("测测你是哪种宝石", width / 2, height - 70);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Canvas export failed"));
    }, "image/png", 1);
  });
}

function drawPosterBackground(ctx, width, height, colors) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#060411");
  gradient.addColorStop(.48, "#120820");
  gradient.addColorStop(1, "#050814");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  drawGlow(ctx, width * .22, height * .16, 450, colors[0], .26);
  drawGlow(ctx, width * .78, height * .34, 520, colors[1], .18);
  drawGlow(ctx, width * .52, height * .86, 600, colors[0], .13);

  ctx.fillStyle = "rgba(255,255,255,.38)";
  for (let i = 0; i < 120; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = Math.random() * 1.8 + .5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGlow(ctx, x, y, radius, color, alpha) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, hexToRgba(color, alpha));
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function drawDivider(ctx, x, y, width) {
  const gradient = ctx.createLinearGradient(x, y, x + width, y);
  gradient.addColorStop(0, "rgba(255,255,255,0)");
  gradient.addColorStop(.5, "rgba(238,214,255,.34)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + width, y);
  ctx.stroke();
}

function drawRoundedImage(ctx, image, x, y, width, height, radius) {
  ctx.save();
  roundedRectPath(ctx, x, y, width, height, radius);
  ctx.clip();
  ctx.drawImage(image, x, y, width, height);
  ctx.restore();

  ctx.strokeStyle = "rgba(255,255,255,.24)";
  ctx.lineWidth = 2;
  roundedRectPath(ctx, x, y, width, height, radius);
  ctx.stroke();
}

function drawScoreBar(ctx, name, value, pct, x, y, width, isTop) {
  const labelWidth = 112;
  const valueWidth = 58;
  const barX = x + labelWidth + 24;
  const barWidth = width - labelWidth - valueWidth - 48;

  ctx.textAlign = "right";
  ctx.fillStyle = isTop ? "#fffaf4" : "#d8cdea";
  ctx.font = `${isTop ? "500" : "400"} 25px 'Noto Serif SC', serif`;
  ctx.fillText(name, x + labelWidth, y + 9);

  ctx.fillStyle = "rgba(255,255,255,.11)";
  roundedRectPath(ctx, barX, y - 9, barWidth, 12, 999);
  ctx.fill();

  const fillGradient = ctx.createLinearGradient(barX, y, barX + barWidth, y);
  fillGradient.addColorStop(0, "#7ddac4");
  fillGradient.addColorStop(.55, "#e8c679");
  fillGradient.addColorStop(1, "#d6a4ff");
  ctx.fillStyle = fillGradient;
  roundedRectPath(ctx, barX, y - 9, Math.max(8, barWidth * pct), 12, 999);
  ctx.fill();

  ctx.textAlign = "left";
  ctx.fillStyle = "#b8a9ce";
  ctx.font = "400 25px 'Noto Serif SC', serif";
  ctx.fillText(String(value), barX + barWidth + 24, y + 9);
}

function roundedRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, align) {
  ctx.textAlign = align;
  let line = "";
  const chars = Array.from(text);

  chars.forEach((char) => {
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = char;
      y += lineHeight;
    } else {
      line = testLine;
    }
  });

  if (line) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }

  return y;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
