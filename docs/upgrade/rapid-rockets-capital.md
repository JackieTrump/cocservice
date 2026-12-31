---
title: "都城疾速火箭（多管火箭）升级数据 - 部落冲突"
navTitle: "疾速火箭"
shownTitle: "疾速火箭（多管火箭）"
description: "部落冲突（COC）疾速火箭升级数据：涵盖各等级每秒伤害、每次伤害、生命值、升级费用与摧毁奖励，适合查询都城速射防御数据。"
flavorText: "这台机器装填有多发火箭。和防空火箭相比，它射程更短，但攻势更猛烈，弥补了射程上的不足。"
module: upgrade-capital
imgFolder: capital_buildings/2209
wiki: https://clashofclans.fandom.com/wiki/Rapid_Rockets
canonical: /upgrade/rapid-rockets-capital
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Rapid_Rockets5.png" :imgAlt="$frontmatter.navTitle"
    :description="$frontmatter.flavorText || $frontmatter.description"
    :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="废墟" imgSrc="Rapid_Rockets_Ruin.png" />
        <UnitImg imgTitle="1级" imgSrc="Rapid_Rockets1.png" />
        <UnitImg imgTitle="2级" imgSrc="Rapid_Rockets2.png" />
        <UnitImg imgTitle="3级" imgSrc="Rapid_Rockets3.png" />
        <UnitImg imgTitle="4级" imgSrc="Rapid_Rockets4.png" />
        <UnitImg imgTitle="5级" imgSrc="Rapid_Rockets5.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>都城大本营的建筑数量</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-3, 4, 5, 6, 7-10" />
    <BuildingNumRow title="建筑数量" num="    0, 2, 4, 6, 8" />
</BuildingNum>

<SmallTitle>各子城的建筑数量</SmallTitle>

<DistrictTable>

|             |   1   |   2   |   3   |   4   |   5   |
|     ---     |  ---  |  ---  |  ---  |  ---  |  ---  |
|  野蛮人兵营  |   0   |   0   |   2   |   3   |   4   |
|   气球环礁   |   4   |   4   |   4   |   4   |   4  |
| 建筑工人工坊 |   2   |   3   |   4   |   4   |   4   |
|   戈仑石场   |   1   |   2   |   3   |   3   |   3   |
|   骷髅公园   |   2   |   3   |   4   |   5   |   \   |
|  哥布林矿井  |   2   |   4   |   6   |   8   |   \   |

</DistrictTable>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="2×2" />
    <UnitProperty pKey="判定面积" pValue="1×1" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅空中目标" />
    <UnitProperty pKey="射程" pValue="7格" />
    <UnitProperty pKey="攻速" pValue="<span class='cp-property-fn'>2.15秒/轮&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 疾速的攻击节奏是0.32秒一发，5发后休息0.55秒。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "icon": "Gold3",
        "noGoldPass": true
    },
    {
        "column": 5,
        "type": "number",
        "icon": "Gold3",
        "noGoldPass": true
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 升级费用 | 摧毁奖励 |所需都城<br>大本等级|所需子城<br>大本等级|
| ---- |   ---   |   ---   |   ---  |   ---   |   ---   |        ---        |        ---       |
|   1  |   328   |   143   |  1400  |  5.5k   |   130   |         4         |         1        |
|   2  |   372   |   162   |  1500  |   11k   |   140   |         5         |         2        |
|   3  |   417   |   181   |  1600  |   22k   |   150   |         6         |         3        |
|   4  |   461   |   200   |  1700  |   36k   |   160   |         8         |         4        |
|   5  |   505   |   220   |  1900  |   60k   |   170   |         10        |         5        |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2023/09/14">
        <TimelineRow>2~5级疾速火箭的每秒伤害降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/05/02">
        <TimelineRow>疾速火箭随着部落都城玩法一同推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>