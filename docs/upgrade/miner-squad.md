---
title: "掘地矿工小队升级数据 - 部落冲突"
navTitle: "掘地矿工小队"
shownTitle: "掘地矿工小队"
description: "部落冲突（COC）掘地矿工小队升级数据与属性，包含各等级占据人口、陷阱感知、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "十把铲子，十条地道，送给敌人的十份惊喜！"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Miner_Squad
canonical: /upgrade/miner-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="miner-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/miner'>掘地矿工</a>×10 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="8" />
    <UnitProperty pKey="所需大本等级" pValue="15" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    { "column": 3, "type": "cost", "gpClass": "research", "icon": "Elixir" },
    { "column": 4, "type": "time", "gpClass": "research" }
];
</script>

<span id="ref-1" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 占据人口 | 陷阱感知<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| ---- | -------- | -------- | -------- | -------- | ------------ | ------------ |
| 1    | 48 | \ | \ | \ | \ | 15 |
| 2    | 48 | 30% | 2100W | 10 | 17 | 15 |
| 3    | 48 | 40% | 3050W | 13,12 | 17 | 15 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **陷阱感知**：小队成员受到的陷阱伤害降低；升级数据表中为降低比例。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出掘地矿工小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>