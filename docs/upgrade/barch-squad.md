---
title: "野蛮人弓箭手小队升级数据 - 部落冲突"
navTitle: "野蛮人弓箭手小队"
shownTitle: "野蛮人弓箭手小队"
description: "部落冲突（COC）野蛮人弓箭手小队升级数据与属性，包含各等级占据人口、溅射抗性、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "战斗打响，应声而至。"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Barch_Squad
canonical: /upgrade/barch-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="barch-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<p style='line-height: 1'><a href='/upgrade/barbarian'>野蛮人</a>×15<br>
    <a href='/upgrade/archer'>弓箭手</a>×15 </p>"/>
    <UnitProperty pKey="所需小队训练营等级" pValue="1" />
    <UnitProperty pKey="所需大本等级" pValue="8" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 3,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 4,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 占据人口 | 溅射抗性<sup id="ref-1" style="scroll-margin-top: 100px"><a href="#fn-1" title="查看脚注">①</a></sup>  | 升级花费 | 升级时间 |  所需实验室等级 | 所需大本等级 |
| ---- | -------- | -------- | -------- | -------- | ------------ | ------------ |
| 1    | 15       | \        | \        | \        | \            | 8            |
| 2    | 15       | 6        | 2350W    | 11       | 17           | 19           |
| 3    | 15       | 5        | 3250W    | 15,12    | 17           | 19           |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 100px">①</span> **溅射抗性**：受到**敌方**范围伤害（如：[迫击炮](/upgrade/mortar)、[投石炮](/upgrade/scattershot)等）时，一次爆炸最多只能命中小队内一定数量的单位；升级数据表中所对应的数值就是该上限，数值越小抗性越强。 <a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出野蛮人弓箭手小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>