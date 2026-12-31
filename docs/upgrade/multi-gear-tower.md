---
title: "复合机械塔升级数据 - 部落冲突"
navTitle: "复合机械塔"
shownTitle: "复合机械塔"
description: "部落冲突（COC）复合机械塔升级数据：涵盖远程与快速攻击两种模式的各等级每秒伤害、生命值与升级费用，适合查询合并防御的两种形态。"
flavorText: "复合机械塔是两种经典防御建筑的强力结合体！选择适合您的攻击模式，释放毁灭之力！可攻击空中和地面单位。"
module: upgrade-home
imgFolder: home_buildings/0317
wiki: https://clashofclans.fandom.com/wiki/Multi-Gear_Tower
canonical: /upgrade/multi-gear-tower
---

<script setup>
const tableExtraInfoLongRageMode = [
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
const tableExtraInfoFastAttackMode = tableExtraInfoLongRageMode;
</script>

- *如想查看合并前的建筑，请移步：[加农炮](/upgrade/cannon)、[箭塔](/upgrade/archer-tower)。*

<SwitchTabs contentClass="cp-unit-items" :stickyTabs="true" :pageTabs="true">
    <SwitchTab tabId="cp-unit-item-0" :activeTab="true">远程攻击模式</SwitchTab>
    <SwitchTab tabId="cp-unit-item-1">快速攻击模式</SwitchTab>
</SwitchTabs>

<!-- ↓↓↓ 远程攻击模式 ↓↓↓ -->
<SwitchTabGroup id="cp-unit-item-0" class="cp-unit-items">
<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Multi-Gear_Tower3_LongRange_hd.png" imgAlt="复合机械塔（远程攻击模式）" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="建造中" imgSrc="Multi-Gear_Tower_Ruin.png" imgHd="Multi-Gear_Tower_Ruin_hd.png" />
        <UnitImg imgTitle="1级" imgSrc="Multi-Gear_Tower1_LongRange.png" imgHd="Multi-Gear_Tower1_LongRange_hd.png" />
        <UnitImg imgTitle="2级" imgSrc="Multi-Gear_Tower2_LongRange.png" imgHd="Multi-Gear_Tower2_LongRange_hd.png" />
        <UnitImg imgTitle="3级" imgSrc="Multi-Gear_Tower3_LongRange.png" imgHd="Multi-Gear_Tower3_LongRange_hd.png" />
        <UnitImg imgTitle="4级" imgSrc="multi-gear-tower-4-longrange.webp" />
    </UnitImgGroup>
    </Panel>


<SmallTitle>各大本等级的复合机械塔数量</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-16, 17-19" />
    <BuildingNumRow title="建筑数量" num="     0,       1" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 复合机械塔由一个改装后的21级 [加农炮](/upgrade/cannon) 和一个改装后的21级 [箭塔](/upgrade/archer-tower) 合并而来。
    - 合并一旦开始就无法取消。
    - 合并建筑的操作是永久性的，一旦合并就无法拆开。
    - 如果你的加农炮或箭塔未改装，则无法合并。
    - 升本前必须合并完所有可以合并的建筑。
2. 复合机械塔有两种模式，远程攻击模式和快速攻击模式。其中远程攻击模式的射程更远，但伤害略低，且攻速较慢（伤害溢出高）；快速攻击模式攻速快（伤害溢出低）、伤害高，但射程较近。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="射程" pValue="12格" />
    <UnitProperty pKey="攻速" pValue="1秒/次" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable :tableExtraInfo="tableExtraInfoLongRageMode">

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 升级费用 | 升级时间 |升级后可<br>获得的经验| 所需<br>大本等级 |
| ---- |   ---   |   ---   |   ---  |   ---   |   ---   |        ---          |       ---      |
|   1  |   350   |   350   |  4000  |    17M  |  10     |                     |        17      |
|   2  |   370   |   370   |  4200  |    18M  |  10,18  |                     |        17      |
|   3  |   390   |   390   |  4350  |    28M  |  14     |                     |        18      |
| 4 | 430 | 430 | 4700 | 30M | 14,12 | | 19 |

</UnitTable>
</SwitchTabGroup>

<!-- ↓↓↓ 快速攻击模式 ↓↓↓ -->
<SwitchTabGroup id="cp-unit-item-1" class="cp-unit-items">
<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Multi-Gear_Tower3_FastAttack_hd.png" imgAlt="复合机械塔（快速攻击模式）" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="建造中" imgSrc="Multi-Gear_Tower_Ruin.png" imgHd="Multi-Gear_Tower_Ruin_hd.png" />
        <UnitImg imgTitle="1级" imgSrc="Multi-Gear_Tower1_FastAttack.png" imgHd="Multi-Gear_Tower1_FastAttack_hd.png" />
        <UnitImg imgTitle="2级" imgSrc="Multi-Gear_Tower2_FastAttack.png" imgHd="Multi-Gear_Tower2_FastAttack_hd.png" />
        <UnitImg imgTitle="3级" imgSrc="Multi-Gear_Tower3_FastAttack.png" imgHd="Multi-Gear_Tower3_FastAttack_hd.png" />
        <UnitImg imgTitle="4级" imgSrc="multi-gear-tower-4-fastattack.webp" />
    </UnitImgGroup>
    </Panel>

<SmallTitle>各大本等级的复合机械塔数量</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-16, 17-19" />
    <BuildingNumRow title="建筑数量" num="     0,       1" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 复合机械塔由一个改装后的21级 [加农炮](/upgrade/cannon) 和一个改装后的21级 [箭塔](/upgrade/archer-tower) 合并而来。
    - 合并一旦开始就无法取消。
    - 如果你的加农炮或箭塔未改装，则无法合并。
    - 升本前必须合并完所有可以合并的建筑。
2. 复合机械塔有两种模式，远程攻击模式和快速攻击模式。其中远程攻击模式的射程更远，但伤害略低，且攻速较慢（伤害溢出高）；快速攻击模式攻速快（伤害溢出低）、伤害高，但射程较近。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="射程" pValue="8格" />
    <UnitProperty pKey="攻速" pValue="<span class='cp-property-fn'>约0.96秒/轮&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 在快速攻击模式下，4连发期间每发0.192秒，之后停顿0.383秒。如果目标在复合机械塔还没打完4连发之前死亡，导致复合机械塔没有发射全部4发炮弹时，每发没有射出去的炮弹会减少0.192秒攻击间隔。这里的0.96是这么算的：0.192 * (4 - 1) + 0.383 = 0.959 （秒） ≈ 0.96 （秒）。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<UnitTable :tableExtraInfo="tableExtraInfoFastAttackMode">

| 等级 | 平均每秒伤害 | 每次伤害 | 生命值 | 升级费用 | 升级时间 |升级后可<br>获得的经验| 所需<br>大本等级 |
| ---- |     ---     |   ---   |   ---  |   ---   |   ---   |        ---          |       ---      |
|   1  |     540     |   155   |  4000  |    17M  |  10     |                     |        17      |
|   2  |     574     |   165   |  4200  |    18M  |  10,18  |                     |        17      |
|   3  |     588     |   169   |  4350  |    28M  |  14      |                     |        18      |
| 4 | 770 | 184 | 4700 | 30M | 14,12 | | 19 |

</UnitTable>
</SwitchTabGroup>

<!-- ↓↓↓ 公共部分 ↓↓↓ -->
<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增4级复合机械塔。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>复合防御塔快速攻击模式的每秒伤害显示调整。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/28">
        <TimelineRow>所有等级复合机械塔在远程攻击模式下的伤害提升，在快速攻击模式下的伤害降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增3级复合机械塔。</TimelineRow>
        <TimelineRow>1~2级复合机械塔的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>复合机械塔成为可以充能的建筑。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>在17本新增复合机械塔。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>