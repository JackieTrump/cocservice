---
title: "部落驿站 | 部落冲突 COC 安装包下载、升级数据与攻略资料库"
customTitle: true
titleTemplate: false
description: "部落驿站（原部落冲突指导）是专注部落冲突（COC）的综合资料与攻略站，提供国际服及私服安装包下载、全兵种建筑升级数据、机制讲解与流派攻略，方便玩家随时查阅。"
module: home
canonical: /
hasUpdateTime: false
head:
- - script
  - type: application/ld+json
  - |
     {
        "@context": "https://schema.org",
        "@graph":[
          {
      "@type": "WebSite",
      "@id": "https://www.cocservice.top/#website",
      "name": "部落驿站",
      "alternateName": ["部落冲突指导","部落冲突驿站", "COC驿站"],
      "url": "https://www.cocservice.top/",
      "inLanguage": "zh-Hans",
      "publisher": { "@id": "https://www.cocservice.top/#organization" }
          },
          {
      "@type": "Organization",
      "@id": "https://www.cocservice.top/#organization",
      "name": "部落驿站",
      "url": "https://www.cocservice.top/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.cocservice.top/favicon-512.png",
        "width": 512,
        "height": 512
      }
      }
        ]
      }
---

<script setup>
import { ref,onMounted, nextTick, onBeforeUnmount } from "vue";
import FeaturedCardGrid from "@/components/card/FeaturedCardGrid.vue";
import FeaturedCard from "@/components/card/FeaturedCard.vue";
import { calcAllCountdowns } from "@/assets/homepage-countdown.js";
import Callout from "@/components/Callout.vue"; //提示tip
import { generateToast } from "@/components/dialog/Toast.vue";

const copied = ref(false); // 控制按钮文字：复制网址 / 已复制
let copyTimer = null; // 记录定时器句柄，便于重置和卸载清理
// 复制网址：优先用剪贴板接口，不可用时退回旧方法，都失败则提示手动复制
async function copyUrl() {
    const url = "https://www.cocservice.top";
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(url);
        } else {
            const textarea = document.createElement("textarea");
            textarea.value = url;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            const ok = document.execCommand("copy");
            document.body.removeChild(textarea);
            if (!ok) throw new Error("copy failed");
        }
        copied.value = true;
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
            copied.value = false;
            copyTimer = null;
        }, 2000);
        generateToast("网址已复制，可粘贴到浏览器打开", { type: "success", showDuration: 3000 });
    } catch (e) {
        generateToast("复制失败，请长按网址手动复制", { type: "warning", showDuration: 3000 });
    }
}

// 点击官方网址：复制；仅在嵌套（iframe）时尝试跳到顶层，避免正常站内无意义刷新
function openOfficialSite(event) {
  if (event && (event.ctrlKey || event.metaKey || event.shiftKey)) return;  // 保留新标签/新窗口打开
    if (event && event.preventDefault) event.preventDefault();
    copyUrl();
    try {
        if (window.top !== window.self) {
            window.top.location.href = "https://www.cocservice.top";
        }
    } catch (e) {
        // 跨域限制导致读/写 top 失败时忽略
    }
}
// 首屏三张模块卡片配置：桌面端并排同处首屏，均设 fetchpriority="high" 覆盖双端 LCP
const featuredModules = [
    {
        link: "/apk",
        style: "background: radial-gradient(ellipse at 50% 80%,rgba(194,97,254,0.15),hsla(0,0%,100%,0));",
        title: "安装包下载",
        subtitle: "国际服、私服",
        imgSrc: "/homepage/homepage_apk.jpg",
        fetchpriority: "high"
    },
    {
        link: "/upgrade",
        style: "background: radial-gradient(ellipse at 50% 80%,rgba(144,238,144,0.15),hsla(0,0%,100%,0));",
        title: "升级数据",
        subtitle: "升级时间、所需资源",
        imgSrc: "/homepage/homepage_upgrade.jpg",
        fetchpriority: "high"
    },
    {
        link: "/p",
        style: "background: radial-gradient(ellipse at 50% 80%,rgba(1,87,226,0.15),hsla(0,0%,100%,0));",
        title: "攻略教程",
        subtitle: "流派打法、游戏机制",
        imgSrc: "/homepage/homepage_strategy_v2.jpg",
        fetchpriority: "high"
    }
];

