(function () {
  var questions = [
    {
      title: "检测项 01",
      text: "早上工作群 99+ 亮起来，你的灵魂弹出什么提示？",
      answers: [
        { text: "装作没看见，但灵魂已读", score: 5 },
        { text: "只搜有没有人 @我，主打精准受伤", score: 14 },
        { text: "手指比脑子先打出“收到”", score: 22 },
        { text: "脑内自动开了一个需求评审会", score: 30 }
      ]
    },
    {
      title: "检测项 02",
      text: "听到“简单同步一下”，你的脑内翻译器会变成？",
      answers: [
        { text: "三句话结束的都市传说", score: 4 },
        { text: "先收藏一个精神逃生出口", score: 14 },
        { text: "PPT 正在远方赶来", score: 24 },
        { text: "今晚月色适合写会议纪要", score: 30 }
      ]
    },
    {
      title: "检测项 03",
      text: "你最常用的工位保护色是哪一句？",
      answers: [
        { text: "我先看一下，先把灵魂藏起来", score: 12 },
        { text: "这个我再确认下，确认我还活着", score: 22 },
        { text: "收到我对齐一下，先对齐地球自转", score: 30 },
        { text: "我直接说大白话，主打一个清澈", score: 4 }
      ]
    },
    {
      title: "检测项 04",
      text: "下班前 5 分钟新需求敲门，你的身体反应是？",
      answers: [
        { text: "明天也有太阳，今天先放过人类", score: 8 },
        { text: "表情稳定，CPU 风扇起飞", score: 18 },
        { text: "手在键盘，心在门口", score: 25 },
        { text: "顺手建了计划表，人生进入灰度发布", score: 32 }
      ]
    },
    {
      title: "检测项 05",
      text: "你的午休更像哪种神秘仪式？",
      answers: [
        { text: "吃饭散步，短暂恢复人类形态", score: 3 },
        { text: "闭眼休息，耳朵仍在监听消息", score: 14 },
        { text: "睡前还在排期，梦里拉甘特图", score: 24 },
        { text: "午休只是换个姿势参加空气会议", score: 32 }
      ]
    },
    {
      title: "检测项 06",
      text: "看到表格的一瞬间，你的身体加载了什么插件？",
      answers: [
        { text: "它只是格子，我还是自由的", score: 6 },
        { text: "下意识冻结首行，冻结不了人生", score: 16 },
        { text: "开始检查口径，眼神变成公式", score: 25 },
        { text: "想给人生也加筛选器和条件格式", score: 31 }
      ]
    },
    {
      title: "检测项 07",
      text: "你现在的灵魂电量显示为？",
      answers: [
        { text: "80%，还能做一个有礼貌的人", score: 2 },
        { text: "50%，省电模式但还能微笑", score: 13 },
        { text: "25%，靠咖啡和幻想续航", score: 24 },
        { text: "5%，但外壳显示运行正常", score: 33 }
      ]
    },
    {
      title: "检测项 08",
      text: "如果给今天贴一个状态标签，会是什么？",
      answers: [
        { text: "今天不做工位盆栽", score: 4 },
        { text: "本人缓慢加载，请勿连点", score: 15 },
        { text: "收到收到，但灵魂正在漂移", score: 24 },
        { text: "已入味，建议开窗通风并播放快乐", score: 34 }
      ]
    }
  ];

  var results = [
    {
      min: 0,
      title: "下班保护区居民",
      stamp: "未入味",
      sticker: "./img/2_1040g3k831pphies9kkbg5p84rrjln8ja1uuh3q0!nd_dft_wlteh_jpg_3.jpeg",
      tags: ["生活信号正常", "工牌还没腌透"],
      symptom: "你身上的班味还很淡，像刚出厂的工牌贴膜，连“我先看一下”都带着清澈回声。",
      advice: "继续保持边界感。今日处方：准点离线，给快乐开一个独立窗口，不参与任何同步。"
    },
    {
      min: 26,
      title: "工位浅烤薯条",
      stamp: "微入味",
      sticker: "./img/8_1040g008320h34ld15c3g4a13hbgh69a1q8l6db0!nd_dft_wgth_jpg_3.jpeg",
      tags: ["收到反射轻微", "灵魂偶尔离线"],
      symptom: "你已经学会用“我看一下”给自己套盾，但灵魂还没完全入职，偶尔会在下班点偷偷弹窗。",
      advice: "今日建议：做一件完全没有 KPI 的事。比如发呆、散步、认真吃饭，让大脑退出群聊。"
    },
    {
      min: 56,
      title: "同步语系进化人",
      stamp: "已入味",
      sticker: "./img/16_1040g00831r7m4oq7ng6g5ofd58rk19bnfmic980!nd_dft_wlteh_jpg_3.jpeg",
      tags: ["会议耐受异常", "闭环指数升高"],
      symptom: "你的语言系统已加载同步、拉齐、闭环、沉淀，听到“简单”会自动生成三层风险提示。",
      advice: "今晚请勿复盘人生。建议远离工作群 30 分钟，给灵魂做一次无意义但必要的缓存清理。"
    },
    {
      min: 81,
      title: "班味浓缩罐头",
      stamp: "浓缩版",
      sticker: "./img/22_1040g00831r7m4oq7ng2g5ofd58rk19bnja1ftb8!nd_dft_wgth_jpg_3.jpeg",
      tags: ["下班信号失联", "建议立即通风"],
      symptom: "你不是在上班，就是在为下一次上班预热；表面像人类，后台其实开着十八个待办进程。",
      advice: "立即启动去班味护理：关掉消息提醒，摄入奶茶/音乐/散步三选一，把自己从工位缓存里拔出来。"
    }
  ];

  var memePool = [
    "./img/0_1040g3k831pphies9kkc05p84rrjln8jak28riug!nd_dft_wlteh_jpg_3.jpeg",
    "./img/1_1040g3k831pphies9kk905p84rrjln8jaq962b1o!nd_dft_wlteh_jpg_3.jpeg",
    "./img/2_1040g3k831pphies9kkbg5p84rrjln8ja1uuh3q0!nd_dft_wlteh_jpg_3.jpeg",
    "./img/3_1040g3k831pphies9kkb05p84rrjln8jai3hprh0!nd_dft_wlteh_jpg_3.jpeg",
    "./img/4_1040g3k831pphies9kk9g5p84rrjln8jaktffrd0!nd_dft_wlteh_jpg_3.jpeg",
    "./img/5_1040g3k831pphies9kkd05p84rrjln8jadkksd18!nd_dft_wlteh_jpg_3.jpeg",
    "./img/6_1040g3k831pphies9kkcg5p84rrjln8jaro5n1vg!nd_dft_wlteh_jpg_3.jpeg",
    "./img/7_1040g3k831pphiep84kdg5p84rrjln8jau4vmi20!nd_dft_wgth_jpg_3.jpeg",
    "./img/8_1040g008320h34ld15c3g4a13hbgh69a1q8l6db0!nd_dft_wgth_jpg_3.jpeg",
    "./img/9_1040g008320h34ld15c304a13hbgh69a1sjfqejg!nd_dft_wgth_jpg_3.jpeg",
    "./img/10_1040g008320h34ld15c2g4a13hbgh69a1urj1728!nd_dft_wgth_jpg_3.jpeg",
    "./img/11_1040g008320h34ld15c204a13hbgh69a192l0q9g!nd_dft_wgth_jpg_3.jpeg",
    "./img/12_1040g008320h34ld15c1g4a13hbgh69a1ctid73o!nd_dft_wgth_jpg_3.jpeg",
    "./img/13_1040g008320h34ld15c104a13hbgh69a1661nfb8!nd_dft_wgth_jpg_3.jpeg",
    "./img/14_1040g008320h34ld15c0g4a13hbgh69a1uk7d5mg!nd_dft_wgth_jpg_3.jpeg",
    "./img/15_1040g008320h34ld15c004a13hbgh69a1m46nr4g!nd_dft_wgth_jpg_3.jpeg",
    "./img/16_1040g00831r7m4oq7ng6g5ofd58rk19bnfmic980!nd_dft_wlteh_jpg_3.jpeg",
    "./img/17_1040g00831r7m4oq7ng005ofd58rk19bns8697kg!nd_dft_wgth_jpg_3.jpeg",
    "./img/18_1040g00831r7m4oq7ng405ofd58rk19bnptaicm8!nd_dft_wgth_jpg_3.jpeg",
    "./img/19_1040g00831r7m4oq7ng505ofd58rk19bndiqs3pg!nd_dft_wlteh_jpg_3.jpeg",
    "./img/20_1040g00831r7m4oq7ng4g5ofd58rk19bn7tb4u98!nd_dft_wlteh_jpg_3.jpeg",
    "./img/21_1040g00831r7m4oq7ng105ofd58rk19bn08jp100!nd_dft_wlteh_jpg_3.jpeg",
    "./img/22_1040g00831r7m4oq7ng2g5ofd58rk19bnja1ftb8!nd_dft_wgth_jpg_3.jpeg",
    "./img/23_1040g00831r7m4oq7ng3g5ofd58rk19bnrrg8eao!nd_dft_wgth_jpg_3.jpeg",
    "./img/24_1040g00831r7m4oq7ng305ofd58rk19bnv6qnf08!nd_dft_wlteh_jpg_3.jpeg",
    "./img/25_1040g00831r7m4oq7ng5g5ofd58rk19bn85bqeno!nd_dft_wlteh_jpg_3.jpeg",
    "./img/26_1040g00831r7m4oq7ng605ofd58rk19bnhje6rn0!nd_dft_wlteh_jpg_3.jpeg",
    "./img/27_1040g3k8320e0ponu5mag5oqa49aik9njs6s8pn8!nd_dft_wgth_jpg_3.jpeg",
    "./img/28_1040g3k8320e0ponu5ma05oqa49aik9njccp7crg!nd_dft_wgth_jpg_3.jpeg",
    "./img/29_1040g3k8320e0ponu5m9g5oqa49aik9njkm106n8!nd_dft_wgth_jpg_3.jpeg",
    "./img/30_1040g3k8320e0ponu5m905oqa49aik9njela9fg0!nd_dft_wgth_jpg_3.jpeg",
    "./img/31_1040g3k8320e0ponu5m8g5oqa49aik9njt02445o!nd_dft_wgth_jpg_3.jpeg",
    "./img/32_1040g3k8320e0ponu5m805oqa49aik9njl39etco!nd_dft_wgth_jpg_3.jpeg",
    "./img/33_1040g3k8320e0ponu5m7g5oqa49aik9njr83t41g!nd_dft_wgth_jpg_3.jpeg",
    "./img/34_1040g3k8320e0ponu5m705oqa49aik9nj5bcp898!nd_dft_wgth_jpg_3.jpeg",
    "./img/35_1040g3k831fvd7158gc804a6nsojf3tau6tnbhso!nd_dft_wgth_jpg_3.jpeg",
    "./img/36_1040g3k831fvd7158gc704a6nsojf3taum0ksbp0!nd_dft_wgth_jpg_3.jpeg",
    "./img/37_1040g2sg31fvdalme0c804a6nsojf3taugltg8p0!nd_dft_wlteh_jpg_3.jpeg",
    "./img/38_1040g3k831fvd7158gc7g4a6nsojf3tau5p98198!nd_dft_wgth_jpg_3.jpeg",
    "./img/39_1040g3k831fvd5cakgcdg4a6nsojf3taukvg4v30!nd_dft_wgth_jpg_3.jpeg",
    "./img/40_1040g3k831fvd5cakgcd04a6nsojf3tauqaj3pjo!nd_dft_wgth_jpg_3.jpeg",
    "./img/41_1040g3k831fvd5cakgc8g4a6nsojf3tau38tjedg!nd_dft_wlteh_jpg_3.jpeg"
  ];

  var loadingMessages = [
    "分析工位残留气息中...",
    "校准“辛苦了”条件反射...",
    "读取下班灵魂完整度...",
    "生成去班味处方..."
  ];

  var barrageTexts = [
    "我先看一下",
    "收到反射 +1",
    "灵魂正在加载",
    "下班信号微弱",
    "简单同步一下",
    "工位空气采样中",
    "今天先这样",
    "别急我在闭环",
    "摸鱼波形稳定",
    "辛苦大家",
    "会议浓度过高",
    "建议立即通风",
    "千薪万苦",
    "我最近瘦了点，因为没吃老板画的饼",
    "早上到底是谁在好",
    "几百个月的宝宝也想辞职，但房租不允许我叛逆",
    "确诊为职场植物人：能听懂指令，但没有任何多余反应",
    "确诊为工位卡皮巴拉：活着，但一动不动",
    "在“好的收到”和“先别烦我”之间反复仰卧起坐",
    "我把自己种在工位上，等待一个退休的秋天",
    "已经疯了，不确定，再看看。哦，确定了，真疯了",
    "大师，到马年我们做马的日子会好过一点吗",
    "打工臭脸本人",
    "本人已上班，所有聊天业务全面开启",
    "完全不敢相信我现在的苦日子是我千辛万苦考出来的",
    "算了＝30000字怨气没发出来",
    "今日人设：下班走最快的那女的",
    "有钱的劳斯莱斯，没钱的劳死累死",
    "正义都能迟到，为什么上班不行",
    "上学放假要补课，上班放假要补班，都别想逃",
    "学平面设计，品坎坷人生",
    "太喜欢下班了，有种刑满释放的感觉",
    "钱虽然没挣着，倒也没白干，起码累着了",
    "当一天和尚撞一天钟，打一天破工发一天疯",
    "工资三瓜两枣，工位状态七零八落",
    "上班是复杂的、片面的、很痛很痛的",
    "一想到上班，我这火就噌地一下冒起来了",
    "我就知道其实我是进局子了，大家都在骗我说是在上班",
    "上班，我有十不上：我不上我不上我不上",
    "早知道有上班这回事，我就不下凡了",
    "身上肥肉不离不弃，口袋钞票薄情寡义",
    "年年打工年年愁，天天加班人发蔫",
    "上班就像低电量模式，一开机就知道今天不太行",
    "钱流向了不缺钱的人，班流向了既缺钱又缺爱的人",
    "小小牛马，收到收到",
    "不要跟我谈理想，我的理想是不上班"
  ];

  var state = {
    step: 0,
    score: 0
  };

  var barrageLayer = document.getElementById("vibeBarrage");
  var screens = document.querySelectorAll("[data-screen]");
  var questionTitle = document.getElementById("questionTitle");
  var questionCopy = document.getElementById("questionCopy");
  var answerList = document.getElementById("answerList");
  var stepCounter = document.getElementById("stepCounter");
  var progressBar = document.getElementById("progressBar");
  var scanHint = document.getElementById("scanHint");
  var loadingText = document.getElementById("loadingText");
  var scoreValue = document.getElementById("scoreValue");
  var resultTitle = document.getElementById("resultTitle");
  var resultStamp = document.getElementById("resultStamp");
  var memeImage = document.getElementById("memeImage");
  var evidenceImageA = document.getElementById("evidenceImageA");
  var evidenceImageB = document.getElementById("evidenceImageB");
  var evidenceImageC = document.getElementById("evidenceImageC");
  var evidenceTagA = document.getElementById("evidenceTagA");
  var evidenceTagB = document.getElementById("evidenceTagB");
  var symptomText = document.getElementById("symptomText");
  var adviceText = document.getElementById("adviceText");
  var reportNo = document.getElementById("reportNo");

  function showScreen(name) {
    screens.forEach(function (screen) {
      screen.classList.toggle("is-active", screen.getAttribute("data-screen") === name);
    });
  }

  function startQuiz() {
    state.step = 0;
    state.score = 0;
    renderQuestion();
    showScreen("quiz");
  }

  function restartToHome() {
    state.step = 0;
    state.score = 0;
    showScreen("hero");
  }

  function randomFrom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function pickRandomMemes(count) {
    var pool = memePool.slice();
    var picked = [];

    while (picked.length < count && pool.length > 0) {
      var index = Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(index, 1)[0]);
    }

    return picked;
  }

  function createBarrageItem() {
    if (!barrageLayer || barrageLayer.children.length > 16) {
      return;
    }

    var isMeme = Math.random() > 0.48;
    var item = document.createElement(isMeme ? "div" : "span");
    var top = 4 + Math.random() * 88;
    var duration = 9 + Math.random() * 8;
    var tilt = -8 + Math.random() * 16;
    var drift = -24 + Math.random() * 48;
    var opacity = isMeme ? 0.28 + Math.random() * 0.18 : 0.34 + Math.random() * 0.22;

    item.className = "barrage-item " + (isMeme ? "barrage-item--meme" : "barrage-item--text");
    item.style.setProperty("--track-y", String(top) + "%");
    item.style.setProperty("--duration", String(duration) + "s");
    item.style.setProperty("--tilt", String(tilt) + "deg");
    item.style.setProperty("--drift-y", String(drift) + "px");
    item.style.setProperty("--item-opacity", String(opacity));

    if (isMeme) {
      var image = document.createElement("img");
      image.src = randomFrom(memePool);
      image.alt = "";
      item.style.setProperty("--item-size", String(0.62 + Math.random() * 0.44) + "rem");
      item.appendChild(image);
    } else {
      item.textContent = randomFrom(barrageTexts);
      item.style.setProperty("--item-size", String(0.18 + Math.random() * 0.08) + "rem");
    }

    item.addEventListener("animationend", function () {
      item.remove();
    });
    barrageLayer.appendChild(item);
  }

  function initBarrage() {
    if (!barrageLayer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    for (var i = 0; i < 8; i += 1) {
      window.setTimeout(createBarrageItem, i * 260);
    }

    window.setInterval(createBarrageItem, 1050);
  }

  function renderQuestion() {
    var question = questions[state.step];
    var total = questions.length;
    var stepText = String(state.step + 1).padStart(2, "0") + "/" + String(total).padStart(2, "0");

    questionTitle.textContent = question.title;
    questionCopy.textContent = question.text;
    stepCounter.textContent = stepText;
    progressBar.style.width = String((state.step / total) * 100) + "%";
    scanHint.textContent = loadingMessages[state.step % loadingMessages.length];

    answerList.textContent = "";
    question.answers.forEach(function (answer, index) {
      var button = document.createElement("button");
      var indexNode = document.createElement("span");
      var textNode = document.createElement("span");

      button.type = "button";
      button.className = "answer-card";
      indexNode.className = "answer-index";
      textNode.className = "answer-text";

      indexNode.textContent = String.fromCharCode(65 + index);
      textNode.textContent = answer.text;
      button.appendChild(indexNode);
      button.appendChild(textNode);
      button.addEventListener("click", function () {
        chooseAnswer(answer.score);
      });

      answerList.appendChild(button);
    });
  }

  function chooseAnswer(score) {
    state.score += score;
    state.step += 1;

    if (state.step >= questions.length) {
      progressBar.style.width = "100%";
      showLoading();
      return;
    }

    renderQuestion();
  }

  function showLoading() {
    var messageIndex = 0;
    showScreen("loading");
    loadingText.textContent = loadingMessages[messageIndex];

    var timer = window.setInterval(function () {
      messageIndex += 1;
      loadingText.textContent = loadingMessages[messageIndex % loadingMessages.length];
    }, 520);

    window.setTimeout(function () {
      window.clearInterval(timer);
      renderResult();
      showScreen("result");
      rollMemeImage();
    }, 1800);
  }

  function rollMemeImage() {
    var rounds = 0;
    var maxRounds = 18;
    memeImage.classList.add("is-rolling");

    var timer = window.setInterval(function () {
      memeImage.src = randomFrom(memePool);
      rounds += 1;

      if (rounds >= maxRounds) {
        window.clearInterval(timer);
        memeImage.src = randomFrom(memePool);
        memeImage.classList.remove("is-rolling");
      }
    }, 68);
  }

  function renderResult() {
    var maxScore = questions.reduce(function (sum, question) {
      var max = question.answers.reduce(function (current, answer) {
        return Math.max(current, answer.score);
      }, 0);
      return sum + max;
    }, 0);
    var percent = Math.min(99, Math.max(8, Math.round((state.score / maxScore) * 100)));
    var result = results[0];

    results.forEach(function (item) {
      if (percent >= item.min) {
        result = item;
      }
    });

    scoreValue.textContent = String(percent) + "%";
    resultTitle.textContent = result.title;
    resultStamp.textContent = result.stamp;
    memeImage.src = randomFrom(memePool);
    var evidenceImages = pickRandomMemes(3);
    evidenceImageA.src = evidenceImages[0];
    evidenceImageB.src = evidenceImages[1];
    evidenceImageC.src = evidenceImages[2];
    evidenceTagA.textContent = result.tags[0];
    evidenceTagB.textContent = result.tags[1];
    symptomText.textContent = result.symptom;
    adviceText.textContent = result.advice;
    reportNo.textContent = "NO. BW-" + String(Date.now()).slice(-6);
  }

  document.querySelectorAll("[data-action='start']").forEach(function (button) {
    button.addEventListener("click", startQuiz);
  });

  document.querySelectorAll("[data-action='restart']").forEach(function (button) {
    button.addEventListener("click", restartToHome);
  });

  initBarrage();
})();
