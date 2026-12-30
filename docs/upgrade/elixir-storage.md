---
title: "圣水瓶升级数据 - 部落冲突"
navTitle: "圣水瓶"
shownTitle: "圣水瓶"
description: "部落冲突（COC）圣水瓶升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅圣水瓶的数据。"
flavorText: "圣水瓶用来保存从地下收集的圣水。升级圣水瓶以提升其存储上限。"
module: upgrade-home
imgFolder: home_buildings/0405
wiki: https://clashofclans.fandom.com/wiki/Elixir_Storage
canonical: /upgrade/elixir-storage
---

- *如想查看夜世界的圣水瓶，请访问：[夜世界圣水瓶](/upgrade/elixir-storage-bh)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Elixir_Storage19.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Elixir_Storage1.png" />
        <UnitImg imgTitle="2级" imgSrc="Elixir_Storage2.png" />
        <UnitImg imgTitle="3级" imgSrc="Elixir_Storage3.png" />
        <UnitImg imgTitle="4级" imgSrc="Elixir_Storage4.png" />
        <UnitImg imgTitle="5级" imgSrc="Elixir_Storage5.png" />
        <UnitImg imgTitle="6级" imgSrc="Elixir_Storage6.png" />
        <UnitImg imgTitle="7级" imgSrc="Elixir_Storage7.png" />
        <UnitImg imgTitle="8级" imgSrc="Elixir_Storage8.png" />
        <UnitImg imgTitle="9级" imgSrc="Elixir_Storage9.png" />
        <UnitImg imgTitle="10级" imgSrc="Elixir_Storage10.png" />
        <UnitImg imgTitle="11级" imgSrc="Elixir_Storage11.png" />
        <UnitImg imgTitle="12级" imgSrc="Elixir_Storage12.png" />
        <UnitImg imgTitle="13级" imgSrc="Elixir_Storage13.png" />
        <UnitImg imgTitle="14级" imgSrc="Elixir_Storage14.png" />
        <UnitImg imgTitle="15级" imgSrc="Elixir_Storage15.png" />
        <UnitImg imgTitle="16级" imgSrc="Elixir_Storage16.png" />
        <UnitImg imgTitle="17级" imgSrc="Elixir_Storage17.png" />
        <UnitImg imgTitle="18级" imgSrc="Elixir_Storage18.png" />
        <UnitImg imgTitle="19级" imgSrc="Elixir_Storage19.png" />
        <UnitImg imgTitle="20级" imgSrc="elixir-storage-20.webp" />
    </UnitImgGroup>
    </Panel>


<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-2, 3-7, 8, 9-19" />
    <BuildingNumRow title="建筑数量" num="    1,     2, 3,      4" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

[雷电法术](/upgrade/lightning-spell) 和 [地震法术](/upgrade/earthquake-spell) 不能对资源仓库造成伤害。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="掠夺比例" pValue="点击查看" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 1,
        "type": "number",
        "icon": "Elixir",
        "noGoldPass": true
    },
    {
        "column": 3,
        "type": "cost",
        "gpClass": "building",
        "icon": "Gold"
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

| 等级 | 最大储量 | 生命值 | 升级费用 |   升级时间   | 升级后可获<br>得的经验 | 所需<br>大本等级 |
| ---- |  ----   |  ---- |    ---   |      ---    |         ---          |       ---       |
|   1  |  1.5k   |   150 |    300   |  0, 0, 0,10 |                      |         1       |
|   2  |  3.0k   |   300 |    750   |  0, 0, 2    |                      |         2       |
|   3  |  6.0k   |   450 |   1500   |  0, 0, 5    |                      |         2       |
|   4  |   12k   |   600 |   3000   |  0, 0,15    |                      |         3       |
|   5  |   25k   |   800 |   6000   |  0, 0,30    |                      |         3       |
|   6  |   45k   |  1000 |    12k   |  0, 1       |                      |         3       |
|   7  |  100k   |  1250 |    25k   |  0, 2       |                      |         4       |
|   8  |  225k   |  1500 |    50k   |  0, 3       |                      |         4       |
|   9  |  450k   |  1700 |   100k   |  0, 4       |                      |         5       |
|  10  |  850k   |  1900 |   250k   |  0, 5       |                      |         6       |
|  11  | 1.75M   |  2100 |   500k   |  0, 6       |                      |         7       |
|  12  |    2M   |  2500 |     1M   |  0,12       |                      |        11       |
|  13  |    3M   |  2900 |   1.8M   |  1          |                      |        12       |
|  14  |    4M   |  3300 |   2.8M   |  2          |                      |        13       |
|  15  |   4.5M  |  3700 |     3M   |  3          |                      |        14       |
|  16  |     5M  |  3900 |     4M   |  4          |                      |        15       |
|  17  |   5.5M  |  4050 |   5.5M   |  5          |                      |        16       |
|  18  |     6M  |  4200 |    10M   |  7          |                      |        17       |
|  19  |   6.5M  |  4300 |    18M   |  12,12      |                      |        18       |
| 20 | 7M | 4400 | 18M | 11 | | 19 |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增20级圣水瓶。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增19级圣水瓶。</TimelineRow>
        <TimelineRow>18级圣水瓶的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/16">
        <TimelineRow>1~9级圣水瓶的生命值减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>3~6、8~17级圣水瓶的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>17~18级圣水瓶的资源储量增加。</TimelineRow>
        <TimelineRow>2~8级圣水瓶的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增18级圣水瓶。</TimelineRow>
        <TimelineRow>15~17级圣水瓶的升级费用降低。</TimelineRow>
        <TimelineRow>17级圣水瓶的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>12~16级圣水瓶的升级时间减少。</TimelineRow>
        <TimelineRow>15级圣水瓶的升级费用降低，与储金罐保持一致。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>新增17级圣水瓶，16级大本营可解锁。</TimelineRow>
        <TimelineRow>15级圣水瓶的升级费用由550万降低到450万。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>13~14级圣水瓶的升级时间减少。</TimelineRow>
        <TimelineRow>13~14级圣水瓶的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增16级圣水瓶。</TimelineRow>
        <TimelineRow>12~15级圣水瓶的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>14本推出，并在14本新增15级圣水瓶。</TimelineRow>
        <TimelineRow>2~3级圣水瓶的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>新增14级圣水瓶，13级大本营可解锁。</TimelineRow>
        <TimelineRow>13级圣水瓶的容量增加50万。</TimelineRow>
        <TimelineRow>12级大本营可掠夺的金币增加至50万（不含采集器和城堡）。</TimelineRow>
    </TimelineItem>
        <TimelineItem date="2019/04/02">
        <TimelineRow>10~13级圣水瓶的升级时间减少。</TimelineRow>
        <TimelineRow>12~13级圣水瓶的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>