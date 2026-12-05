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
        "url": "https://www.cocservice.top",
        "inLanguage": "zh-Hans",
        "publisher": {
          "@type": "Organization",
          "name": "部落驿站",
          "url": "https://www.cocservice.top",
          "logo": "https://www.cocservice.top/favicon-512.png"
        }
      }
---

<script setup>
import { onMounted, nextTick, onBeforeUnmount } from "vue";
import FeaturedCardGrid from "@/components/card/FeaturedCardGrid.vue";
import FeaturedCard from "@/components/card/FeaturedCard.vue";
import { calcAllCountdowns } from "@/assets/homepage-countdown.js";

let intervalId;
onMounted(() => {
    nextTick(() => {
        // 网页完全加载完毕后再计算倒计时，防止阻塞
        setTimeout(() => {
            calcAllCountdowns();
            intervalId = setInterval(calcAllCountdowns, 1000);
        }, 200);
    });
});

onBeforeUnmount(() => {
    clearInterval(intervalId);
});
</script>

<div id="homepage-site-name">
    <h1>部落驿站</h1>
</div>
<div id="homepage-site-description">部落冲突玩家的得力助手，下载游戏、找数据、看攻略都来这。</div>

<SmallTitle>网站模块</SmallTitle>
<FeaturedCardGrid>
    <FeaturedCard link="/apk"
        style="background: radial-gradient(ellipse at 50% 80%,rgba(194,97,254,0.15),hsla(0,0%,100%,0));"
        title="安装包下载" subtitle="国际服、私服"
        imgSrc="/homepage/homepage_apk.jpg" />
    <FeaturedCard link="/upgrade"
        style="background: radial-gradient(ellipse at 50% 80%,rgba(144,238,144,0.15),hsla(0,0%,100%,0));"
        title="升级数据" subtitle="升级时间、所需资源"
        imgSrc="/homepage/homepage_upgrade.jpg" />
    <FeaturedCard link="/p"
        style="background: radial-gradient(ellipse at 50% 80%,rgba(1,87,226,0.15),hsla(0,0%,100%,0));"
        title="攻略教程" subtitle="流派打法、游戏机制"
        imgSrc="/homepage/homepage_strategy_v2.jpg" />
</FeaturedCardGrid>

<SmallTitle>倒计时</SmallTitle>
<div class="homepage-countdown-cards"
    style="background: radial-gradient(ellipse at 50% 80%,rgba(135,206,235,0.15),hsla(0,0%,100%,0));">
    <div id="countdown-cwl" class="homepage-countdown-group">
        <div class="homepage-countdown-title stage-1" style="display: none;">联赛报名开始</div>
        <div class="homepage-countdown-title stage-2" style="display: none;">联赛报名结束</div>
        <div class="homepage-countdown-title stage-3" style="display: block;">所有部落联赛结束</div>
        <div class="homepage-countdown-time">加载中……</div>
    </div>
    <div id="countdown-raid-weekend" class="homepage-countdown-group">
        <div class="homepage-countdown-title stage-1" style="display: block;">突袭周末开始</div>
        <div class="homepage-countdown-title stage-2" style="display: none;">突袭周末结束</div>
        <div class="homepage-countdown-time">加载中……</div>
    </div>
    <div id="countdown-trader" class="homepage-countdown-group">
        <div class="homepage-countdown-title">商人刷新</div>
        <div class="homepage-countdown-time">加载中……</div>
    </div>
    <div id="countdown-clan-games" class="homepage-countdown-group">
        <div class="homepage-countdown-title stage-1" style="display: block;">竞赛开始</div>
        <div class="homepage-countdown-title stage-2" style="display: none;">竞赛结束</div>
        <div class="homepage-countdown-time">加载中……</div>
    </div>
    <div id="countdown-league-reset" class="homepage-countdown-group">
        <div class="homepage-countdown-title">赛季重置</div>
        <div class="homepage-countdown-time">加载中……</div>
    </div>
    <div id="countdown-gold-pass" class="homepage-countdown-group">
        <div class="homepage-countdown-title">黄金令牌（月卡）结算</div>
        <div class="homepage-countdown-time">加载中……</div>
    </div>
</div>

<div class="homepage-recommend">
<div class="homepage-recommend-item">
<SmallTitle>你知道吗</SmallTitle>

- 2026/11/16「泰坦大战」上线 [19级大本营](/upgrade/town-hall)：
    - 大本营支持驻扎部队并切换四种形态，个人资料页会展示主阵型的驻军外观。
    - 8本起可建造小队训练营，19本专属升级小队后可解锁6种全新技能。
- 新防御尖刺塔只有敌军进入11格范围蓄力启动后，受击才会触发反击，且摧毁它的最后一击不会触发反击。
- [粉碎者](/upgrade/smasher) 已从大本营移入独立的[守卫神殿](/upgrade/guardian-shrine)，最高可升至10级。
- 守卫共三名：[远袭者](/upgrade/longshot)、[粉碎者](/upgrade/smasher)、[滚木手](/upgrade/logger)，同一时间只能派出一名参与防守。
- 如果 [愤怒水母](/upgrade/0289-Angry-Jelly) 和 [阿啾](/upgrade/sneezy) 跟随的英雄未被击倒，则不占用回溯法术的空间。

</div>

<div class="homepage-recommend-item">
<SmallTitle>最新动态</SmallTitle>

- 19级大本营新建筑：[尖刺塔](/upgrade/spiky-tower)、[守卫神殿](/upgrade/guardian-shrine)
- 新英雄：[飞龙公爵](/upgrade/dragon-duke)
- 新战宠：[贪婪渡鸦](/upgrade/greedy-raven)
- 新装备：[木棍马驹](/upgrade/stick-horse)、[烈焰之心](/upgrade/fire-heart)、[助燃器](/upgrade/flame-blower)、[爆震器](/upgrade/stun-blaster)
- 守卫开放新等级：[粉碎者](/upgrade/smasher) 新增6~10级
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

    * {
        background-color: transparent;
    }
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
</style>
