---
title: "反击卡组升级数据 - 部落冲突"
navTitle: "反击卡组"
shownTitle: "反击卡组"
englishName: "Revenge Deck"
description: "部落冲突（COC）反击卡组升级数据与属性表，涵盖各等级反击回血、反击伤害、生命值增加与升级费用，助你快速查阅这件史诗装备的技能数据。"
flavorText: "飞龙公爵受到攻击时，反击卡组会向攻击者发射卡牌，并为公爵恢复生命值。"
goldPass: false
module: upgrade-home
imgFolder: home_heroes/07e5
wiki: https://clashofclans.fandom.com/wiki/Revenge_Deck
canonical: /upgrade/revenge-deck
dataSyncedOn: 2026-10-13
---

<script setup>
const tableExtraInfo0 = [
    {
        "column": 4,
        "type": "cost",
        "icon": "Shiny_Ore",
        "gpClass": "research",
        "noGoldPass": true
    },
    {
        "column": 5,
        "type": "cost",
        "icon": "Glowy_Ore",
        "gpClass": "research",
        "noGoldPass": true
    },
    {
        "column": 6,
        "type": "cost",
        "icon": "Starry_Ore",
        "gpClass": "research",
        "noGoldPass": true
    }
];
</script>

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="revenge-deck.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>重要说明</SmallTitle>

1. [飞龙公爵](/upgrade/dragon-duke)受到攻击时，会向攻击者发射卡牌反击，同时恢复生命值。
2. 每个攻击者单独计算反击冷却时间，同一目标每 0.8 秒最多触发一次反击。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="所属英雄" pValue="飞龙公爵" />
    <UnitProperty pKey="技能类型" pValue="被动技能" />
    <UnitProperty pKey="装备稀有度" pValue="史诗" />
    <UnitProperty pKey="最大反击范围" pValue="25 格" />
    <UnitProperty pKey="反击冷却时间" pValue="0.8 秒" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable :tableExtraInfo="tableExtraInfo0">

| 等级 | 技能<br>每次反击回血 | 技能<br>反击伤害 | 生命值<br>增加 | 升级费用 | 升级费用 | 升级费用 | 所需<br>铁匠铺等级 | 所需<br>大本等级 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 30 | 150 | 900 | \ | \ | \ | 1 | 8 |
| 2 | 30 | 150 | 988 | 120 | \ | \ | 1 | 8 |
| 3 | 32 | 155 | 1077 | 240 | 20 | \ | 1 | 8 |
| 4 | 32 | 155 | 1165 | 400 | \ | \ | 1 | 8 |
| 5 | 32 | 155 | 1254 | 600 | \ | \ | 1 | 8 |
| 6 | 35 | 160 | 1342 | 840 | 100 | \ | 1 | 8 |
| 7 | 35 | 160 | 1431 | 1120 | \ | \ | 1 | 8 |
| 8 | 35 | 160 | 1519 | 1440 | \ | \ | 1 | 8 |
| 9 | 39 | 165 | 1608 | 1800 | 200 | 10 | 1 | 8 |
| 10 | 39 | 165 | 1696 | 1900 | \ | \ | 1 | 8 |
| 11 | 39 | 165 | 1785 | 2000 | \ | \ | 1 | 8 |
| 12 | 43 | 175 | 1873 | 2100 | 400 | 20 | 1 | 8 |
| 13 | 43 | 175 | 1962 | 2200 | \ | \ | 3 | 10 |
| 14 | 43 | 175 | 2050 | 2300 | \ | \ | 3 | 10 |
| 15 | 46 | 185 | 2139 | 2400 | 600 | 30 | 3 | 10 |
| 16 | 46 | 185 | 2227 | 2500 | \ | \ | 5 | 12 |
| 17 | 46 | 185 | 2316 | 2600 | \ | \ | 5 | 12 |
| 18 | 49 | 195 | 2404 | 2700 | 600 | 50 | 5 | 12 |
| 19 | 49 | 195 | 2493 | 2800 | \ | \ | 7 | 14 |
| 20 | 49 | 195 | 2581 | 2900 | \ | \ | 7 | 14 |
| 21 | 52 | 205 | 2670 | 3000 | 600 | 100 | 7 | 14 |
| 22 | 52 | 205 | 2758 | 3100 | \ | \ | 8 | 15 |
| 23 | 52 | 205 | 2847 | 3200 | \ | \ | 8 | 15 |
| 24 | 55 | 215 | 2935 | 3300 | 600 | 120 | 8 | 15 |
| 25 | 55 | 215 | 3024 | 3400 | \ | \ | 9 | 16 |
| 26 | 55 | 215 | 3112 | 3500 | \ | \ | 9 | 16 |
| 27 | 60 | 225 | 3200 | 3600 | 600 | 150 | 9 | 16 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/08/12">
        <TimelineRow>反击卡组在神勇奖章活动中开放。同一活动还开放临时兵种<a href="/upgrade/elephant-rider-temp">大象骑士</a>。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/07/14">
        <TimelineRow>调整各等级每次反击回血和3至27级的反击伤害，并移除被动伤害加成。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/16">
        <TimelineRow>反击卡组已加入游戏文件。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>


