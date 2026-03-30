// 占卜結果資料（方便集中修改）
const fortunes = [
    {
        title: "大吉 🌟🌟🌟",
        work: "事業運勢極佳，過去的努力將獲得上司肯定，有升職或加薪的絕佳機會！",
        study: "思緒如泉湧，學習新知事半功倍，遇到難題也能迎刃而解。",
        love: "桃花朵朵開，單身者出門易遇良緣；有伴者關係將邁向新階段。",
        money: "偏財運旺盛！投資理財能有不錯的回報，或是會收到意外的驚喜小財。",
        conclusion: "幸運女神站在你這邊，請充滿自信地大膽去行動吧！"
    },
    {
        title: "中吉 🌟🌟",
        work: "工作表現平穩向上，與同事合作無間，遇到的阻礙都能順利化解。",
        study: "只要保持目前的專注力，考試成績將能達到你的預期目標。",
        love: "感情生活溫馨和諧，一句簡單的問候就能讓對方感到滿滿的愛意。",
        money: "正財穩定，適合好好規劃定存或儲蓄，不宜進行高風險投資。",
        conclusion: "踏實前行，美好的事物總會在不經意間到來。"
    },
    {
        title: "小吉 🌟",
        work: "雖然有些忙碌，但辛苦總會有代價，將會學到非常有用的新技能。",
        study: "積沙成塔，每天進步一點點，累積起來的能量將會非常驚人。",
        love: "也許沒有轟轟烈烈，但平淡中的小確幸更是彌足珍貴，多留意身邊的人。",
        money: "收支平衡，偶爾買個小禮物犒賞自己也是被允許的。",
        conclusion: "微小的幸運正在你周圍發酵，請保持愉快的心情。"
    },
    {
        title: "吉 🍀",
        work: "按部就班完成份內工作即可，有時候不犯錯就是最大的進步。",
        study: "適合溫故知新，把基礎打好，比起急著學新東西更有幫助。",
        love: "順其自然是最好的態度，不要給彼此太大的壓力。",
        money: "守財為主，克制衝動性消費，可為未來存下一筆可觀資金。",
        conclusion: "平凡安穩也是一種幸福，享受當下的寧靜吧。"
    },
    {
        title: "末吉 🍃",
        work: "可能會遇到一些繁瑣的小事，保持耐心一一解決，以免越積越多。",
        study: "容易分心，建議放下手機，找個安靜的地方專心閱讀。",
        love: "溝通上容易產生小誤會，開口前先想三秒鐘，能避免不必要的爭吵。",
        money: "小心有破財的可能性，出門在外請保管好重要物品。",
        conclusion: "轉念一想，這些小挑戰都是為了讓你變得更強大！"
    },
    {
        title: "平 ⚖️",
        work: "無風也無雨的一天，一切如常，適合整理辦公桌面轉換心情。",
        study: "學習進度平平，如果覺得累了，適度休息一下再出發會更好。",
        love: "感情狀態維持不變，可以考慮主動安排個小驚喜為生活調味。",
        money: "沒有意外之財，也沒有特別的花費，就是很平凡的一天。",
        conclusion: "平平淡淡才是真，好好享受這份平靜與安寧。"
    },
    {
        title: "潛力爆發 🌋",
        work: "你將迎來一個極具挑戰性的任務，但這正是你展現實力的絕佳舞台！",
        study: "突破瓶頸期的好時機，換個學習方法，會發現新大陸。",
        love: "展現你真實的一面，你的獨特魅力將會吸引到懂得欣賞你的人。",
        money: "眼光精準，若有一直觀望的理財目標，今天是不錯的行動時機。",
        conclusion: "你的潛能深不可測，別小看自己，勇敢去闖吧！"
    },
    {
        title: "貴人相助 🤝",
        work: "遇到困難不用獨自死撐，適時向有經驗的前輩請教，會得到很棒的解方。",
        study: "與同學組成讀書小組，互相討論的效率會比獨自苦讀高出許多。",
        love: "透過朋友介紹，有機會認識志同道合的新朋友，擴展交友圈。",
        money: "聽取專業人士的建議，能幫你避開財務陷阱。",
        conclusion: "身邊的人都是你的寶藏，常懷感恩的心，好運自然來。"
    },
    {
        title: "驚喜連連 🎁",
        work: "原以為沒有希望的企劃可能會突然起死回生，請隨時做好準備！",
        study: "無意間看過的一篇文章，剛好就是今天的考題，運氣真好！",
        love: "對方可能會給你一個意想不到的浪漫舉動，好好享受吧。",
        money: "走在路上都可能撿到錢！或是發現口袋裡有忘了拿出來的鈔票。",
        conclusion: "保持開放的心態，今天處處充滿意想不到的驚喜！"
    },
    {
        title: "先苦後甘 🍵",
        work: "早上的會議或任務可能讓你感到挫折，但下午一切就會雨過天晴。",
        study: "剛開始接觸新知識會覺得很困難，但一旦吃透了，成就感是無可比擬的。",
        love: "經歷一次深度的溝通（即便是爭吵），反而讓你們的心靠得更近。",
        money: "為了一項重要的事物花了一大筆錢，但這項投資絕對是值得的。",
        conclusion: "好酒沉甕底，耐心等待，美好果實正在為你成熟。"
    }
];

// 取得 DOM 元素
const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');
const drawSection = document.getElementById('draw-section');
const loadingSection = document.getElementById('loading-section');
const resultSection = document.getElementById('result-section');

const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultConclusion = document.getElementById('result-conclusion');

// 抽籤功能
function startDrawing() {
    // 隱藏開始與結果區，顯示載入動畫
    drawSection.classList.remove('active');
    drawSection.classList.add('hidden');
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    
    loadingSection.classList.remove('hidden');
    // 強制重繪以觸發動畫
    void loadingSection.offsetWidth;
    loadingSection.classList.add('active');

    // 模擬抽籤時間 (2.5秒)，讓使用者有期待感
    setTimeout(() => {
        showResult();
    }, 2500);
}

// 顯示結果
function showResult() {
    // 隨機抽選結果
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const result = fortunes[randomIndex];

    // 更新 DOM 內容
    resultTitle.textContent = result.title;
    resultWork.textContent = result.work;
    resultStudy.textContent = result.study;
    resultLove.textContent = result.love;
    resultMoney.textContent = result.money;
    resultConclusion.textContent = result.conclusion;

    // 隱藏載入區，顯示結果區
    loadingSection.classList.remove('active');
    loadingSection.classList.add('hidden');
    
    resultSection.classList.remove('hidden');
    void resultSection.offsetWidth; // 觸發 CSS fadeIn 動畫
    resultSection.classList.add('active');
}

// 綁定事件監聽器
drawBtn.addEventListener('click', startDrawing);
redrawBtn.addEventListener('click', startDrawing);