// 倒计时卡片配置：保留原有 DOM id 与 stage 显隐状态，供 homepage-countdown.js 接管更新
const countdownItems = [
    {
        id: "countdown-cwl",
        stages: [
            { text: "联赛报名开始", visible: false },
            { text: "联赛报名结束", visible: false },
            { text: "所有部落联赛结束", visible: true }
        ]
    },
    {
        id: "countdown-raid-weekend",
        stages: [
            { text: "突袭周末开始", visible: true },
            { text: "突袭周末结束", visible: false }
        ]
    },
    {
        id: "countdown-trader",
        title: "商人刷新"
    },
    {
        id: "countdown-clan-games",
        stages: [
            { text: "竞赛开始", visible: true },
            { text: "竞赛结束", visible: false }
        ]
    },
    {
        id: "countdown-league-reset",
        title: "赛季重置"
    },
    {
        id: "countdown-gold-pass",
        title: "黄金令牌（月卡）结算"
    }
];

let intervalId = null;

onMounted(() => {
    nextTick(() => {
        // 网页完全加载完毕后再计算倒计时，防止阻塞首屏渲染
        setTimeout(() => {
            calcAllCountdowns();
            intervalId = setInterval(calcAllCountdowns, 1000);
        }, 200);
    });
});

onBeforeUnmount(() => {
    // 组件卸载时清理倒计时定时器，避免内存泄漏
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
    if (copyTimer) {
        clearTimeout(copyTimer);
        copyTimer = null;
    }
});
</script>

<Callout type="warning" class="homepage-domain-notice">
    本站唯一官方网址：<a href="/" target="_self" @click="openOfficialSite" rel="noopener noreferrer">www.cocservice.top</a>，请加入书签。
    <button type="button" class="homepage-domain-btn" title="点击复制官方网址" @click="copyUrl">
        <span class="copy-btn-label" :class="{ 'is-hidden': copied }" :aria-hidden="copied">复制网址</span>
        <span class="copy-btn-label" :class="{ 'is-hidden': !copied }" :aria-hidden="!copied">已复制</span>
    </button>
</Callout>

<div id="homepage-site-name">
    <h1>部落驿站</h1>
</div>
<div id="homepage-site-description">部落冲突玩家的得力助手，下载游戏、找数据、看攻略都来这。</div>


<SmallTitle>网站模块</SmallTitle>
<FeaturedCardGrid>
    <!-- 循环渲染首屏模块卡片，减少重复标签 -->
    <FeaturedCard
        v-for="item in featuredModules"
        :key="item.link"
        :link="item.link"
        :style="item.style"
        :title="item.title"
        :subtitle="item.subtitle"
        :imgSrc="item.imgSrc"
        :fetchpriority="item.fetchpriority"
    />
</FeaturedCardGrid>

<SmallTitle>倒计时</SmallTitle>
<div class="homepage-countdown-cards"
    style="background: radial-gradient(ellipse at 50% 80%,rgba(135,206,235,0.15),hsla(0,0%,100%,0));">
    <!-- 循环渲染六组倒计时容器 -->
    <div
        v-for="item in countdownItems"
        :key="item.id"
        :id="item.id"
        class="homepage-countdown-group"
    >
        <template v-if="item.stages">
            <div
                v-for="(stage, idx) in item.stages"
                :key="stage.text"
                :class="['homepage-countdown-title', `stage-${idx + 1}`]"
                :style="{ display: stage.visible ? 'block' : 'none' }"
            >
                {{ stage.text }}
            </div>
        </template>
        <div v-else class="homepage-countdown-title">{{ item.title }}</div>
        <div class="homepage-countdown-time">加载中……</div>
    </div>
