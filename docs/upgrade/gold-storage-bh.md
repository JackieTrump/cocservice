---
title: "夜世界储金罐升级数据 - 部落冲突"
navTitle: "储金罐"
shownTitle: "储金罐"
description: "部落冲突（COC）储金罐升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅储金罐的数据。"
flavorText: "您珍贵的金币都存在这里！不要让狡猾的哥布林有机可乘！升级储金罐，提高它们的容量和抗打击能力。"
module: upgrade-bh
imgFolder: bh_buildings/1203
wiki: https://clashofclans.fandom.com/wiki/Gold_Storage/Builder_Base
canonical: /upgrade/gold-storage-bh
---

- *如想查看家乡的储金罐，请访问：[储金罐](/upgrade/gold-storage)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Gold_Storage10.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Gold_Storage1.png"/>
        <UnitImg imgTitle="2级" imgSrc="Gold_Storage2.png"/>
        <UnitImg imgTitle="3级" imgSrc="Gold_Storage3.png"/>
        <UnitImg imgTitle="4级" imgSrc="Gold_Storage4.png"/>
        <UnitImg imgTitle="5级" imgSrc="Gold_Storage5.png"/>
        <UnitImg imgTitle="6级" imgSrc="Gold_Storage6.png"/>
        <UnitImg imgTitle="7级" imgSrc="Gold_Storage7.png"/>
        <UnitImg imgTitle="8级" imgSrc="Gold_Storage8.png"/>
        <UnitImg imgTitle="9级" imgSrc="Gold_Storage9.png"/>
        <UnitImg imgTitle="10级" imgSrc="Gold_Storage10.png"/>
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-2, 3-5, 6-10" />
    <BuildingNumRow title="合计" num="0, 1, 2" />
    <BuildingNumRow title="第一区域的建筑数量上限" num="\, \, 1" />
    <BuildingNumRow title="第二区域的建筑数量上限" num="\, \, 1" />
</BuildingNum>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />  
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 1,
        "type": "number",
        "icon": "Gold2",
        "noGoldPass": true
    },
    {
        "column": 3,
        "type": "cost",
        "gpClass": "building",
        "icon": "Elixir2"
    },      
    {
        "column": 4,
        "type": "time",
        "gpClass": "building"
    },
    {
        "column": 5,
        "type": "exp",
        "icon": "Exp"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 最大储量 | 生命值 | 升级费用 | 升级时间 | 升级后可<br>获得的经验 | 所需夜世界<br>大本营等级 |
|  --- |   ---   |   ---  |    ---  |   ---   |         ---         |         ---          |
|  1   |   70k   |   650  |    20k  | 0, 0,30 |                     |           3          |
|  2   |  150k   |   800  |    80k  | 0, 1    |                     |           3          |
|  3   |  250k   |   975  |   200k  | 0, 3    |                     |           3          |
|  4   |  350k   |  1150  |   300k  | 0, 6    |                     |           4          |
|  5   |  600k   |  1350  |   600k  | 0,12    |                     |           5          |
|  6   |  800k   |  1600  |     1M  | 1       |                     |           6          |
|  7   |  1.2M   |  1850  |   1.5M  | 2       |                     |           7          |
|  8   |  1.6M   |  2150  |     2M  | 3       |                     |           8          |
|  9   |    2M   |  2450  |   2.5M  | 4       |                     |           9          |
| 10   |  2.5M   |  2750  |   3.2M  | 5       |                     |          10          |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2023/05/15">
        <TimelineRow>夜世界重做，建筑的数值重新平衡，伤害、生命值等数据有变化。</TimelineRow>
        <TimelineRow>5~9级储金罐的升级费用增加。</TimelineRow>
        <TimelineRow>夜世界10本推出，储金罐可升至10级。</TimelineRow>
    </TimelineItem>
     <TimelineItem date="2019/06/18">
        <TimelineRow>夜世界9本推出，储金罐可升至9级。</TimelineRow>
    </TimelineItem>   
    <TimelineItem :historyBottom="true" />
</Timeline>