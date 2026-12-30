---
title: "夜世界双管加农炮升级数据 - 部落冲突"
navTitle: "双管加农炮"
shownTitle: "双管加农炮"
description: "部落冲突（COC）双管加农炮升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅双管加农炮的数据。"
flavorText: "双管加农炮，每管二连发。四倍炮弹，四倍火力！"
module: upgrade-bh
imgFolder: bh_buildings/1101
wiki: https://clashofclans.fandom.com/wiki/Double_Cannon
canonical: /upgrade/double-cannon-bh
---

- *如想查看夜世界的加农炮，请访问：[夜世界加农炮](/upgrade/cannon-bh)。*
- *如想查看夜世界的巨型加农炮，请访问：[夜世界巨型加农炮](/upgrade/giant-cannon-bh)。*
- *如想查看家乡改装后的加农炮，请访问该页面后切换为“连发模式”：[加农炮](/upgrade/cannon)。*
- *如想查看都城的多管加农炮，请访问：[都城多管加农炮](/upgrade/multi-cannon-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Double_Cannon10.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Double_Cannon1.png" />
        <UnitImg imgTitle="2级" imgSrc="Double_Cannon2.png" />
        <UnitImg imgTitle="3级" imgSrc="Double_Cannon3.png" />
        <UnitImg imgTitle="4级" imgSrc="Double_Cannon4.png" />
        <UnitImg imgTitle="5级" imgSrc="Double_Cannon5.png" />
        <UnitImg imgTitle="6级" imgSrc="Double_Cannon6.png" />
        <UnitImg imgTitle="7级" imgSrc="Double_Cannon7.png" />
        <UnitImg imgTitle="8级" imgSrc="Double_Cannon8.png" />
        <UnitImg imgTitle="9级" imgSrc="Double_Cannon9.png" />
        <UnitImg imgTitle="10级" imgSrc="Double_Cannon10.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1, 2-4, 5-7, 8-10" />
    <BuildingNumRow title="建筑数量" num="0,     1,     2,      3" />
</BuildingNum>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="射程" pValue="7格" />
    <UnitProperty pKey="攻速" pValue="<span class='cp-property-fn'>约2.4秒/轮&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 双管加农炮的攻击节奏是0.192秒一发，4发后冷却1.6秒。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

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

<span id="ref-2" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |每秒伤害<sup><a href="#fn-2" title="查看脚注">②</a></sup>| 每次伤害 | 生命值 | 升级费用 | 升级时间 |升级后可<br>获得的经验|所需夜世界<br>大本等级|
|  --- |        ---        |   ---   |  ---   |   ---   |    ---  |         ---         |         ---        |
|   1  |         84        |    50   |   600  |    20k  |  0,0,10 |                     |          2         |
|   2  |         92        |    55   |   690  |    50k  |  0,1    |                     |          3         |
|   3  |        103        |    61   |   800  |    80k  |  0,3    |                     |          3         |
|   4  |        113        |    67   |   910  |   300k  |  0,12   |                     |          4         |
|   5  |        125        |    74   |  1050  |   900k  |  1      |                     |          5         |
|   6  |        136        |    81   |  1250  |   1.4M  |  2      |                     |          6         |
|   7  |        150        |    89   |  1450  |   2.2M  |  4      |                     |          7         |
|   8  |        165        |    98   |  1700  |   3.2M  |  6      |                     |          8         |
|   9  |        182        |   108   |  1950  |   4.2M  |  8      |                     |          9         |
|  10  |        202        |   120   |  2200  |   5.2M  | 10      |                     |         10         |

</UnitTable>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 这里的每秒伤害数据是游戏中显示的近似值，如果双管加农炮在攻击期间被打断，则实际的每秒伤害就会降低。&#8288;<a href="#ref-2" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2023/05/15">
        <TimelineRow>夜世界重做，建筑的数值重新平衡，伤害、生命值等数据有变化。</TimelineRow>
        <TimelineRow>6~9级双管加农炮的升级时间增加。</TimelineRow>
        <TimelineRow>夜世界10本推出，双管加农炮可升至10级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/06/18">
        <TimelineRow>夜世界9本推出，双管加农炮可升至9级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>