---
title: "亡灵小队升级数据 - 部落冲突"
navTitle: "亡灵小队"
shownTitle: "亡灵小队"
description: "部落冲突（COC）亡灵小队升级数据与属性，包含各等级占据人口、溅射抗性、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "没想到，亡灵竟然是群居生物。这些小家伙是在一条暗黑重油峡谷的裂缝中被发现的，尤其喜欢八只一组结伴玩耍。法师研究表明，它们一经部署，就会进入横扫村庄的狂热状态。"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Minion_Squad
canonical: /upgrade/minion-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="minion-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/minion'>亡灵</a>×8 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="4" />
    <UnitProperty pKey="所需大本等级" pValue="11" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    { "column": 3, "type": "cost", "gpClass": "research", "icon": "Dark_Elixir" },
    { "column": 4, "type": "time", "gpClass": "research" }
];
</script>

<span id="ref-1" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 占据人口 | 溅射抗性<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| ---- | -------- | -------- | -------- | -------- | ------------ | ------------ |
| 1    | 12 | \ | \ | \ | \ | 11 |
| 2    | 12 | 3 | 370K | 11,12 | 17 | 11 |
| 3    | 12 | 2 | 465K | 14 | 17 | 11 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **溅射抗性**：受到**敌方**范围伤害（如：[天鹰火炮](/upgrade/eagle-artillery)、[烟花炮手塔](/upgrade/firecracker-tower)等）时，一次爆炸最多只能命中小队内一定数量的单位；升级数据表中所对应的数值就是该上限，数值越小抗性越强。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出亡灵小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>