---
title: "都城地雷升级数据 - 部落冲突"
navTitle: "地雷"
shownTitle: "地雷"
description: "部落冲突（COC）地雷升级数据：涵盖各等级爆炸伤害、升级费用及都城主城与子城大本等级要求，适合查询都城地雷伤害与升级条件。"
flavorText: "给那些靠得太近的敌军准备一份“爆炸”惊喜。可选择对地或对空！"
module: upgrade-capital
imgFolder: capital_buildings/2280
wiki: https://clashofclans.fandom.com/wiki/Mine/Clan_Capital
canonical: /upgrade/mine-capital
---

- *如想查看夜世界的地雷，请访问：[夜世界地雷](/upgrade/mine-bh)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Mine5.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup title="地面模式" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="废墟" imgSrc="Small_Trap_Ruin.png" />
        <UnitImg imgTitle="1级" imgSrc="Mine1.png" />
        <UnitImg imgTitle="2级" imgSrc="Mine2.png" />
        <UnitImg imgTitle="3级" imgSrc="Mine3.png" />
        <UnitImg imgTitle="4级" imgSrc="Mine4.png" />
        <UnitImg imgTitle="5级" imgSrc="Mine5.png" />
    </UnitImgGroup>
    <UnitImgGroup title="空中模式" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Mine1_Air.png" />
        <UnitImg imgTitle="2级" imgSrc="Mine2_Air.png" />
        <UnitImg imgTitle="3级" imgSrc="Mine3_Air.png" />
        <UnitImg imgTitle="4级" imgSrc="Mine4_Air.png" />
        <UnitImg imgTitle="5级" imgSrc="Mine5_Air.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>都城大本营的建筑数量</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1, 2, 3, 4-10" />
    <BuildingNumRow title="建筑数量" num="2, 4, 6,      8" />
</BuildingNum>

<SmallTitle>各子城的建筑数量</SmallTitle>

<DistrictTable>

|             |   1   |   2   |   3   |   4   |   5   |
|     ---     |  ---  |  ---  |  ---  |  ---  |  ---  |
|  野蛮人兵营  |   2   |   4   |   6   |   7   |   8   |
|   法师山谷   |   4   |   4   |   5   |   6   |   6   |
|   气球环礁   |   6   |   8   |   9   |  10   |   10  |
| 建筑工人工坊 |   5   |   6   |   7   |   7   |   7   |
|   飞龙悬崖   |   2   |   4   |   5   |   6   |   7   |
|   戈仑石场   |   3   |   4   |   5   |   5   |   5   |
|   骷髅公园   |   7   |   8   |   9   |   9   |   \   |
|  哥布林矿井  |   3   |   3   |   4   |   4   |   \   |

</DistrictTable>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="1×1" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害目标" pValue="可调对地和对空" />
    <UnitProperty pKey="触发距离" pValue="1.5格" />
    <UnitProperty pKey="爆炸半径" pValue="3格" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 2,
        "type": "cost",
        "icon": "Gold3",
        "noGoldPass": true
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 爆炸伤害 | 升级费用 |所需都城<br>大本等级|所需子城<br>大本等级|
| ---- |   ---   |   ---   |        ---        |        ---       |
|   1  |   120   |    1k   |         1         |         1        |
| 2 | 140 | 2k | 2 | 2 |
|   3  |   160   |    4k   |         4         |         3        |
|   4  |   180   |    9k   |         6         |         4        |
| 5 | 200 | 15k | 9 | 5 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2022/05/02">
        <TimelineRow>地雷随着部落都城玩法一同推出。。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
