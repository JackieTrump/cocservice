/**
 * 计算首页所有倒计时
 */
export function calcAllCountdowns () {
  const nowUtcMs = getCurrentUTCTime();
  const utcInfo = extractUtcParts(nowUtcMs);

  updateCountdownDom(
    "countdown-cwl",
    calcCwlState(nowUtcMs, utcInfo),
    nowUtcMs
  );
  updateCountdownDom(
    "countdown-raid-weekend",
    calcRaidWeekendState(nowUtcMs, utcInfo),
    nowUtcMs
  );
  updateCountdownDom(
    "countdown-trader",
    { stage: null, targetUtcMs: calcTraderTargetMs(nowUtcMs, utcInfo) },
    nowUtcMs
  );
  updateCountdownDom(
    "countdown-clan-games",
    calcClanGamesState(nowUtcMs, utcInfo),
    nowUtcMs
  );
  updateCountdownDom(
    "countdown-league-reset",
    { stage: null, targetUtcMs: calcLeagueResetTargetMs(nowUtcMs, utcInfo) },
    nowUtcMs
  );
  updateCountdownDom(
    "countdown-gold-pass",
    { stage: null, targetUtcMs: calcGoldPassTargetMs(nowUtcMs, utcInfo) },
    nowUtcMs
  );
}

/**
 * 获取当前整秒对齐的 UTC 时间戳（毫秒）
 * @returns {number}
 */
function getCurrentUTCTime () {
  const d = new Date();
  // 统一归整到秒级，保证每秒刷新步调一致
  return Date.UTC(
    d.getUTCFullYear(),
    d.getUTCMonth(),
    d.getUTCDate(),
    d.getUTCHours(),
    d.getUTCMinutes(),
    d.getUTCSeconds()
  );
}

/**
 * 拆解 UTC 时间戳的常用字段，减少各倒计时函数重复构造 Date 与取字段
 * @param {number} utcMs
 */
function extractUtcParts (utcMs) {
  const d = new Date(utcMs);
  return {
    year: d.getUTCFullYear(),
    monthMinusOne: d.getUTCMonth(), // JS 月份从 0 开始，与 Date.UTC 参数保持一致
    date: d.getUTCDate(),
    hours: d.getUTCHours(),
    dayOfWeek: d.getUTCDay()
  };
}

/**
 * 将剩余秒数格式化为可读倒计时文案
 * 大于等于 1 小时显示到“分”，小于 1 小时显示到“秒”
 * @param {number} sec
 * @returns {string | number}
 */
function timeExchangeCountdown (sec) {
  if (typeof sec !== "number" || Number.isNaN(sec) || !Number.isFinite(sec) || sec < 0) {
    return sec;
  }

  const totalSec = Math.floor(sec);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  if (days > 0) {
    return `${days}天${hours}小时${minutes}分`;
  }
  if (hours > 0) {
    return `${hours}小时${minutes}分`;
  }
  if (minutes > 0) {
    return `${minutes}分${seconds}秒`;
  }
  return `${seconds}秒`;
}

/**
 * 统一更新指定倒计时卡片的阶段显隐与剩余时间文本
 * @param {string} containerId - 容器 DOM ID
 * @param {{ stage?: number | null, targetUtcMs: number }} state - 阶段编号与目标 UTC 时间戳
 * @param {number} nowUtcMs - 当前 UTC 时间戳
 */
function updateCountdownDom (containerId, { stage = null, targetUtcMs }, nowUtcMs) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // 通过循环切换各阶段节点显隐，替代多分支手动 style 赋值
  if (stage !== null && stage !== undefined) {
    const stageEls = container.querySelectorAll('[class*="stage-"]');
    stageEls.forEach((el) => {
      const isMatch = el.classList.contains(`stage-${stage}`);
      el.style.display = isMatch ? "block" : "none";
    });
  }

  const timeEl = container.querySelector(".homepage-countdown-time");
  if (!timeEl) return;

  const remainingSec = (targetUtcMs - nowUtcMs) / 1000;
  const nextText = String(timeExchangeCountdown(remainingSec));

  // 仅在文本变化时写入 DOM，避免每秒无意义重绘
  if (timeEl.textContent !== nextText) {
    timeEl.textContent = nextText;
  }
}

/**
 * 计算部落对战联赛（CWL）阶段与目标时间戳（UTC 8 点 = 北京时间 16 点）
 * 保留原有 1 号、3 号、11 号 UTC 8 点节点判定规则
 */
function calcCwlState (nowUtcMs, { year, monthMinusOne, date, hours }) {
  if (date === 1 && hours < 8) {
    return { stage: 1, targetUtcMs: Date.UTC(year, monthMinusOne, 1, 8) };
  }
  if (date < 3 || (date === 3 && hours < 8)) {
    return { stage: 2, targetUtcMs: Date.UTC(year, monthMinusOne, 3, 8) };
  }
  if (date < 11 || (date === 11 && hours < 8)) {
    return { stage: 3, targetUtcMs: Date.UTC(year, monthMinusOne, 11, 8) };
  }
  return { stage: 1, targetUtcMs: Date.UTC(year, monthMinusOne + 1, 1, 8) };
}

