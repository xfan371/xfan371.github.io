// IPIP Big-Five Factor Markers. Order and signs follow the official sample questionnaire.
const traits = [
  ["外向性", "在社交场合主动交谈、参与互动的倾向。"],
  ["宜人性", "关注他人感受、愿意为别人花时间的倾向。"],
  ["尽责性", "留意细节、按计划完成事情的倾向。"],
  ["情绪稳定性", "遇到压力时较能保持平稳的倾向。"],
  ["智性与想象力", "对观念、词汇和想象的兴趣与自我感受，不是智商。"],
];
// Negative keys indicate reverse scoring.
const items = [
  [1, "聚会时，我是活跃气氛的人。"],
  [-2, "我很少关心别人。"],
  [3, "我总是准备充分。"],
  [-4, "我很容易感到压力。"],
  [5, "我的词汇量很丰富。"],
  [-1, "我的话不多。"],
  [2, "我对别人感兴趣。"],
  [-3, "我把自己的东西随处乱放。"],
  [4, "我大多数时候都很放松。"],
  [-5, "我很难理解抽象的概念。"],
  [1, "我和别人在一起时感到自在。"],
  [-2, "我会出言侮辱别人。"],
  [3, "我留意细节。"],
  [-4, "我会为各种事情担心。"],
  [5, "我的想象很生动。"],
  [-1, "我习惯待在不显眼的位置。"],
  [2, "我能体谅别人的感受。"],
  [-3, "我会把事情弄得一团糟。"],
  [4, "我很少感到低落。"],
  [-5, "我对抽象的概念不感兴趣。"],
  [1, "我会主动开启谈话。"],
  [-2, "我对别人遇到的问题不感兴趣。"],
  [3, "我会立刻把杂事做完。"],
  [-4, "我很容易受到干扰。"],
  [5, "我有很棒的点子。"],
  [-1, "我没什么话可说。"],
  [2, "我心肠软。"],
  [-3, "我经常忘记把东西放回原处。"],
  [-4, "我很容易心烦。"],
  [-5, "我的想象力不太好。"],
  [1, "在聚会上，我会和很多不同的人交谈。"],
  [-2, "其实我对别人不太感兴趣。"],
  [3, "我喜欢井井有条。"],
  [-4, "我的心情经常变化。"],
  [5, "我理解事物很快。"],
  [-1, "我不喜欢引起别人的注意。"],
  [2, "我会为别人腾出时间。"],
  [-3, "我会逃避自己的职责。"],
  [-4, "我的情绪经常起伏不定。"],
  [5, "我会使用难懂的词语。"],
  [1, "我不介意成为大家关注的焦点。"],
  [2, "我能感受到别人的情绪。"],
  [3, "我按时间表行事。"],
  [-4, "我很容易被惹恼。"],
  [5, "我会花时间反思事情。"],
  [-1, "面对陌生人时我很安静。"],
  [2, "我能让别人感到自在。"],
  [3, "我对自己的工作要求严格。"],
  [-4, "我经常感到低落。"],
  [5, "我的脑子里充满了点子。"],
];
function totals(answers) {
  const scores = traits.map(() => 0);
  items.forEach(([key], i) => {
    scores[Math.abs(key) - 1] += key < 0 ? 6 - answers[i] : answers[i];
  });
  return scores;
}
const links = `<small>IPIP 原站：<a target="_blank" rel="noopener" href="https://ipip.ori.org/New_IPIP-50-item-scale.htm">原题与题序</a> · <a target="_blank" rel="noopener" href="https://ipip.ori.org/newScoringInstructions.htm">计分规则</a></small>`;
$("#ipip").onclick = () => {
  panel.innerHTML = `<small>量表自评　/　50 题</small><h2>大五人格 · IPIP</h2><p>按现在通常的样子回答，不必选你希望成为的样子。每题从「很不符合」到「很符合」选一项。</p><p>本页根据 IPIP 公开的英文题目试译，中文译稿未经独立信效度验证。结果只供自我观察，不用于诊断或选拔。</p><p>只在本页计算，不上传、不保存。关闭后需重新开始。</p>${links}<div class="row"><button class="pink" id="begin">开始答题 →</button></div>`;
  modal.showModal();
  $("#begin").focus();
  $("#begin").onclick = () => {
    const answers = [];
    let pos = 0;
    function render() {
      panel.innerHTML = `<small>大五人格　/　${pos + 1} · 50</small><progress max="50" value="${pos + 1}"></progress><h3 tabindex="-1">${items[pos][1]}</h3><div id="options"></div><div class="row"><button id="prev" ${pos ? "" : "disabled"}>← 上一题</button><small>按平时的自己回答</small></div>`;
      ["很不符合", "比较不符合", "介于两者之间", "比较符合", "很符合"].forEach(
        (label, i) => {
          const b = document.createElement("button");
          b.className = "option" + (answers[pos] === i + 1 ? " selected" : "");
          b.textContent = label;
          b.onclick = () => {
            answers[pos++] = i + 1;
            if (pos === items.length) report(totals(answers));
            else render();
          };
          $("#options").append(b);
        },
      );
      $("#prev").onclick = () => {
        pos--;
        render();
      };
      $("dialog h3").focus();
      modal.scrollTop = 0;
    }
    render();
  };
};
function report(scores) {
  panel.innerHTML = `<small>IPIP　/　中文试译 · 自我观察</small><h3 tabindex="-1">你的五个维度</h3>${traits.map(([name, note], i) => `<div class="metric"><strong>${name}</strong><b>${scores[i]} / 50</b></div><small>${note}</small>`).join("")}<p>每项 10–50 分。分数越高，越认同该方向的描述。没有好坏之分，也不是人群排名。</p><details><summary>这些分数怎么算？</summary>正向题按 1 至 5 分计，反向题用 6 减去所选分数。各维度分别加总 10 题，不计算人格总分。<p>${links}</p></details><button class="pink" id="done">完成</button>`;
  $("#done").onclick = () => modal.close();
  $("dialog h3").focus();
  modal.scrollTop = 0;
}
modal.addEventListener("close", () => panel.replaceChildren());
