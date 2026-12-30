---
title: "巨型炸弹（大炸弹、巨炸）升级数据 - 部落冲突"
navTitle: "巨型炸弹"
shownTitle: "巨型炸弹（大炸弹、巨炸）"
description: "部落冲突（COC）巨型炸弹升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅巨型炸弹的数据。"
flavorText: "如果你想要的是一场大爆炸，那选巨型炸弹准没错。"
module: upgrade-home
imgFolder: home_buildings/0383
wiki: https://clashofclans.fandom.com/wiki/Giant_Bomb
canonical: /upgrade/giant-bomb
---

- 游戏中还存在另一种大炸弹，详见：[终极炸弹](/upgrade/giga-bomb)。

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Giant_Bomb_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup title="常规模型" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1-2级" imgSrc="Giant_Bomb1.png" />
        <UnitImg imgTitle="3-4级" imgSrc="Giant_Bomb3.png" />
        <UnitImg imgTitle="5-6级" imgSrc="Giant_Bomb5.png" />
        <UnitImg imgTitle="7-8级" imgSrc="Giant_Bomb7.png" />
        <UnitImg imgTitle="9-10级" imgSrc="Giant_Bomb9.png" />
        <UnitImg imgTitle="11级" imgSrc="Giant_Bomb11.png" />
        <UnitImg imgTitle="12级" imgSrc="giant-bomb-12.webp" />
    </UnitImgGroup>
    <UnitImgGroup title="未重新布置" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1-2级" imgSrc="Giant_Bomb1_unarmed.png" />
        <UnitImg imgTitle="3-4级" imgSrc="Giant_Bomb3_unarmed.png" />
        <UnitImg imgTitle="5-6级" imgSrc="Giant_Bomb5_unarmed.png" />
        <UnitImg imgTitle="7-8级" imgSrc="Giant_Bomb7_unarmed.png" />
        <UnitImg imgTitle="9-10级" imgSrc="Giant_Bomb9_unarmed.png" />
        <UnitImg imgTitle="11级" imgSrc="Giant_Bomb11_unarmed.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-5, 6, 7, 8, 9, 10-11, 12-13, 14-16, 17-19" />
    <BuildingNumRow title="建筑数量" num="    0, 1, 2, 3, 4,       5,       6,       7,       8" />
</BuildingNum>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="2×2" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="作用目标" pValue="仅地面目标" />
    <UnitProperty pKey="触发半径" pValue="2格" />
    <UnitProperty pKey="爆炸延时" pValue="1.6秒" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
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

| 等级 | 爆炸伤害 | 爆炸半径 | 升级费用 |  升级时间 |升级后可<br>获得的经验|所需<br>大本等级|
| ---- |    ---  |    ---  |    ---  |    ---    |         ---        |       ---     |
|   1  |   175   |   3格  |  12.5k  |  0        |                    |        6      |
|   2  |   200   |  3.5格 |    75k  |  0, 1,30  |                    |        6      |
|   3  |   225   |  3.5格 |   220k  |  0, 3     |                    |        8      |
|   4  |   250   |   4格  |   750k  |  0, 8     |                    |       10      |
|   5  |   275   |   4格  |   900k  |  0,10     |                    |       11      |
|   6  |   325   |   4格  |   1.3M  |  0,11     |                    |       13      |
|   7  |   375   |   4格  |   1.5M  |  0,12     |                    |       13      |
|   8  |   400   |   4格  |     2M  |  1        |                    |       14      |
|   9  |   425   |   4格  |   3.2M  |  2        |                    |       15      |
|  10  |   450   |   4格  |   5.5M  |  4        |                    |       16      |
|  11  |   475   |   4格  |    10M  |  5        |                    |       17      |
| 12 | 490 | 4.2格 | 9M | 5 |  | 18 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增12级巨型炸弹。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>11级巨型炸弹的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>8~9级巨型炸弹的升级时间减少。</TimelineRow>
        <TimelineRow>8~9级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2~6、8~10级巨型炸弹的升级时间减少。</TimelineRow>
        <TimelineRow>3~10级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>7级巨型炸弹的升级时间减少。</TimelineRow>
        <TimelineRow>7级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增11级巨型炸弹和新解锁一个巨型炸弹。</TimelineRow>
        <TimelineRow>3~7、9~10级巨型炸弹的升级时间减少。</TimelineRow>
        <TimelineRow>8~10级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>6~9级巨型炸弹的升级时间减少。</TimelineRow>
        <TimelineRow>8~9级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在16本新增10级巨型炸弹。</TimelineRow>
        <TimelineRow>2~9级巨型炸弹的升级时间减少。</TimelineRow>
        <TimelineRow>3~8级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>15本新增9级巨型炸弹。</TimelineRow>
        <TimelineRow>6~7级巨型炸弹的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>5~8级巨型炸弹的升级时间减少。</TimelineRow>
        <TimelineRow>4~8级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/06/15">
        <TimelineRow>14本新增8级巨型炸弹。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>14本推出，并在14本新解锁一个巨型炸弹。</TimelineRow>
        <TimelineRow>3~4级巨型炸弹的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/12/07">
        <TimelineRow>13本新增7级巨型炸弹。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本推出，并在13本新增6级巨型炸弹。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>玩家上线后，所有的陷阱将自动被重新布置，重新布置不再需要花费金币。然而，如果玩家不上线，陷阱就不会被重新布置，所以你仍然可以攻击到陷阱失效的村庄。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>