</div>

<div class="homepage-recommend">
<div class="homepage-recommend-item">
<SmallTitle>你知道吗</SmallTitle>

- [19级大本营](/upgrade/town-hall) 的新机制：
  - 大本营支持驻扎部队并切换四种形态，个人资料页会展示主阵型的驻军外观。
  - 8本起可建造[小队训练营](/upgrade/squad-barracks)，19本专属升级小队后可解锁6种全新技能。
  - 兵种、法术、英雄、战宠、防御和资源建筑新增等级，大量旧等级降价、缩短时间。
  - 同次更新：出了新等级的建筑移除超级充能；粉碎者新增6-10级，其余守卫2-5级降价；冰霜晶片新增对飞盾战神的伤害加成。
- 新防御[尖刺塔](/upgrade/spiky-tower)只有敌军进入11格范围蓄力启动后，受击才会触发反击，且摧毁它的最后一击不会触发反击。
- 粉碎者已从大本营移入独立的[守卫神殿](/upgrade/guardian-shrine)，最高可升至10级。
- 守卫共三名：[远袭者](/upgrade/longshot)、[粉碎者](/upgrade/smasher)、[滚木手](/upgrade/logger)，同一时间只能派出一名参与防守。
- 如果 [愤怒水母](/upgrade/angry-jelly) 和 [阿啾](/upgrade/sneezy) 跟随的英雄未被击倒，则不占用回溯法术的空间。

</div>

<div class="homepage-recommend-item">
<SmallTitle>最新动态</SmallTitle>

- 2026/12/10 新装备：[暴雪战斧](/upgrade/blizzard-axe)。
- 2026/11/16「泰坦大战」上线[19级大本营](/upgrade/town-hall)：
  - 新建筑：[尖刺塔](/upgrade/spiky-tower)、[守卫神殿](/upgrade/guardian-shrine)、[烟花炮手塔](/upgrade/firecracker-tower)、[小队训练营](/upgrade/squad-barracks)
  - 实验室新增等级：[实验室](/upgrade/laboratory)
  - 新小队：[野蛮人弓箭手小队](/upgrade/barch-squad)、[巨人法师小队](/upgrade/giant-wizard-squad)、[炸弹人小队](/upgrade/wall-breaker-squad)、[亡灵小队](/upgrade/minion-squad)、[气球兵小队](/upgrade/balloon-squad)、[女巫戈仑小队](/upgrade/golem-witch-squad)、[野猪骑士小队](/upgrade/hog-rider-squad)、[掘地矿工小队](/upgrade/miner-squad)、[天使小队](/upgrade/healer-squad)、[皮卡泰坦小队](/upgrade/pekka-titan-squad)、[飞龙小队](/upgrade/dragon-squad)、[飞龙宝宝小队](/upgrade/baby-dragon-squad)
  - 新法术：[英勇法术](/upgrade/heroic-spell)
  - 守卫新增等级：[粉碎者](/upgrade/smasher)
  - 新增建筑等级：[兵营](/upgrade/army-camp)、[攻城机器工坊](/upgrade/workshop)、[铁匠铺](/upgrade/blacksmith)、[散射炮](/upgrade/scattershot)、[巨石碑](/upgrade/monolith)
  - 新增陷阱等级：[巨型炸弹](/upgrade/giant-bomb)
- 2026/10/08 新兵种：[图腾投手](/upgrade/totem-thrower-temp)。
- 2026/08/12：
  - 新兵种：[大象骑士](/upgrade/elephant-rider-temp)
  - 新装备：[反击卡组](/upgrade/revenge-deck)
- 2026/06/16：
  - 新法术：[愤怒法术](/upgrade/angry-spell)
  - 新兵种：[废墟女巫](/upgrade/ruin-witch)
