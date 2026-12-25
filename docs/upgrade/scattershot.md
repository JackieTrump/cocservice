---
title: "投石炮（投石机）升级数据 - 部落冲突"
navTitle: "投石炮"
shownTitle: "投石炮（投石机）"
description: "投石炮朝射程内最近的目标发射又大又重的石块，但这些石块捆得并不牢固，它们撞击目标后会散开，对目标后方的部队造成溅射伤害。"
module: upgrade-home
imgFolder: home_buildings/030e
wiki: https://clashofclans.fandom.com/wiki/Scattershot
canonical: /upgrade/scattershot
---

- *玩家所说的投石车指的是攻城烈焰车，而不是投石炮，攻城烈焰车的数据请参考： [攻城烈焰车](/upgrade/flame-flinger)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Scattershot6_hd.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup title="日常状态" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Scattershot1.png" />
        <UnitImg imgTitle="2级" imgSrc="Scattershot2.png" />
        <UnitImg imgTitle="3级" imgSrc="Scattershot3.png" />
        <UnitImg imgTitle="4级" imgSrc="Scattershot4.png" />
        <UnitImg imgTitle="5级" imgSrc="Scattershot5.png" />
        <UnitImg imgTitle="6级" imgSrc="Scattershot6.png" />
        <UnitImg imgTitle="7级" imgSrc="scattershot-7.webp" />
    </UnitImgGroup>
        <UnitImgGroup title="无弹药" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Scattershot1_Depleted.png" />
        <UnitImg imgTitle="2级" imgSrc="Scattershot2_Depleted.png" />
        <UnitImg imgTitle="3级" imgSrc="Scattershot3_Depleted.png" />
        <UnitImg imgTitle="4级" imgSrc="Scattershot4_Depleted.png" />
        <UnitImg imgTitle="5级" imgSrc="Scattershot5_Depleted.png" />
        <UnitImg imgTitle="6级" imgSrc="Scattershot6_Depleted.png" />
        <UnitImg imgTitle="7级（弹药耗尽）" imgSrc="scattershot-7-depleted.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-12, 13-18, 19" />
    <BuildingNumRow title="建筑数量" num="     0,       2, 0" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 投石炮的溅射伤害会随着距离增加而减小。它会对瞄准的目标造成最大伤害，对距离目标1格的单位造成最小伤害。
2. 投石炮击中目标后会爆炸，爆炸后会对攻击方向向前1~5格散射90° 并造成散射伤害，这个伤害随距离递减。最大散射伤害是对距离目标1格的单位造成的，最小散射伤害是对距离目标5格的单位造成的。
3. 投石炮的溅射伤害和散射伤害不能同时作用于地面目标和空中目标，瞄准地面目标就无法对空中目标造成伤害，反之亦然。
4. 投石炮必须装弹才能工作，这个装弹操作会在玩家登录游戏时自动进行，但如果玩家长时间不登录，弹药就会用完，从而导致防御失效。
    - 用完投石炮的弹药需要4分51秒。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="伤害半径" pValue="1格" />
    <UnitProperty pKey="射程" pValue="3~10格" />
    <UnitProperty pKey="攻速" pValue="<span class='cp-property-fn'>3.2秒/次&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="目标切换速度" pValue="2.2秒" />
    <UnitProperty pKey="弹药数量" pValue="90" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 按照官方说法，投石炮的攻速为3.228秒/次，但经实测，这个零头并不存在，其实际攻速就是3.2秒/次。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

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

| 等级 | 每秒伤害 |   溅射伤害   |  散射伤害  | 生命值 | 升级费用 |  升级时间  |升级后可<br>获得的经验|  所需<br>大本等级 |
| ---- |   ---   |     ---     |    ---    |   ---  |   ---   |    ----   |        ---          |       ----      |
|   1  |   125   |  300-400  | 100-300 |  3600  |     8M  |    6      |                     |        13       |
|   2  |   150   |  360-480  | 120-360 |  4200  |     9M  |    7      |                     |        13       |
|   3  |   170   |  380-544  | 130-380 |  4800  |    11M  |    7,12   |                     |        14       |
|   4  |   175   |  400-560  | 140-400 |  5100  |  11.5M  |    8      |                     |        15       |
|   5  |   180   |  420-576  | 150-420 |  5410  |    12M  |    8,12   |                     |        16       |
|   6  |   185   |  440-592  | 155-440 |  5600  |  16.5M  |   10,12   |                     |        17       |
| 7 | 190 | 450-608 | 160-450 | 5800 | 19.5M | 10,12 |  | 18 |
| ⚡1  |   188   | 440 - 601.6 | 155-440 |  5600 |     11M  |    5      |                     |        17       |
| ⚡2  |   188   | 440 - 601.6 | 155-440 |  5750 |      7M  |    7      |                     |        17       |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/12/08">
        <TimelineRow>投石炮永久移除超级充能，普通等级上限仍为7级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/16">
        <TimelineRow>7级升级时间从15天缩短至10天12小时；6级和7级升级费用分别降至1,550万和1,950万金币。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/16">
        <TimelineRow>投石炮新增2个蓄能等级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增7级投石炮，移除6级蓄能；1级升级时间6天→5天，6级10天12小时→9天，同时调整单位描述。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>调整全部蓄能等级的时间： 蓄能1级： 5天 → 2天12小时 蓄能2级： 7天 → 4天 调整全部蓄能等级的费用： 蓄能1级： 11,000,000 → 6,000,000金币 蓄能2级： 7,000,000 → 3,500,000金币</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>6级投石炮的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>1~5级投石炮的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/30">
        <TimelineRow>3~6级投石炮的每秒伤害值减少。</TimelineRow>
        <TimelineRow>投石炮充能提升的每秒伤害值减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>1~5级投石炮的升级时间减少。</TimelineRow>
        <TimelineRow>3~5级投石炮的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>17本新增6级投石炮。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>1~5级投石炮的升级时间减少。</TimelineRow>
        <TimelineRow>1~2、4~5级投石炮的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/09/09">
        <TimelineRow>超级充能推出，投石炮是第一批可以充能的建筑之一。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>4级投石炮的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/02/27">
        <TimelineRow>16本新增5级投石炮。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>所有等级投石炮的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/09/28">
        <TimelineRow>3级投石炮的升级费用降低。</TimelineRow>
        <TimelineRow>4级投石炮的每秒伤害降低15。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>15本新增4级投石炮。</TimelineRow>
        <TimelineRow>1~2级投石炮的升级时间减少。</TimelineRow>
        <TimelineRow>1~2级投石炮的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>1~3级投石炮的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>14本推出，并在14本新增3级投石炮。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/12/07">
        <TimelineRow>投石炮的攻击速度从3.036秒/次减慢至3.228秒/次。</TimelineRow>
        <TimelineRow>投石炮的每秒伤害值降低10。</TimelineRow>
        <TimelineRow>提升投石炮的生命值。（1级：3000 → 3600，2级：3500 → 4200）</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/06/22">
        <TimelineRow>投石炮的攻击速度从3秒/次减慢到3.036秒/次。</TimelineRow>
        <TimelineRow>投石炮现在可能会出现弹药用尽的情况，和X连弩、地狱之塔类似。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本推出，并在13本新增建筑：投石炮。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>