/**
 * 计算突袭周末阶段与目标时间戳（每周五 UTC 7 点开始，周一 UTC 7 点结束）
 */
function calcRaidWeekendState (nowUtcMs, { year, monthMinusOne, date, hours, dayOfWeek }) {
  // 当前处于周五 7:00 至周一 7:00 窗口内为阶段 2（进行中），其余为阶段 1（未开始）
  const isFridayActive = dayOfWeek === 5 && hours >= 7;
  const isWeekendActive = dayOfWeek === 6 || dayOfWeek === 0;
  const isMondayActive = dayOfWeek === 1 && hours < 7;

  if (isFridayActive || isWeekendActive || isMondayActive) {
    // 计算距离最近一个周一 UTC 7 点的天数偏移
    let daysToMonday;
    if (dayOfWeek === 1) daysToMonday = 0;
    else if (dayOfWeek === 5) daysToMonday = 3;
    else if (dayOfWeek === 6) daysToMonday = 2;
    else daysToMonday = 1; // 周日

    return {
      stage: 2,
      targetUtcMs: Date.UTC(year, monthMinusOne, date + daysToMonday, 7)
    };
  }

  // 计算距离下一个周五 UTC 7 点的天数偏移
  let daysToFriday;
  if (dayOfWeek === 5) {
    daysToFriday = 0; // 仅可能为周五 7:00 之前
  } else if (dayOfWeek === 1) {
    daysToFriday = 4; // 周一 7:00 之后到周五隔 4 天
  } else {
    // 周二(2)->3, 周三(3)->2, 周四(4)->1
    daysToFriday = 5 - dayOfWeek;
  }

  return {
    stage: 1,
    targetUtcMs: Date.UTC(year, monthMinusOne, date + daysToFriday, 7)
  };
}

/**
 * 计算商人刷新目标时间戳（每周二 UTC 8 点 = 北京时间周二 16 点）
 */
function calcTraderTargetMs (_nowUtcMs, { year, monthMinusOne, date, hours, dayOfWeek }) {
  let dayOffset;
  if (dayOfWeek === 1) {
    dayOffset = 1;
  } else if (dayOfWeek === 2) {
    dayOffset = hours < 8 ? 0 : 7;
  } else {
    dayOffset = dayOfWeek === 0 ? 2 : 9 - dayOfWeek;
  }
  return Date.UTC(year, monthMinusOne, date + dayOffset, 8);
}

/**
 * 计算部落竞赛阶段与目标时间戳（每月 22 日至 28 日 UTC 8 点）
 */
function calcClanGamesState (_nowUtcMs, { year, monthMinusOne, date, hours }) {
  if (date < 22 || (date === 22 && hours < 8)) {
    return { stage: 1, targetUtcMs: Date.UTC(year, monthMinusOne, 22, 8) };
  }
  if (date < 28 || (date === 28 && hours < 8)) {
    return { stage: 2, targetUtcMs: Date.UTC(year, monthMinusOne, 28, 8) };
  }
  return { stage: 1, targetUtcMs: Date.UTC(year, monthMinusOne + 1, 22, 8) };
}

/**
 * 查找指定年月最后一个星期一在指定 UTC 小时的时间戳
 * @param {number} year
 * @param {number} monthMinusOne
 * @param {number} utcHour
 * @returns {number}
 */
function getLastMondayUtcMs (year, monthMinusOne, utcHour) {
  // 传入当月最后一天（下月第 0 天），向前回溯直到遇到周一（getUTCDay() === 1）
  const d = new Date(Date.UTC(year, monthMinusOne + 1, 0, utcHour));
  while (d.getUTCDay() !== 1) {
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return d.getTime();
}

/**
 * 计算赛季重置目标时间戳（每月最后一周周一 UTC 5 点 = 北京时间 13 点）
 */
function calcLeagueResetTargetMs (nowUtcMs, { year, monthMinusOne, date, hours }) {
  const currentMonthResetMs = getLastMondayUtcMs(year, monthMinusOne, 5);
  const currentMonthResetDate = new Date(currentMonthResetMs).getUTCDate();

  const alreadyResetThisMonth =
    (date === currentMonthResetDate && hours >= 5) || date > currentMonthResetDate || nowUtcMs >= currentMonthResetMs;

  if (alreadyResetThisMonth) {
    return getLastMondayUtcMs(year, monthMinusOne + 1, 5);
  }
  return currentMonthResetMs;
}

/**
 * 计算黄金令牌（月卡）结算目标时间戳（每月 1 日 UTC 8 点 = 北京时间 16 点）
 */
function calcGoldPassTargetMs (_nowUtcMs, { year, monthMinusOne, date, hours }) {
  if (date === 1 && hours < 8) {
    return Date.UTC(year, monthMinusOne, 1, 8);
  }
  return Date.UTC(year, monthMinusOne + 1, 1, 8);
}