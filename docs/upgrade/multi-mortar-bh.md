---
title: "夜世界多管迫击炮升级数据 - 部落冲突"
navTitle: "多管迫击炮"
shownTitle: "多管迫击炮"
description: "部落冲突（COC）多管迫击炮（夜世界）升级数据：涵盖各等级每秒伤害、每次伤害、连发次数、生命值与升级费用，适合查询夜世界溅射防御数据。"
flavorText: "远距离发射多枚能造成溅射伤害的炮弹，以保证最大可能命中目标！"
module: upgrade-bh
imgFolder: bh_buildings/1108
wiki: https://clashofclans.fandom.com/wiki/Multi_Mortar
canonical: /upgrade/multi-mortar-bh
---

- *如想查看家乡改装后的迫击炮，请访问该页面后切换为“连发模式”：[迫击炮](/upgrade/mortar)。*
- *如想查看都城的多管迫击炮，请访问：[都城多管迫击炮](/upgrade/multi-mortar-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Multi_Mortar10.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Multi_Mortar1.png" />
        <UnitImg imgTitle="2级" imgSrc="Multi_Mortar2.png" />
        <UnitImg imgTitle="3级" imgSrc="Multi_Mortar3.png" />
        <UnitImg imgTitle="4级" imgSrc="Multi_Mortar4.png" />
        <UnitImg imgTitle="5级" imgSrc="Multi_Mortar5.png" />
        <UnitImg imgTitle="6级" imgSrc="Multi_Mortar6.png" />
        <UnitImg imgTitle="7级" imgSrc="Multi_Mortar7.png" />
        <UnitImg imgTitle="8级" imgSrc="Multi_Mortar8.png" />
        <UnitImg imgTitle="9级" imgSrc="Multi_Mortar9.png" />
        <UnitImg imgTitle="10级" imgSrc="Multi_Mortar10.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-4, 5-10" />
    <BuildingNumRow title="建筑数量" num="    0,      1" />
</BuildingNum>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害半径" pValue="1.5格" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="射程" pValue="4~11格" />
    <UnitProperty pKey="攻速" pValue="<span class='cp-property-fn'>7秒/轮&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 多管迫击炮的攻击节奏是：4连发期间每发0.5秒，之后停顿3.5秒。如果目标在多管还没打完4连发之前死亡，导致多管没有发射全部4发炮弹时，每发没有射出去的炮弹会减少0.5秒攻击间隔。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 5,
        "type": "cost",
        "gpClass": "building",
        "icon": "Gold2"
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

| 等级 | 每秒伤害 | 每次伤害 | 连发次数 | 生命值 | 升级费用 | 升级时间 |升级后可<br>获得的经验|所需夜世界<br>大本等级|
|  --- |   ---   |   ---   |   ---   |   ---  |    ---  |    ---   |         ---        |         ---        |
|  1   |    20   |    45   |    3    |   500  |   600K  |   0, 8   |                    |          5         |
|  2   |    25   |    45   |    4    |   575  |   700K  |   0,12   |                    |          5         |
|  3   |    28   |    50   |    4    |   660  |   800K  |   1      |                    |          5         |
|  4   |    31   |    55   |    4    |   760  |     1M  |   2      |                    |          5         |
|  5   |    34   |    60   |    4    |   875  |   1.2M  |   3      |                    |          5         |
|  6   |    37   |    66   |    4    |  1050  |   1.6M  |   5      |                    |          6         |
|  7   |    41   |    73   |    4    |  1250  |   2.5M  |   7      |                    |          7         |
|  8   |    45   |    80   |    4    |  1450  |   3.5M  |   9      |                    |          8         |
|  9   |    49   |    88   |    4    |  1650  |   4.5M  |  11      |                    |          9         |
| 10   |    58   |    88   |    5    |  1850  |   5.5M  |  12      |                    |         10         |

</UnitTable>

<!-- ↓↓↓ 公共部分 ↓↓↓ -->
<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2023/05/15">
        <TimelineRow>夜世界重做，建筑的数值重新平衡，伤害、生命值等数据有变化。</TimelineRow>
        <TimelineRow>6~9级多管迫击炮的升级时间增加。</TimelineRow>
        <TimelineRow>夜世界10本推出，多管迫击炮可升至10级。</TimelineRow>
    </TimelineItem>
        <TimelineItem date="2019/12/09">
        <TimelineRow>所有等级多管迫击炮的每秒伤害减少（更新公告里没有这个，但是确实削了）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/06/18">
        <TimelineRow>夜世界9本推出，多管迫击炮可升至9级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>