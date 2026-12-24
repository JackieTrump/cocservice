---
title: "气球兵小队升级数据 - 部落冲突"
navTitle: "气球兵小队"
shownTitle: "气球兵小队"
description: "部落冲突（COC）气球兵小队升级数据与属性，包含各等级占据人口、陷阱感知、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "这些专挑防御建筑下手的家伙，原本栖身在热气球湾，靠那里喷涌的温泉为生。后来报名参加了小队训练营的集训。别担心，骷髅兵可不会想家。"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Balloon_Squad
canonical: /upgrade/balloon-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="balloon-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/balloon'>气球兵</a>×4 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="5" />
    <UnitProperty pKey="所需大本等级" pValue="12" />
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
| 1    | 16 | \ | \ | \ | \ | 12 |
| 2    | 16 | 15% | 2850W | 13,12 | 17 | 12 |
| 3    | 16 | 20% | 3200W | 15,12 | 17 | 12 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **陷阱感知**：小队成员受到的陷阱伤害降低；升级数据表中为降低比例。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出气球兵小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>