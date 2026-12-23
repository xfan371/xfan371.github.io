// The letter marks the A option. B always points to the opposite pole.
// Lowercase a/t distinguish the suffix from Thinking (T).
const pairs = ["EI", "SN", "TF", "JP", "at"];
const scenes = [
  [
    "I",
    "连上几节课，终于有一小时空档。怎么过更能恢复精神？",
    "戴上耳机，自己绕操场走一圈",
    "找朋友一起散步，交换今天的趣事",
  ],
  [
    "S",
    "第一次用剪辑软件，你想先看哪种教程？",
    "跟着一个具体片段，一步步剪完",
    "先弄懂时间线、素材和轨道之间的关系",
  ],
  [
    "F",
    "社团只有一个外出名额，两名同学都很合适。你先考虑？",
    "这次机会对各自意味着什么",
    "用哪套共同标准来比较更公平",
  ],
  [
    "P",
    "周末去邻市玩，两种安排都不影响预算。你更喜欢？",
    "只订往返票，到了再看去哪儿",
    "先选好想去的店，串成一条路线",
  ],
  [
    "E",
    "有个模糊的选题，怎么让想法成形？",
    "找人聊着聊着，思路就清楚了",
    "自己先写写画画，想清楚再聊",
  ],
  [
    "N",
    "走出电影院，你想聊的第一件事是？",
    "结尾的镜头可能暗示了什么",
    "哪段对白或哪个画面最让人难忘",
  ],
  [
    "T",
    "两位队友对分工有异议，你会先问？",
    "各自的任务量和难度差在哪儿",
    "各自最在意什么、担心什么",
  ],
  [
    "J",
    "两门选修课都能选，离截止还有一周。你倾向于？",
    "选定一门，其他时间好安排",
    "再听听反馈，给自己留着选择",
  ],
  [
    "I",
    "读完一本特别喜欢的书，你最想做的是？",
    "独自回味，记几段只给自己看的感想",
    "找个也读过的人痛快地聊一场",
  ],
  [
    "N",
    "逛毕业设计展时，什么更能留住你？",
    "同一种创意还能用到哪些地方",
    "作品现场运行的细节和实际效果",
  ],
  [
    "F",
    "同学申请破例延迟交稿，你更看重？",
    "这次的具体处境和决定对人的影响",
    "同类申请能否按一致的原则处理",
  ],
  [
    "P",
    "要做一份作品集，你比较享受哪种过程？",
    "边挑作品边试排，目录跟着内容走",
    "先定好目录和页数，再逐页填充",
  ],
  [
    "E",
    "碰到一段难懂的内容，你更愿意？",
    "和同伴边问边答，把它说通",
    "自己安静地推演一遍，把它想通",
  ],
  [
    "S",
    "朋友问起你住过的民宿，你习惯先讲？",
    "窗外能看见什么，房间里摆了什么",
    "它让你联想到哪部电影或哪种生活",
  ],
  [
    "T",
    "帮朋友比较两份实习，你会从哪里开始？",
    "把两份工作的条件和取舍列清楚",
    "聊聊哪份工作更贴近朋友看重的生活",
  ],
  [
    "J",
    "假期里完全自由的一天，怎样更自在？",
    "早上就知道下午和晚上各要做什么",
    "让上一件事自然决定下一件事",
  ],
  [
    "E",
    "一周都在独立完成作业。周五晚上你更期待？",
    "去热闹的市集，跟人打打交道",
    "留在自己的小空间里做喜欢的事",
  ],
  [
    "S",
    "听同学介绍一款新工具，你更想先知道？",
    "实际用过哪些功能，具体效果如何",
    "背后的思路是什么，未来可能改变什么",
  ],
  [
    "F",
    "班级要换活动场地，你先评估？",
    "不同同学到新场地会有什么感受和困难",
    "费用、容量和交通是否符合统一要求",
  ],
  [
    "P",
    "新项目刚开始，两个方向都有可行性。你希望？",
    "两个方向都试一试，再慢慢收拢",
    "先确定主方向，集中精力推进",
  ],
  [
    "I",
    "在讨论课上冒出新点子，你比较习惯？",
    "在脑中整理好，再一次说出来",
    "先抛出一个开头，和大家接着想",
  ],
  [
    "N",
    "看到一组校园消费记录，你首先注意？",
    "不同月份之间有没有隐藏规律",
    "哪几笔花费最显眼，具体买了什么",
  ],
  [
    "T",
    "给同学的项目提意见时，你首先会想？",
    "它离预定目标还差哪些环节",
    "作者最想表达什么，哪些反馈对他有帮助",
  ],
  [
    "J",
    "朋友提议下周聚餐，你更喜欢群里怎么定？",
    "趁现在把时间地点敲定",
    "先约个大概，到时根据大家的状态选",
  ],
  [
    "E",
    "一个难题刚解决，哪种庆祝方式更对味？",
    "马上找人分享解开的那一刻",
    "先独自享受一会儿这份满足",
  ],
  [
    "N",
    "接手一本旧笔记，你想先翻哪里？",
    "思维导图，看看知识点如何串起来",
    "典型例题，看看每一步是怎么做的",
  ],
  [
    "F",
    "给互助小组定规则，你更希望它首先做到？",
    "能照顾不同成员各自重视的需要",
    "不同人执行时也能得出一致的判断",
  ],
  [
    "P",
    "做一个没有硬性要求的个人网站，你会？",
    "先做最想做的一页，看它会长成什么样",
    "先把栏目规划好，按清单逐项实现",
  ],
];
scenes.push(
  [
    "t",
    "面试结束后，有个问题答得不够顺。回去路上你更可能……",
    "在心里试几遍别的回答，还是有点在意",
    "知道下次可以怎么说，先去吃顿好的",
  ],
  [
    "a",
    "作品发出去半天，群里一直没人回。你先想到？",
    "可能大家在忙，我自己还挺满意",
    "是不是有哪里不太好，想再翻出来看看",
  ],
  [
    "a",
    "做展示时念错一个词，你纠正后通常……",
    "很快回到内容本身",
    "讲下一段时还会想刚才大家注意到没",
  ],
  [
    "t",
    "看到同学做出了很亮眼的作品，哪种感觉更熟悉？",
    "忍不住对照自己的进度，想赶紧追上",
    "觉得挺有启发，自己的节奏也还不错",
  ],
  [
    "t",
    "老师说「整体不错，有个小细节可以调」。当天晚上你更容易想起？",
    "那个细节，想再琢磨怎么改",
    "整体方向没问题，可以踏实一点了",
  ],
  [
    "a",
    "第一次独自负责一件没做过的事，准备妥当之后……",
    "相信碰到意外也能应付",
    "还是会担心漏了什么，多确认几次才安心",
  ],
  [
    "t",
    "一个自己很满意的方案落选了。过几天再想起时……",
    "还想弄清自己哪里判断错了",
    "这次没选上，但依旧认可当时的想法",
  ],
);
const poles = {
  a: "笃定",
  t: "敏感",
  E: "外向",
  I: "内向",
  S: "实感",
  N: "直觉",
  T: "思考",
  F: "情感",
  J: "判断",
  P: "感知",
};
const sketches = {
  ISTJ: "把靠谱的经验写成一份可复用的清单",
  ISFJ: "默默记下每个人的小习惯，提前安排好细节",
  INFJ: "从没说完的话里，听出大家想走的方向",
  INTJ: "先在脑海里搭出全局，再排出实现的路径",
  ISTP: "安静地拆开难题，试出一个能用的办法",
  ISFP: "跟着自己的感受，捕捉眼前值得留下的细节",
  INFP: "把在意的事，写进一个还在生长的故事",
  INTP: "一个人琢磨问题，总想试试另一种解释",
  ESTP: "到现场看看，边动手边找突破口",
  ESFP: "留意身边人的反应，让平常的聚会有点惊喜",
  ENFP: "聊着聊着，把别人的一句话变成新点子",
  ENTP: "在讨论里换个前提，看看还能推导出什么",
  ESTJ: "把大家手头的信息拼起来，定出下一步",
  ESFJ: "把每个人的实际需要都安排进计划里",
  ENFJ: "和大家聊出共同的期待，再一起把事情推起来",
  ENTJ: "从讨论里抓住关键目标，带着团队定路线",
};
function typeScores(answers) {
  return pairs.map((pair) =>
    scenes.reduce(
      (sum, [a], i) =>
        sum + (pair[0] === a ? 1 : pair[1] === a ? -1 : 0) * answers[i],
      0,
    ),
  );
}
const typeCode = (s) =>
  s
    .map(
      (v, i) =>
        (i === 4 ? "-" : "") +
        (v === 0 ? "X" : pairs[i][v > 0 ? 0 : 1].toUpperCase()),
    )
    .join("");