- 2026/02：
  - 新英雄：[飞龙公爵](/upgrade/dragon-duke)
  - 新战宠：[贪婪渡鸦](/upgrade/greedy-raven)
  - 新装备：[木棍马驹](/upgrade/stick-horse)、[烈焰之心](/upgrade/fire-heart)、[助燃器](/upgrade/flame-blower)、[爆震器](/upgrade/stun-blaster)
- 新文章：
  - [部落冲突19本「泰坦大战」2026年更新汇总](/p/7030)
  - [老版本coc的杯段是怎么分的？有相关数据留存吗？](/p/7029)
  - [部落冲突2025年更新](/p/7005)
- 文章更新（2026/12/17 Apple 账户换区新规）：
  - [iOS 如何下载 coc 国际服（常规方案）](/p/6676)
  - [如何注册美区 Apple ID（手把手教学）](/p/6813)
  - [coc 国际服充值教程](/p/6725)

</div>
</div>

<div class="homepage-attention">
    <SmallTitle>注意</SmallTitle>
    <ul>
        <li>倒计时功能依赖设备时间，请确保设备的时间正确。</li>
        <li>最新动态功能是手动维护的，不能自动读取最新发布的内容。</li>
        <li>本站唯一官方网址：<a href="/" target="_self" @click="openOfficialSite" rel="noopener noreferrer">www.cocservice.top</a>，其他任何网址、站点均与本站无关。</li>
    </ul>
</div>

<style lang="scss">
@use '@/assets/mixins.scss' as *;

#homepage-site-name {
    margin-top: 0.75rem;
    margin-bottom: 0.5rem;
    font-weight: 700;

    h1 {
        margin-bottom: 0;
    }
}

#homepage-site-description {
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
}

.cp-theme-light #homepage-site-description {
    color: rgb(75, 85, 99);
}

.cp-theme-dark #homepage-site-description {
    color: rgb(162, 169, 180);
}

/* countdown feature on homepage */
.homepage-countdown-cards {
    display: flex;
    flex-wrap: wrap;
}

.homepage-countdown-group {
    width: 50%;
    padding: 0.75rem 0.35rem; /* 窄屏下减少左右内边距，为 12px 字体留出余量 */
    text-align: center;
    background-color: transparent;
    transition: width 0.3s cubic-bezier(0, 0, 0.2, 1);
}

@media (min-width: $cp-col-tablat-big) {
    .homepage-countdown-group {
        width: 33%;
    }
}

.homepage-countdown-title {
    margin-bottom: 0.25rem;
    white-space: nowrap; /* 标题不折行，避免「所有部落联赛结束」等长标题在窄屏断开 */
    font-size: clamp(0.75rem, 0.5rem + 1.5vw, 0.9375rem); /* 下限 12px 符合中文最小安全字号，上限 15px 保持桌面端饱满 */
    font-weight: 600;
}

/* 首页推荐和注意事项 */
.homepage-recommend {
    display: flex;
    flex-wrap: wrap;
}

.homepage-recommend-item {
    width: 100%;
}

@media (min-width: $cp-col-tablat-big) {
    .homepage-recommend-item {
        width: 50%;
    }
}

.homepage-recommend-item, .homepage-attention {
    ul {
        margin-left: 1.5rem;
        padding-left: 0;
        
        &:last-child { 
            margin-bottom: .5rem;
        }
    }
}

.homepage-attention ul {
    margin-top: 1rem;
}

main#layout-index {
    padding: 1rem 1.5rem;
}

@media (min-width: $cp-col-deskop) { //  调换断点顺序，避免覆盖 1624px 超宽屏边距
    main#layout-index {
        padding: 1rem 0.5rem;
    }
}

@media (min-width: 1624px) { //  调换断点顺序至 $cp-col-deskop 之后
    main#layout-index {
        /* 1.5rem - (100% - $cp-col-deskop)) / 2 = 824px - 50% */
        padding: 1rem calc(824px - 50%);
    }
}

