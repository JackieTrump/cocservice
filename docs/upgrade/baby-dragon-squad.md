---
title: "飞龙宝宝小队升级数据 - 部落冲突"
navTitle: "飞龙宝宝小队"
shownTitle: "飞龙宝宝小队"
description: "部落冲突（COC）飞龙宝宝小队升级数据与属性，包含各等级占据人口、火冒三丈、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "谁要是能找到暴走三胞胎，必有重赏"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Baby_Dragon_Squad
canonical: /upgrade/baby-dragon-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="baby-dragon-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/baby-dragon'>飞龙宝宝</a>×3 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="12" />
    <UnitProperty pKey="所需大本等级" pValue="19" />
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

| 等级 | 占据人口 | 火冒三丈<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| ---- | -------- | -------- | -------- | -------- | ------------ | ------------ |
| 1    | 26 | \ | \ | \ | \ | 19 |
| 2    | 26 | 伤害+100% | 2750W | 13 | 17 | 19 |
| 3    | 24 | 伤害+100% | 3200W | 15 | 17 | 19 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **火冒三丈**：飞龙宝宝周围没有小队以外的空中部队时，伤害提高100%。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出飞龙宝宝小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>