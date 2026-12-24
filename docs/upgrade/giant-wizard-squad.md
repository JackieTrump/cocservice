---
title: "巨人法师小队升级数据 - 部落冲突"
navTitle: "巨人法师小队"
shownTitle: "巨人法师小队"
description: "部落冲突（COC）巨人法师小队升级数据与属性，包含各等级占据人口、溅射抗性、升级花费、升级时间、所需大本等级与实验室等级。"
flavorText: "巨人没什么耐心，法师却是出了名地爱摆架子，总是姗姗来迟。对这支小队而言，准不准时无所谓，摧毁率最重要！"
module: upgrade-home
imgFolder: home_tech/squads
wiki: https://clashofclans.fandom.com/wiki/Giant_Wizard_Squad
canonical: /upgrade/giant-wizard-squad
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="giant-wizard-squad.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description"/>

<SmallTitle>重要说明</SmallTitle>

&emsp;&emsp;在[小队训练营](/upgrade/squad-barracks)解锁后，小队成员沿用对应兵种的研究等级。混合小队中尚未解锁的兵种以1级出战。小队不能捐赠，19本可在[实验室](/upgrade/laboratory)研究小队能力。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="小队成员" pValue="<span style='line-height: 1'><a href='/upgrade/giant'>巨人</a>×3<br><a href='/upgrade/wizard'>法师</a>×5 </span>" />
    <UnitProperty pKey="所需小队训练营等级" pValue="2" />
    <UnitProperty pKey="所需大本等级" pValue="9" />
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

| 等级 | 占据人口 | 溅射抗性<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| ---- | -------- | -------- | -------- | -------- | ------------ | ------------ |
| 1    | 25 | \ | \ | \ | \ | 9 |
| 2    | 25 | 5 | 2500W | 12 | 17 | 9 |
| 3    | 25 | 4 | 3250W | 16 | 17 | 9 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> **溅射抗性**：受到**敌方**范围伤害（如：[法师塔](/upgrade/wizard-tower)、[炸弹塔](/upgrade/bomb-tower)等）时，一次爆炸最多只能命中小队内一定数量的单位；升级数据表中所对应的数值就是该上限，数值越小抗性越强。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>推出巨人法师小队，共3级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>