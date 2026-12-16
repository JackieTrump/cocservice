---
title: "英勇法术升级数据 - 部落冲突"
navTitle: "英勇法术"
shownTitle: "英勇法术"
description: "部落冲突（COC）英勇法术升级数据与属性表，涵盖各级伤害减免、移速加成、持续时间、升级花费与实验室等级要求，助你快速查阅伤害减免与穿墙机制。"
flavorText: "法师征服了魔法领域的八个角落，酿造出世上最英勇的药水。英勇法术装在瓶中，可提升范围内我方部队的抗伤能力、移动速度，并赋予地面部队穿墙能力。"
module: upgrade-home
imgFolder: home_tech/heroic-spell
wiki: https://clashofclans.fandom.com/wiki/Heroic_Spell
canonical: /upgrade/heroic-spell
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="heroic-spell.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>重要说明</SmallTitle>

1. 升至17本并将法术工厂升至10级即可解锁英勇法术（第11种圣水法术），每次占用2格法术空间。法术作用半径为5格，范围内我方单位可获得移速加成与伤害减免，地面部队可直接穿过城墙。
2. 英雄与偏好攻击特定建筑的单位获得的移速加成约为常规单位的一半（若减半后出现小数则按取整规则处理）；攻城机器不受影响。
3. 同类增益效果不叠加（例如与狂暴法术、急速法术、冰块法术、英勇火炬等提供的同类效果不叠加）。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="有效半径" pValue="5格" />
    <UnitProperty pKey="作用类型" pValue="范围溅射" />
    <UnitProperty pKey="作用目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占用的法术空间" pValue="2" />
    <UnitProperty pKey="所需法术工厂等级" pValue="10" />
    <UnitProperty pKey="所需大本等级" pValue="17" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 5,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 6,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 伤害减免 | 部队移速加成 | 英雄等移速加成 | 持续时间（秒） | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| - | - | - | - | - | - | - | - | - |
| 1 | 34% | +5 | +2 | 9.75 | \ | \ | \ | 17 |
| 2 | 36% | +6 | +3 | 10.75 | 21M | 13,0 | 15 | 17 |
| 3 | 38% | +7 | +3 | 11.75 | 25.5M | 14,0 | 16 | 18 |
| 4 | 40% | +8 | +4 | 12.75 | 32M | 15,12 | 17 | 19 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
 <TimelineItem date="2026/11/16">
        <TimelineRow>英勇法术正式实装，开放4个等级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/13">
        <TimelineRow>官方正式公布推出英勇法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>