$("#types").onclick = () => {
  const answers = [];
  let pos = 0,
    editing = false;
  function page(html) {
    panel.innerHTML = html;
    const h = panel.querySelector("h3");
    h.tabIndex = -1;
    h.focus();
    modal.scrollTop = 0;
  }
  modal.showModal();
  page(
    `<small>偏好探索　/　35 个日常场景</small><h3>如果不用交出标准答案呢？</h3><p>想想平时更自然的反应，而不是你认为自己应该做的事。每题有两种做法，你可以偏向一边，也可以选「差不多」。</p><p>参考 <a href="https://www.myersbriggs.org/my-mbti-personality-type/the-mbti-preferences/" target="_blank" rel="noopener">MBTI® 四组偏好说明</a>，另加 7 题探索面对反馈的方式。<a href="https://www.16personalities.com/articles/our-theory" target="_blank" rel="noopener">A/T 后缀</a>不是经典 MBTI 维度。题目和计分为本站原创，未经信效度验证，并非官方测评。</p><small>仅供自我探索 · 关闭即清空，不上传答案</small><div class="row"><button class="pink" id="go">开始 →</button></div>`,
  );
  $("#go").onclick = ask;
  function ask() {
    const [, title, a, b] = scenes[pos];
    page(
      `<small>16 型人格　/　${pos + 1} / ${scenes.length}</small><progress max="${scenes.length}" value="${pos + 1}"></progress><h3>${title}</h3><p><b>A　</b>${a}</p><p><b>B　</b>${b}</p><div id="choices"></div><div class="row"><button id="back" ${editing || pos ? "" : "disabled"}>${editing ? "不改，返回报告" : "← 上一题"}</button><small>选更像平时的你</small></div>`,
    );
    ["明显偏 A", "稍偏 A", "差不多", "稍偏 B", "明显偏 B"].forEach(
      (text, i) => {
        const b = document.createElement("button");
        b.textContent = text;
        b.className = "option" + (answers[pos] === 2 - i ? " selected" : "");
        b.onclick = () => {
          answers[pos++] = 2 - i;
          if (editing || pos === scenes.length) {
            editing = false;
            finish();
          } else ask();
        };
        $("#choices").append(b);
      },
    );
    $("#back").onclick = () => {
      if (editing) {
        editing = false;
        finish();
        return;
      }
      pos--;
      ask();
    };
  }
  function finish() {
    const scores = typeScores(answers),
      code = typeCode(scores),
      base = code.slice(0, 4);
    const notes = [
      ["交流时更容易理清头绪", "先独自整理，再拿出来聊"],
      ["先看具体例子和实际效果", "先找整体框架和潜在联系"],
      ["做决定先对齐标准", "做决定先了解各自的处境"],
      ["早点定下来会更自在", "更喜欢留出调整的空间"],
      ["反馈不太容易动摇自己的判断", "更容易注意到反馈，反复琢磨细节"],
    ];
    const pick = (i, left, right, even) =>
      scores[i] > 0 ? left : scores[i] < 0 ? right : even;
    const study = pick(
      1,
      "学新工具时，你可能更愿意照着一段真实素材，先剪出十秒成片。下一步不妨问：换一段素材，这个办法还管用吗？",
      "接触新工具时，你可能想先弄明白各部分怎样配合。画好框架后，试着用一段真实素材验一验。",
      "例子和框架都派得上用场。试试先看一遍演示，再用自己的话总结原理。",
    );
    const team =
      pick(
        0,
        "你可能喜欢把半成形的点子抛出来，边聊边补全。",
        "你可能更喜欢先写一版思路，再跟同伴碰头。",
        "有时你在讨论里找思路，有时需要自己想一轮。",
      ) +
      pick(
        2,
        "分工时，除了核对任务量，也可以问一句：这周谁的时间特别紧？",
        "分工时，你会留意每个人的处境。把大家同意的分工标准也写下来，之后更容易调整。",
        "分工有争议时，可以把共同标准和个人困难放到一起看。",
      );
    const review = pick(
      4,
      "你比较能把一次失误留在当下。面试结束后，可以趁记忆还新，记下一个值得调整的细节。",
      "你可能会在回去的路上继续打磨某个回答。试试只写两行：一句下次想怎么说，一句这次说得不错的地方。",
      "有的反馈你很快就能放下，有的会想很久。下次不妨观察一下，差别在于谁说的，还是事情本身？",
    );
    const blocks = scores
      .map((v, i) => {
        const [l, r] = pairs[i];
        const rows = scenes
          .map(([first, q, a, b], j) => {
            if (!pairs[i].includes(first)) return "";
            const n = answers[j],
              side = n > 0 ? first : first === l ? r : l;
            return `<button class="answer" data-q="${j}"><small>第 ${j + 1} 题 · ${n ? side.toUpperCase() + " +" + Math.abs(n) : "两边不加分"}　修改 ↗</small><br>${q}<br><small>${n > 0 ? a : n < 0 ? b : "差不多"}</small></button>`;
          })
          .join("");
        return `<div class="metric"><strong>${l.toUpperCase()} ${poles[l]}</strong><b>${v ? "偏 " + (v > 0 ? l : r).toUpperCase() + " · " + Math.abs(v) + " 分" : "持平"}</b><strong>${poles[r]} ${r.toUpperCase()}</strong></div><div class="axis" style="--point:${50 - (v * 50) / 14}%"></div><small>${pick(i, ...notes[i], "这组两边得分相同，先保留两种可能")}${v && Math.abs(v) <= 2 ? " · 很接近" : ""}</small><details class="breakdown"><summary>回看 ${pairs[i].toUpperCase().split("").join(" / ")} 的 7 个选择</summary>${rows}</details>`;
      })
      .join("");
    page(
      `<small>五维偏好　/　本站原创 · 非官方</small><h3 class="code">${code}</h3>${sketches[base] ? `<p>${sketches[base]}。</p>` : ""}${code.includes("X") ? "<p>X 代表两边同分，不必勉强选一边。</p>" : ""}<small>后缀 A / T 描述面对压力与反馈时的反应，和第三位的 T（思考）无关。</small>${blocks}<h4>学点新东西</h4><p>${study}</p><h4>和别人做项目</h4><p>${team}</p><p>${pick(3, "你更倾向于先把关键节点定下来。给中间留一次换方案的机会，计划也能有弹性。", "你更倾向于边试边调。可以先约好哪天看第一版，至于怎么做，留给自己发挥。", "试试固定交付时间，把中间的做法留给自己决定。")}</p><h4>面试结束，在回去的路上</h4><p>${review}</p><details><summary>分差怎么看？</summary>每组独立计分，明显偏向加 2 分，稍偏加 1 分，中间不加分。两边相减，最大分差 14 分。差 1–2 分时，改一道题就可能改变结果。分差不是概率，也不能说明你比以前更成熟。</details><div class="row"><button id="restart">重新测一次</button><button class="pink" id="done">完成</button></div>`,
    );
    panel.querySelectorAll(".answer").forEach(
      (b) =>
        (b.onclick = () => {
          pos = Number(b.dataset.q);
          editing = true;
          ask();
        }),
    );
    $("#restart").onclick = () => {
      pos = 0;
      answers.length = 0;
      ask();
    };
    $("#done").onclick = () => modal.close();
  }
};
