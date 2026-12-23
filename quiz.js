const quizzes = [
  {
    name: "你的内心天气预报",
    bg: "#d7ebfc",
    tag: "最近的心情是什么天气？",
    questions: [
      [
        "醒来发现今天不用早起，你会……",
        "拉开窗帘看看太阳",
        "翻个身，梦还没做完",
        "约人一起吃个早午饭",
      ],
      [
        "最近最想收到哪条消息？",
        "「好消息，事情解决了！」",
        "「不用急，慢慢来。」",
        "「开门，我带了好吃的。」",
      ],
      [
        "脑袋里现在最像哪个地方？",
        "刚通风的房间",
        "起了雾的车窗",
        "人来人往的小站",
      ],
      [
        "给今晚加点背景音吧。",
        "轻快的吉他",
        "窗外淅淅沥沥的雨",
        "客厅里的说笑声",
      ],
      [
        "如果能给明天留一样东西？",
        "一张去远处的车票",
        "一段没人安排的时间",
        "和某个人的约定",
      ],
    ],
    results: [
      [
        "晴，适合出走",
        "你选了不少带着新鲜感的画面。要不要趁着这点好奇，换条没走过的路去吃晚饭？",
      ],
      [
        "薄雾，宜慢行",
        "安静的选项似乎很合你的心意。今天可以把一小段时间空出来，连「好好休息」都不用打卡。",
      ],
      [
        "局部有糖果雨",
        "这份天气里有不少人间烟火。给那个突然想到的人发张照片吧，不用特意找开场白。",
      ],
    ],
  },
  {
    name: "你是哪一种 Bug？",
    bg: "#ffd8df",
    tag: "正在尝试修复自己…",
    questions: [
      [
        "打开电脑的十秒后，你在……",
        "想我开电脑干嘛来着",
        "纠结要先做哪件事",
        "等自己进入状态",
      ],
      [
        "群里有人问「在吗」？",
        "看见了，忘了回",
        "在想回「嗯」还是「咋啦」",
        "明天回一个「刚看到」",
      ],
      [
        "快交作业了，最怕什么？",
        "找不到最终版",
        "最终版还有十八个版本",
        "上传进度停在 99%",
      ],
      [
        "点外卖时你最像……",
        "翻了半天，忘了想吃啥",
        "两家店反复横跳",
        "选好时已经打烊",
      ],
      [
        "你想要一个什么快捷键？",
        "一键找回刚才的念头",
        "一键替我决定",
        "一键延长截止时间",
      ],
    ],
    results: [
      [
        "404 Not Found",
        "人到了，想法还在路上。去拿杯水，说不定灵感就在饮水机旁边等你。",
      ],
      [
        "Infinite Loop",
        "两个都好，再看一眼。再看一眼。再看……这次先随便挑一个，给循环加个出口吧。",
      ],
      [
        "Timeout",
        "你的启动画面比别人长一点。试试看只打开文档、写个标题，剩下的等加载完再说。",
      ],
    ],
  },
  {
    name: "如果灵魂有颜色",
    bg: "#e5daf8",
    tag: "调一杯属于你的颜色。",
    questions: [
      [
        "推开一扇门，你希望看到？",
        "花开满窗的面包房",
        "月亮下的游乐园",
        "刚下过雨的树林",
      ],
      [
        "旅行箱里偷偷多了……",
        "一本旧相册",
        "一瓶会发光的沙子",
        "一枚圆润的石头",
      ],
      [
        "挑一种超能力。",
        "把拥抱装进口袋",
        "可以随时进入梦境",
        "让周围安静十分钟",
      ],
      [
        "放在桌角的宝贝是？",
        "朋友写的卡片",
        "奇形怪状的摆件",
        "一盆新长出叶子的植物",
      ],
      [
        "给这一天选个结尾。",
        "一起分一块蛋糕",
        "在屋顶等流星",
        "沿河边慢慢回家",
      ],
    ],
    results: [
      [
        "蜜桃粉",
        "你捡起了故事里那些有温度的小东西。今天的颜色，像拆开一封寄给你的手写信。",
        "#ffd2cc",
      ],
      [
        "星云紫",
        "你选了一条现实里不太常见的路线。请保留这点奇思妙想，下次做梦说不定用得上。",
        "#e0d4ff",
      ],
      [
        "薄荷青",
        "你的选择里藏着微风和树影。把窗户开一条缝，让今天也透一透气。",
        "#bce8d8",
      ],
    ],
  },
];
const $ = (s) => document.querySelector(s),
  modal = $("dialog"),
  panel = $("#panel");
quizzes.forEach((q, i) => {
  const b = document.createElement("button");
  b.className = "card";
  b.innerHTML = `<small><em style="background:${q.bg}"></em>趣味 · 0${i + 1}　/　5 题</small><strong>${q.name} ↗</strong><small>${q.tag}</small>`;
  b.onclick = () => start(q);
  $("#cards").append(b);
});
$("#random").onclick = () =>
  start(quizzes[Math.floor(Math.random() * quizzes.length)]);
$(".close").onclick = () => modal.close();
function start(q) {
  let index = 0,
    votes = [];
  const order = q.questions.map((_, i) => [0, 1, 2].map((j) => (j + i) % 3));
  function ask() {
    const question = q.questions[index];
    panel.innerHTML = `<small>${q.name}　${index + 1} / ${q.questions.length}</small><progress max="${q.questions.length}" value="${index + 1}"></progress><h3 tabindex="-1">${question[0]}</h3><div id="options"></div><div class="row"><button id="prev" ${index ? "" : "disabled"}>← 上一题</button><small>仅供娱乐 · 不上传答案</small></div>`;
    for (const v of order[index]) {
      const b = document.createElement("button");
      b.textContent = question[v + 1];
      b.className = "option" + (votes[index] === v ? " selected" : "");
      b.onclick = () => {
        votes[index] = v;
        if (++index === q.questions.length) show(q, score(votes));
        else ask();
      };
      $("#options").append(b);
    }
    $("#prev").onclick = () => {
      index--;
      ask();
    };
    $("dialog h3").focus();
  }
  if (!modal.open) modal.showModal();
  ask();
}
function score(votes) {
  const count = [0, 0, 0];
  votes.forEach((v) => count[v]++);
  return votes
    .slice()
    .reverse()
    .find((v) => count[v] === Math.max(...count));
}
function show(q, i) {
  const [title, description] = q.results[i];
  panel.innerHTML = `<small>趣味测试　/　${q.name}</small><h2>${title}</h2><p>${description}</p><button class="pink" id="again">再来一次</button>`;
  $("#again").onclick = () => start(q);
  $("#again").focus();
}
