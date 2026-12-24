---
title: "炸弹人小队升级数据 - 部落冲突"
navTitle: "炸弹人小队"
shownTitle: "炸弹人小队"
description: "部落冲突（COC）炸弹人小队升级数据与属性，包含各等级占据人口、隐秘开场、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "一支由五个炸弹人组成的爆破小队，从来不午休。新来的那个急着表现，总是第一个冲上去吸引火力、触发陷阱。"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Wall_Breaker_Squad
canonical: /upgrade/wall-breaker-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="wall-breaker-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/wall-breaker'>炸弹人</a>×5 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="3" />
    <UnitProperty pKey="所需大本等级" pValue="10" />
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

| 等级 | 占据人口 | 隐秘开场<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| ---- | -------- | -------- | -------- | -------- | ------------ | ------------ |
| 1    | 8 | \ | \ | \ | \ | 10 |
| 2    | 8 | 3秒 | 2300W | 10,12 | 17 | 10 |
| 3    | 8 | 4秒 | 3050W | 14 | 17 | 10 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **隐秘开场**：小队成员部署后会进入隐形状态，升级数据表中为隐形时长。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出炸弹人小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>