/* 覆盖默认的图片样式 */
.cp-featured-card img {
    margin: inherit
}
/* 顶部tip样式 */
.homepage-domain-notice{
  margin: 1rem 0 -0.5rem 0;
  a{
    font-weight:600;
    overflow-wrap: anywhere;
  }
  /* 新增：防止内容区在 flex 容器中溢出 */
  .cp-callout-content {
    flex: 1;
    min-width: 0;
    line-height: 1.45; // 顶部tip提示的行距收紧到1.45 
  }
}
/*  保留 inline-grid 叠字锁宽防移位，同时去掉底色块与固定高度 */
.homepage-domain-btn { 
    display: inline-grid;  //  恢复网格叠字，防止「复制网址」切「已复制」时左右移位
    place-items: center;  // 叠放文案居中对齐
    vertical-align: baseline;  //  贴合行内基线，减少视觉突兀感
    margin-left: 0.35rem;
    padding: 0 0.3rem;
    border: 1px dashed currentColor;
    border-radius: 0.25rem;  // 覆盖 style.scss 里 button 默认的胶囊形圆角，和提示条里的链接外框一致
    background: none;
    color: inherit;
    font-size: 0.8125rem;
    font-weight: 500;
    line-height: inherit;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: opacity 0.15s ease;
    min-height: 0;   // 覆盖全局button样式的2.5rem，避免撑高顶部tip行框

    &:hover {
        opacity: 0.85;
    }

    &:active {
        opacity: 0.55;
    }
}
.copy-btn-label {
    grid-area: 1 / 1; // 新增：两段文案重叠在同格保留最大占位
    transition: opacity 0.15s ease;

    &.is-hidden {
        opacity: 0;
        pointer-events: none;
    }
}

/* 顶部tip按钮的文字颜色：style.scss 里有一条给所有元素设置文字颜色的规则（选择器是 *），会让这个按钮的文字颜色和提示条不一致。这里用 inherit，让按钮文字跟随提示条的颜色 */
.homepage-domain-notice .homepage-domain-btn,
.homepage-domain-notice .homepage-domain-btn .copy-btn-label {
    color: inherit;
}

/* 顶部tip按钮的键盘焦点框：只在用 Tab 键选中时显示，样式和提示条里链接的外框保持一致。鼠标悬停不显示外框，避免手机点击后方框残留 */
.homepage-domain-btn:focus-visible {
    outline: 0.1rem solid var(--cp-primary-light);
    outline-offset: 0.25rem;
}

.cp-theme-dark .homepage-domain-btn:focus-visible {
    outline-color: var(--cp-primary-dark);
}

/* 顶部tip里的链接：Callout.vue 让所有链接悬停时显示外框，这里只在这个提示条里取消悬停外框（键盘焦点框仍然保留） */
.homepage-domain-notice.cp-callout a:hover {
    outline: none;
}

@media (max-width: 640px) {  // 兜底窄屏折行时的顶对齐，避免与 index.md 层叠顺序打架
.homepage-domain-notice.cp-callout { // 提升选择器权重，防止被 Callout.vue 居中规则覆盖
        align-items: flex-start; // 手机端折行后改回顶对齐，避免图标悬在多行中间
    }
  .cp-callout {
        align-items: flex-start; // 手机端折行后改回顶对齐，避免图标悬在多行中间
    }
    .homepage-domain-notice {
        margin: 0.5rem 0 -0.25rem 0;
        padding: 0.4rem 0.6rem;
        font-size: 0.875rem;

        .cp-callout-icon {
            margin-right: 0.3rem;
            margin-top: 0.125rem; // 对齐首行中文视觉中心

            .cp-icon {
                width: 1.25rem;
                height: 1.25rem;
            }
        }
    }

    .homepage-domain-btn { //  窄屏仅微调字号与间距，随文字撑开
        margin-left: 0.25rem;
        font-size: 0.75rem;
    }

    .homepage-domain-btn:focus:not(:focus-visible) {
        outline: none;
    }
}
</style>
