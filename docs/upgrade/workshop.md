---
title: "攻城机器工坊升级数据 - 部落冲突"
navTitle: "攻城机器工坊"
shownTitle: "攻城机器工坊"
description: "部落冲突（COC）攻城机器工坊升级数据：涵盖各等级可容纳攻城机器数量、生命值、升级费用与时间及解锁攻城机器，适合查询工坊升级与解锁条件。"
flavorText: "攻城机器工坊是专门建造攻城机器的地方。升级攻城机器工坊以解锁不同的攻城机器！"
module: upgrade-home
imgFolder: home_buildings/0486
wiki: https://clashofclans.fandom.com/wiki/Workshop
canonical: /upgrade/workshop
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Workshop8.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Workshop1.png" />
        <UnitImg imgTitle="2级" imgSrc="Workshop2.png" />
        <UnitImg imgTitle="3级" imgSrc="Workshop3.png" />
        <UnitImg imgTitle="4级" imgSrc="Workshop4.png" />
        <UnitImg imgTitle="5级" imgSrc="Workshop5.png" />
        <UnitImg imgTitle="6级" imgSrc="Workshop6.png" />
        <UnitImg imgTitle="7级" imgSrc="Workshop7.png" />
        <UnitImg imgTitle="8级" imgSrc="Workshop8.png" />
        <UnitImg imgTitle="9级" imgSrc="workshop-9.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-11, 12-19" />
    <BuildingNumRow title="建筑数量" num="     0,       1" />
</BuildingNum>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="4×4" />
    <UnitProperty pKey="判定面积" pValue="4×4" :isJudgeSquare="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 3,
        "type": "cost",
        "gpClass": "building",
        "icon": "Elixir"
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

| 等级 |可容纳的攻<br>城机器数量| 生命值 | 升级费用 | 升级时间 |升级后可获<br>得的经验|所需<br>大本等级|解锁的<br>攻城机器|
| ---- |          ---         |   --- |    ---   |   ---   |         ---        |       ---     |        ----     |
|   1  |           1          |  1000 |   2.4M   |   2     |                    |       12      |<a href="/upgrade/wall-wrecker">攻城战车</a>|
|   2  |           2          |  1100 |   3.7M   |   3     |                    |       12      |<a href="/upgrade/battle-blimp">攻城飞艇</a>|
|   3  |           3          |  1200 |     5M   |   3,12  |                    |       12      |<a href="/upgrade/stone-slammer">攻城气球</a>|
|   4  |           3          |  1300 |   8.7M   |   4     |                    |       13      |<a href="/upgrade/siege-barracks">攻城训练营</a>|
|   5  |           3          |  1400 |     9M   |   5     |                    |       13      |<a href="/upgrade/log-launcher">攻城滚木车</a>|
|   6  |           3          |  1500 |    10M   |   5,12  |                    |       14      |<a href="/upgrade/flame-flinger">攻城烈焰车</a>|
|   7  |           3          |  1600 |    11M   |   6     |                    |       15      |<a href="/upgrade/battle-drill">攻城钻机</a>|
|   8  |           3          |  1700 |    13M   |   7     |                    |       16      |<a href="/upgrade/troop-launcher">部队发射器</a>|
| 9 | 3 | 1800 | 18.5M | 10,12 |  | 17 |<a href="/upgrade/sky-wagon">空中战车</a>|
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增9级攻城机器工坊，解锁空中战车。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>3~8级攻城机器工坊的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24"> 
        <TimelineRow>1~3、5~8级攻城机器工坊的升级时间减少。</TimelineRow>
        <TimelineRow>2~8级攻城机器工坊的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">  
        <TimelineRow>16本新增8级攻城机器工坊，新攻城机器：部队发射器。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">  
        <TimelineRow>3~7级攻城机器工坊的升级时间减少。</TimelineRow>
        <TimelineRow>1~3、7级攻城机器工坊的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>4~7级攻城机器工坊的升级时间减少。</TimelineRow>
        <TimelineRow>7级攻城机器工坊的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>6~7级攻城机器工坊厂的升级时间减少。</TimelineRow>
        <TimelineRow>6级攻城机器工坊厂的升级费用1650万减少到1400万。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>1~5级攻城机器工坊的升级时间减少。</TimelineRow>
        <TimelineRow>1~5级攻城机器工坊的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>攻城机器工坊升级时兵种可继续建造攻城机器，但建造速度减半（建造时间翻倍）。</TimelineRow>
        <TimelineRow>15本推出，并在15本新增7级攻城机器工坊，可解锁新的攻城机器：攻城钻机。</TimelineRow>
        <TimelineRow>1~6级攻城机器工坊的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>1~2级攻城机器工坊的升级费用降低。</TimelineRow>
        <TimelineRow>14本新增6级攻城机器工坊，新攻城机器：攻城烈焰车。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/12/07">
        <TimelineRow>13本可以将攻城机器工坊升到5级了，新攻城机器：攻城滚木车。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>13本可以将攻城机器工坊升到4级了，新攻城机器：攻城训练营。</TimelineRow>
        <TimelineRow>攻城机器工坊的占地面积由5*5改为4*4，但是判定面积没变。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>