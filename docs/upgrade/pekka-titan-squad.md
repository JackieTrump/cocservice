---
title: "皮卡泰坦小队升级数据 - 部落冲突"
navTitle: "皮卡泰坦小队"
shownTitle: "皮卡泰坦小队"
description: "部落冲突（COC）皮卡泰坦小队升级数据与属性，包含各等级占据人口、集火攻击、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "皮卡超人沉默寡言，而雷霆泰坦就喜欢这一点。"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/P.E.K.K.A_Titan_Squad
canonical: /upgrade/pekka-titan-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="pekka-titan-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/pekka'>皮卡超人</a>×1<br><a href='/upgrade/electro-titan'>雷霆泰坦</a>×1 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="10" />
    <UnitProperty pKey="所需大本等级" pValue="17" />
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

| 等级 | 占据人口 | 集火攻击<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| ---- | -------- | -------- | -------- | -------- | ------------ | ------------ |
| 1    | 46 | \ | \ | \ | \ | 17 |
| 2    | 46 | 攻击同一目标 | 2800W | 13,6 | 17 | 17 |
| 3    | 44 | 攻击同一目标 | 3200W | 15,6 | 17 | 17 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **集火攻击**：小队成员会攻击同一个目标。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出皮卡泰坦小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>