---
title: "烟花炮手塔升级数据 - 部落冲突"
navTitle: "烟花炮手塔"
shownTitle: "烟花炮手塔"
description: "部落冲突（COC）烟花炮手塔升级数据与属性表，涵盖各级每秒伤害、每次伤害、火花溅射伤害、生命值与升级费用，助你快速查阅溅射衰减机制。"
flavorText: "由21级箭塔与7级投石炮合并而成，发射火箭攻击地面与空中目标，命中造成范围伤害并向后方散射火花。"
module: upgrade-home
imgFolder: home_buildings/firecracker-tower
wiki: https://clashofclans.fandom.com/wiki/Firecracker_Tower
canonical: /upgrade/firecracker-tower
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="firecracker-tower.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="建造中" imgSrc="firecracker-tower-construction.webp" />
        <UnitImg imgTitle="1级" imgSrc="firecracker-tower-1.webp" />
        <UnitImg imgTitle="2级" imgSrc="firecracker-tower-2.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-18, 19" />
    <BuildingNumRow title="建筑数量" num="0,    2" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 每座烟花炮手塔由一座21级箭塔和一座7级投石炮合并而成，19本最多拥有两座。火箭可命中10格内的地面或空中目标。命中时先造成范围伤害，然后向目标后方散射火花。自2026年12月8日更新后，1格范围内的目标不会再同时受到攻击和法术溅射的重叠伤害。
2. 每次伤害与火花溅射伤害随命中及后方溅射距离衰减（1级每次伤害365-483.84、火花溅射 190-365；2级每次伤害385-501.76、火花溅射 200-385）。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="射程" pValue="10格" />
    <UnitProperty pKey="攻速" pValue="1.792秒/次" />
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

| 等级 | 每秒伤害 | 每次伤害   | 火花溅射伤害 | 生命值 | 升级费用 | 升级时间 | 升级后可<br>获得的经验 | 所需<br>大本等级 |
| ---- | -------- | ---------- | ------------ | ------ | -------- | -------- | ---------------------- | ---------------- |
| 1    | 270      | 365-483.84 | 190-365      | 6500   | 31M      | 14, 12   | 1119                   | 19               |
| 2    | 280      | 385-501.76 | 200-385      | 6700   | 32M      | 15       | 1138                   | 19               |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/12/08">
        <TimelineRow>修复了1格范围内的目标会同时受到攻击和法术溅射重叠伤害的问题。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19级大本营推出，新增合并建筑烟花炮手塔（最高2级）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/13">
        <TimelineRow>公布烟花炮手塔。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>