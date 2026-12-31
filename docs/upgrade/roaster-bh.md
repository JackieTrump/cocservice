---
title: "夜世界熔岩火炮升级数据 - 部落冲突"
navTitle: "熔岩火炮"
shownTitle: "熔岩火炮"
description: "部落冲突（COC）熔岩火炮（夜世界）升级数据：涵盖各等级每秒伤害、每次伤害、生命值与升级费用，适合查询夜世界对空对地防御数据。"
flavorText: "用滚烫的岩浆给敌军洗个澡！地面部队和空中部队都将会感受到这个灼热！"
module: upgrade-bh
imgFolder: bh_buildings/1109
wiki: https://clashofclans.fandom.com/wiki/Roaster
canonical: /upgrade/roaster-bh
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Roaster10.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Roaster1.png" />
        <UnitImg imgTitle="2级" imgSrc="Roaster2.png" />
        <UnitImg imgTitle="3级" imgSrc="Roaster3.png" />
        <UnitImg imgTitle="4级" imgSrc="Roaster4.png" />
        <UnitImg imgTitle="5级" imgSrc="Roaster5.png" />
        <UnitImg imgTitle="6级" imgSrc="Roaster6.png" />
        <UnitImg imgTitle="7级" imgSrc="Roaster7.png" />
        <UnitImg imgTitle="8级" imgSrc="Roaster8.png" />
        <UnitImg imgTitle="9级" imgSrc="Roaster9.png" />
        <UnitImg imgTitle="10级" imgSrc="Roaster10.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-5, 6-10" />
    <BuildingNumRow title="建筑数量" num="    0,      1" />
</BuildingNum>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害半径" pValue="1.2格" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="射程" pValue="7格" />
    <UnitProperty pKey="攻速" pValue="<span class='cp-property-fn'>3.76秒/轮&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 熔岩火炮的攻击节奏是：0.14秒一发，15发之后冷却1.8秒。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "gpClass": "building",
        "icon": "Gold2"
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

| 等级 | 每秒伤害# | 每次伤害 | 生命值 | 升级费用 | 升级时间 |升级后可<br>获得的经验|所需夜世界<br>大本等级|
|  --- |   ---   |   ---    |   ---  |    ---  |   ---   |         ---        |         ---         |
|  1   |    56   |    15    |   800  |     1M  |    1    |                    |          6          |
|  2   |    64   |    17    |   950  |   1.2M  |    2    |                    |          6          |
|  3   |    72   |    19    |  1100  |   1.4M  |    3    |                    |          6          |
|  4   |    79   |    21    |  1300  |   1.5M  |    4    |                    |          6          |
|  5   |    87   |    23    |  1500  |   1.6M  |    5    |                    |          6          |
|  6   |    94   |    25    |  1700  |   1.7M  |    6    |                    |          6          |
|  7   |   102   |    27    |  1900  |   2.6M  |    8    |                    |          7          |
|  8   |   113   |    30    |  2100  |   3.6M  |   10    |                    |          8          |
|  9   |   125   |    33    |  2350  |   4.6M  |   11    |                    |          9          |
| 10   |   136   |    36    |  2600  |   5.6M  |   12    |                    |         10          |

</UnitTable>

\# 这里的每秒伤害数据是游戏中显示的近似值，如果熔岩火炮在攻击期间被打断，则实际的每秒伤害就会降低。

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2023/05/15">
        <TimelineRow>夜世界重做，建筑的数值重新平衡，伤害、生命值等数据有变化。</TimelineRow>
        <TimelineRow>所有等级熔岩火炮的升级时间增加。</TimelineRow>
        <TimelineRow>夜世界10本推出，熔岩火炮可升至10级。</TimelineRow>
    </TimelineItem>
        <TimelineItem date="2019/12/09">
        <TimelineRow>所有等级熔岩火炮的每秒伤害减少（更新公告里没有这个，但是确实削了）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/06/18">
        <TimelineRow>夜世界9本推出，熔岩火炮可升至9级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>