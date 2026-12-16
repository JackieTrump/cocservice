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
        "@type": "WebSite",
        "name": "部落驿站",
        "alternateName": ["部落冲突驿站", "部落冲突指导", "COC驿站"],
        "url": "https://www.cocservice.top/",
        "inLanguage": "zh-Hans",
        "publisher": {
          "@type": "Organization",
          "name": "部落驿站",
          "url": "https://www.cocservice.top/",
          "logo": "https://www.cocservice.top/favicon-512.png"
        }
      }
---

<script setup>
import { onMounted, nextTick, onBeforeUnmount } from "vue";
import FeaturedCardGrid from "@/components/card/FeaturedCardGrid.vue";
import FeaturedCard from "@/components/card/FeaturedCard.vue";
import { calcAllCountdowns } from "@/assets/homepage-countdown.js";
import Callout from "@/components/Callout.vue"; //提示tip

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
});
</script>

<!-- <Callout type="warning" class="homepage-domain-notice">
    部落驿站（原部落冲突指导）唯一官方域名为 www.cocservice.top，其他任何域名、站点均与本站无关。请认准官方域名，并将本站加入书签，防止走丢。
</Callout> -->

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

- 2026/11/16「泰坦大战」上线[19级大本营](/upgrade/town-hall)：
  - 新建筑：[尖刺塔](/upgrade/spiky-tower)、[守卫神殿](/upgrade/guardian-shrine)、[烟花炮手塔](/upgrade/firecracker-tower)、[小队训练营](/upgrade/squad-barracks)
  - 新法术：[英勇法术](/upgrade/heroic-spell)
  - 守卫开放新等级：[粉碎者](/upgrade/smasher)新增6-10级
- 2026年2-3月官方更新：
  - 新英雄：[飞龙公爵](/upgrade/dragon-duke)
  - 新战宠：[贪婪渡鸦](/upgrade/greedy-raven)
  - 新装备：[木棍马驹](/upgrade/stick-horse)、[烈焰之心](/upgrade/fire-heart)、[助燃器](/upgrade/flame-blower)、[爆震器](/upgrade/stun-blaster)
- 新文章：
  - [部落冲突19本「泰坦大战」2026年更新汇总](/p/7030)
  - [老版本coc的杯段是怎么分的？有相关数据留存吗？](/p/7029)
  - [部落冲突2025年更新](/p/7005)

</div>
</div>

<div class="homepage-attention">
    <SmallTitle>注意</SmallTitle>
    <ul>
        <li>倒计时功能依赖设备时间，请确保设备的时间正确。</li>
        <li>最新动态功能是手动维护的，不能自动读取最新发布的内容。</li>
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

@media (min-width: 1624px) {
    main#layout-index {
        /* 1.5rem - (100% - $cp-col-deskop)) / 2 = 824px - 50% */
        padding: 1rem calc(824px - 50%);
    }
}

@media (min-width: $cp-col-deskop) {
    main#layout-index {
        padding: 1rem 0.5rem;
    }
}

/* 覆盖默认的图片样式 */
.cp-featured-card img {
    margin: inherit
}
/* 顶部tip样式 */
.homepage-domain-notice{
  margin: 1rem 0 -0.5rem 0;
}
</style>