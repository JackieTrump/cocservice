---
title: "女巫戈仑小队升级数据 - 部落冲突"
navTitle: "女巫戈仑小队"
shownTitle: "女巫戈仑小队"
description: "部落冲突（COC）女巫戈仑小队升级数据与属性，包含各等级占据人口、溅射抗性、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "巨石与巫术。"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Golem_Witch_Squad
canonical: /upgrade/golem-witch-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="golem-witch-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/golem'>戈仑石人</a>×1<br><a href='/upgrade/witch'>女巫</a>×4 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="6" />
    <UnitProperty pKey="所需大本等级" pValue="13" />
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
| 1    | 55 | \ | \ | \ | \ | 13 |
| 2    | 55 | 3 | 420K | 13 | 17 | 13 |
| 3    | 55 | 2 | 500K | 16 | 17 | 13 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **溅射抗性**：受到**敌方**范围伤害（如：[巨型炸弹](/upgrade/giant-bomb)、[隐形炸弹](/upgrade/bomb)等）时，一次爆炸最多只能命中小队内一定数量的单位；升级数据表中所对应的数值就是该上限，数值越小抗性越强。女巫召唤的骷髅兵和戈仑石人生成的小戈仑石人不具有溅射抗性。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出女巫戈仑小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>