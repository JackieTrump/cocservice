---
title: "英雄猎手（头号杀手）升级数据 - 部落冲突"
navTitle: "英雄猎手"
shownTitle: "英雄猎手（头号杀手）"
description: "部落冲突（COC）英雄猎手升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅英雄猎手的数据。"
flavorText: "英雄猎手在战场上只有一个任务：消灭敌方英雄。此外，她还在村庄药剂师那儿兼职。身体轻盈的她能轻松跳过城墙，而且她的兵器可以减缓目标的移动速度和攻击速度。"
module: upgrade-home
imgFolder: home_tech/0088
wiki: https://clashofclans.fandom.com/wiki/Headhunter
canonical: /upgrade/headhunter
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Headhunter_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Headhunter1.png" />
        <UnitImg imgTitle="2级" imgSrc="Headhunter2.png" />
        <UnitImg imgTitle="3级" imgSrc="Headhunter3.png" />
        <UnitImg imgTitle="4级" imgSrc="headhunter-4.webp" />
        <UnitImg imgTitle="5级" imgSrc="headhunter-5.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 英雄猎手的技能：攻击时有毒药效果，可以减缓敌军的移动速度和攻击速度。此外，英雄猎手还可以跳墙。
2. 英雄猎手的毒药效果只对部队、英雄和攻城机器有效，它不能对建筑造成伤害，也不能减缓建筑的攻击速度。
3. 英雄猎手的毒药效果和其他具有毒药效果的单位（如 [猛蜥](/upgrade/poison-lizard)、[毒药法术](/upgrade/poison-spell)）叠加时取效果最强的那个。另外，英雄猎手的毒药效果对英雄没有衰减（不但没有衰减甚至还有4倍伤害）。
4. 英雄猎手也具有和毒药法术类似的减速效果，但英雄猎手的伤害不是随时间递增的，而是会立即达到最大伤害，这一点又和毒药法术不同。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面远程单位" />
    <UnitProperty pKey="攻击偏好" pValue="英雄 （4倍伤害）" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="6" />
    <UnitProperty pKey="移动速度" pValue="3格/秒" />
    <UnitProperty pKey="攻击速度" pValue="0.6秒/次" />
    <UnitProperty pKey="攻击距离" pValue="3格" />
    <UnitProperty pKey="所需暗黑训练营等级" pValue="9" />
    <UnitProperty pKey="所需大本等级" pValue="12" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="3,3,135,Dark_Elixir" :isDonationCost="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 7,
        "type": "cost",
        "gpClass": "research",
        "icon": "Dark_Elixir"
    },
    {
        "column": 8,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<span id="ref-1" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |  每秒伤害 | 每次伤害 |每秒伤害<br>（对英雄）|每次伤害<br>（对英雄）| <span class="cp-th-wrap-footnote"></span>毒药法术<sup><a href="#fn-1" title="查看脚注">①</a></sup><br>效果| 生命值 | 升级花费| 升级时间 |所需<br>实验室等级|所需<br>大本等级|
| ---- |   ----   |   ----  |        ---        |        ---        |            ----           |  ---- |  ----  |   ----   |       ----     |      ----     |
| 1 | 105 | 63 | 420 | 252 | 40%/55% | 360 | \ | \ | 1 | 12 |
| 2 | 115 | 69 | 460 | 276 | 42%/60% | 400 | 45K | 4 | 10 | 12 |
| 3 | 125 | 75 | 500 | 300 | 44%/65% | 440 | 90K | 7 | 11 | 13 |
| 4 | 135 | 81 | 540 | 324 | 46%/68% | 500 | 275K | 10 | 16 | 18 |
| 5 | 145 | 87 | 580 | 348 | 48%/70% | 560 | 425K | 12,12 | 17 | 19 |

</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 毒药法术效果：移动速度降低 / 攻击速度降低。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本新增5级英雄猎手。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/04/27">
    <TimelineRow>新增4级英雄猎手。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2~3级英雄猎手的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>英雄猎手的训练时间由1:00改为0:50</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>2~3级英雄猎手的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>2~3级英雄猎手的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>2~3级英雄猎手的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/29">
        <TimelineRow>1~3级英雄猎手的每秒伤害从108/120/132降至105/115/125。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
    <TimelineRow>修复了英雄猎手的淬毒效果持续时间计时不太准确的问题。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/06/22">
        <TimelineRow>12本可解锁新兵种：英雄猎手。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>