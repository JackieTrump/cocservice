---
title: "跳弹加农炮（弹跳加农炮）升级数据 - 部落冲突"
navTitle: "跳弹加农炮"
shownTitle: "跳弹加农炮（弹跳加农炮）"
description: "部落冲突（COC）跳弹加农炮升级数据：涵盖各等级每秒伤害、第二目标每次伤害、生命值、升级费用与时间，适合查询跳弹机制和合并防御数据。"
flavorText: "建筑工人凭借他的奇妙想法发明了一种威力巨大的炮弹，这种炮弹会弹射击中第二个目标。"
module: upgrade-home
imgFolder: home_buildings/0313
wiki: https://clashofclans.fandom.com/wiki/Ricochet_Cannon
canonical: /upgrade/ricochet-cannon
---

- *如想查看合并前的建筑，请访问 [加农炮](/upgrade/cannon)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Ricochet_Cannon4.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="建造中" imgSrc="Ricochet_Cannon_Ruin.png" />
        <UnitImg imgTitle="1级" imgSrc="Ricochet_Cannon1.png" />
        <UnitImg imgTitle="2级" imgSrc="Ricochet_Cannon2.png" />
        <UnitImg imgTitle="3级" imgSrc="Ricochet_Cannon3.png" />
        <UnitImg imgTitle="4级" imgSrc="Ricochet_Cannon4.png" />
        <UnitImg imgTitle="5级" imgSrc="ricochet-cannon-5.webp" />
    </UnitImgGroup>
    </Panel>


<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-15, 16, 17-19" />
    <BuildingNumRow title="建筑数量" num="     0,  2,       3" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 跳弹加农炮不能直接建造，必须由两个 [加农炮](/upgrade/cannon) 合并而成，两座用来合并的建筑必须已达到最高等级。
    - 合并一旦开始就无法取消。
    - 合并建筑的操作是永久性的，一旦合并就无法拆开。
    - 升本前必须合并完所有可以合并的建筑。
2. 如果在距离第一个目标3.5格范围内存在其他敌方单位，则炮弹将会弹射到第二个目标并造成伤害。
3. 第二个目标受到的伤害是第一个目标的70%。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="直接伤害 + 弹射伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="射程" pValue="9格" />
    <UnitProperty pKey="攻速" pValue="0.8秒/次" />
    <UnitProperty pKey="最远弹射距离" pValue="3.5格" />
    <UnitProperty pKey="弹射伤害" pValue="70%" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 5,
        "type": "cost",
        "gpClass": "building",
        "icon": "Gold"
    },
    {
        "column": 6,
        "type": "time",
        "gpClass": "building"
    },
    {
        "column": 7,
        "type": "exp",
        "icon": "Exp"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 每秒伤害 | 每次伤害 | 第二个目标的<br>每次伤害 | 生命值 | 升级费用 | 升级时间 |升级后可<br>获得的经验| 所需<br>大本等级 |
| ---- |   ---   |   ---   |          ---           |   ---  |   ---   |   ----  |        ---          |      ----      |
|   1  |   360   |  288    |         201.6          |  5400  |    12M  |   7     |                     |       16       |
|   2  |   390   |  312    |         218.4          |  5700  |    13M  |   8     |                     |       16       |
|   3  |   405   |  324    |         226.8          |  6000  |  17.5M  |  10,18  |                     |       17       |
|   4  |   412   |  329.6  |         230.72         |  6100  |  26.5M  |  13,12  |                     |       18       |
| 5 | 440 | 352 | 246.4 | 6500 | 28M | 14 | | 19 |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增5级跳弹加农炮。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/28">
        <TimelineRow>跳弹加农炮第二个目标受到的伤害由100%降低到70%。</TimelineRow>
        <TimelineRow>跳弹加农炮的最远弹射距离由4.5格减少到3.5格。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增4级跳弹加农炮。</TimelineRow>
        <TimelineRow>3级跳弹加农炮的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>1~2级跳弹加农炮的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>1~2级跳弹加农炮的升级费用和时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增3级跳弹加农炮。</TimelineRow>
        <TimelineRow>17本新解锁一个跳弹加农炮。</TimelineRow>
        <TimelineRow>1~2级跳弹加农炮的升级费用和时间减少。</TimelineRow>
        <TimelineRow>跳弹加农炮成为第二批可以充能的建筑。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在16本新增建筑：跳弹加农炮，共设两个等级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>