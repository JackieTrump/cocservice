---
title: "多人箭塔升级数据 - 部落冲突"
navTitle: "多人箭塔"
shownTitle: "多人箭塔"
description: "部落冲突（COC）多人箭塔升级数据：涵盖各等级每个弓箭手的每秒伤害、每次伤害、生命值、升级费用与时间，适合查询多目标防御合并建筑的数据。"
flavorText: "这些弓箭手联手出击，可以更迅速、更凶猛地消灭来犯之敌。团结就是力量！"
module: upgrade-home
imgFolder: home_buildings/0314
wiki: https://clashofclans.fandom.com/wiki/Multi-Archer_Tower
canonical: /upgrade/multi-archer-tower
---

- *如想查看合并前的建筑，请访问 [箭塔](/upgrade/archer-tower)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Multi-Archer_Tower4.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="建造中" imgSrc="Multi-Archer_Tower_Ruin.png" />
        <UnitImg imgTitle="1级" imgSrc="Multi-Archer_Tower1.png" />
        <UnitImg imgTitle="2级" imgSrc="Multi-Archer_Tower2.png" />
        <UnitImg imgTitle="3级" imgSrc="Multi-Archer_Tower3.png" />
        <UnitImg imgTitle="4级" imgSrc="Multi-Archer_Tower4.png" />
        <UnitImg imgTitle="5级" imgSrc="multi-archer-tower-5.webp" />
    </UnitImgGroup>
    </Panel>


<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-15, 16, 17-19" />
    <BuildingNumRow title="建筑数量" num="     0,  2,       3" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 多人箭塔不能直接建造，必须由两个 [箭塔](/upgrade/archer-tower) 合并而成，两座用来合并的建筑必须已达到最高等级。
    - 合并一旦开始就无法取消。
    - 合并建筑的操作是永久性的，一旦合并就无法拆开。
    - 升本前必须合并完所有可以合并的建筑。
2. 多人箭塔能瞄准3个不同的敌人。如果当前目标不足3个，则多人箭塔会集中攻击可攻击的目标。
   - 举例来说：如果只有1个目标，该目标会被3个弓箭手同时攻击；如果是2个目标，则其中一个目标会被2个弓箭手同时攻击（伤害也是双倍），则另一个目标只会被1个弓箭手攻击。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="同时攻击多个目标 （1~3个）" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="射程" pValue="10格" />
    <UnitProperty pKey="攻速" pValue="0.6秒/次" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "gpClass": "building",
        "icon": "Gold"
    },
    {
        "column": 5,
        "type": "time",
        "gpClass": "building"
    },
    {
        "column": 6,
        "type": "exp",
        "icon": "Exp"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |每个弓箭手的<br>每秒伤害|每个弓箭手的<br>每次伤害| 生命值 | 升级费用 | 升级时间 |升级后可<br>获得的经验| 所需<br>大本等级 |
| ---- |          ---         |          ---         |   ---  |   ---   |   ----  |        ---         |      ----      |
|   1  |          120         |          72          |  5000  |    12M  |   7     |                    |       16       |
|   2  |          130         |          78          |  5200  |    13M  |   8     |                    |       16       |
|   3  |          140         |          84          |  5400  |  17.5M  |  10,18  |                    |       17       |
|   4  |          146         |          87.6        |  5500  |    27M  |  14    |                    |       18       |
| 5 | 136 | 82 | 5900 | 29M | 14,12 | | 19 |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增5级多人箭塔。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/28">
        <TimelineRow>多人箭塔的攻速由0.5秒/次 降低到0.6秒/次。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增4级多人箭塔。</TimelineRow>
        <TimelineRow>3级多人箭塔的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>1~2级多人箭塔的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>1~2级多人箭塔的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增3级多人箭塔。</TimelineRow>
        <TimelineRow>17本新解锁一个多人箭塔。</TimelineRow>
        <TimelineRow>1~2级多人箭塔的升级费用和升级时间减少。</TimelineRow>
        <TimelineRow>多人箭塔成为第二批可以充能的建筑。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/03/26">
        <TimelineRow>所有等级多人箭塔的每秒伤害提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在16本新增建筑：多人箭塔，共设两个等级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>


