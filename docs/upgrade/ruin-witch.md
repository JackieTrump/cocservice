---
title: "废墟女巫升级数据 - 部落冲突"
navTitle: "废墟女巫"
shownTitle: "废墟女巫"
englishName: "Ruin Witch"
description: "部落冲突（COC）废墟女巫升级数据与属性表，涵盖各等级生命值、每秒伤害、每次伤害、召唤骑士等级与升级费用，助你快速查阅废墟女巫的召唤数据。"
flavorText: "废墟女巫收集被摧毁建筑的残骸，召唤废墟骑士参战。"
module: upgrade-home
imgFolder: home_tech/0013
wiki: https://clashofclans.fandom.com/wiki/Ruin_Witch
canonical: /upgrade/ruin-witch
dataSyncedOn: 2026-10-13
dataBalanceUpdatedOn: 2026-10-20
dataVersionUpdatedOn: 2026-11-17
---

<script setup>
const tableExtraInfo0 = [
    {
        "column": 6,
        "type": "cost",
        "icon": "Dark_Elixir",
        "gpClass": "research",
        "noGoldPass": false
    },
    {
        "column": 7,
        "type": "time",
        "gpClass": "research",
        "noGoldPass": false
    }
];
</script>

<SwitchTabs contentClass="cp-unit-items" :stickyTabs="true" :pageTabs="true">
    <SwitchTab tabId="cp-unit-item-0" :activeTab="true">废墟女巫</SwitchTab>
    <SwitchTab tabId="cp-unit-item-1">废墟骑士</SwitchTab>
</SwitchTabs>

<SwitchTabGroup id="cp-unit-item-0" class="cp-unit-items">

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="ruin-witch-5.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1 级" imgSrc="ruin-witch-1.webp" />
        <UnitImg imgTitle="2 级" imgSrc="ruin-witch-2.webp" />
        <UnitImg imgTitle="3 级" imgSrc="ruin-witch-3.webp" />
        <UnitImg imgTitle="4 级" imgSrc="ruin-witch-4.webp" />
        <UnitImg imgTitle="5 级" imgSrc="ruin-witch-5.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

19 本更新后，废墟女巫不再受仅增加伤害的增益影响。

1. 16 本建成 13 级[暗黑训练营](/upgrade/dark-barracks)后解锁。
2. 废墟女巫会前往被摧毁的建筑，收集残骸并召唤废墟骑士。骑士的等级跟随废墟女巫，不能单独训练或升级。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击偏好" pValue="建筑残骸" />
    <UnitProperty pKey="占据人口" pValue="26" />
    <UnitProperty pKey="移动速度" pValue="1.5 格/秒" />
    <UnitProperty pKey="所需暗黑训练营等级" pValue="13" />
    <UnitProperty pKey="射程" pValue="0.8格" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable :tableExtraInfo="tableExtraInfo0">

| 等级 | 召唤骑士等级 | 最多召唤骑士数 | 生命值 | 每秒伤害 | 每次伤害 | 升级花费 | 升级时间 | 所需<br>实验室等级 | 所需<br>大本等级 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 10 | 2300 | 25 | 50 | \ | \ | 14 | 16 |
| 2 | 2 | 10 | 2550 | 26 | 52 | 220000 | 11,0,0,0 | 14 | 16 |
| 3 | 3 | 10 | 2800 | 27 | 54 | 300000 | 12,0,0,0 | 15 | 17 |
| 4 | 4 | 10 | 3050 | 28 | 56 | 355000 | 13,0,0,0 | 16 | 18 |
| 5 | 5 | 10 | 3300 | 29 | 58 | 435000 | 13,12,0,0 | 17 | 19 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19 本版本新增 5 级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/10/20">
        <TimelineRow>召唤的废墟骑士占据人口、移动速度、生命值和伤害降低。 </TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/10/17">
        <TimelineRow>官方预告：废墟骑士占用人口从 20 降至 18；移动速度、生命值和伤害降低。 </TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/08/31">
        <TimelineRow>全部等级的废墟骑士召唤上限从8提高到10。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/16">
        <TimelineRow>废墟女巫已加入游戏，共4级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/13">
        <TimelineRow>公布废墟女巫。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>

</SwitchTabGroup>

<SwitchTabGroup id="cp-unit-item-1" class="cp-unit-items">

<!-- #region ruin-knight -->

<UnitInfo folder="home_tech/0014" imgSrc="ruin-knight.webp" imgAlt="废墟骑士" :isSmallImg="true" />

<SmallTitle>重要说明</SmallTitle>

1. 废墟骑士是[废墟女巫](/upgrade/ruin-witch)的召唤物，等级随废墟女巫变化，不能单独训练或升级。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害倍率" pValue="城墙 (伤害 ×3)" />
    <UnitProperty pKey="攻击方式" pValue="单体" />
    <UnitProperty pKey="占据人口" pValue="18" />
    <UnitProperty pKey="移动速度" pValue="1.75 格/秒" />
    <UnitProperty pKey="攻击间隔" pValue="1秒" />
    <UnitProperty pKey="射程" pValue="0.6格" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable>

| 等级 | 每秒伤害 | 每次伤害 | 对墙伤害 | 生命值 |
| --- | --- | --- | --- | --- |
| 1 | 240 | 240 | 720 | 2900 |
| 2 | 270 | 270 | 810 | 3200 |
| 3 | 300 | 300 | 900 | 3500 |
| 4 | 330 | 330 | 990 | 3800 |
| 5 | 360 | 360 | 1080 | 4100 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19 本版本随废墟女巫新增 5 级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/10/20">
        <TimelineRow>废墟骑士占据人口从 20 降至 18，移动速度从 2 格/秒降至 1.75 格/秒，1–4 级生命值各降低 200，每秒伤害各降低 15。 </TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/10/17">
        <TimelineRow>官方预告：占用人口从 20 降至 18；移动速度、生命值和伤害降低。 </TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/08/31">
        <TimelineRow>移除废墟骑士的生命值持续衰减。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/16">
        <TimelineRow>新增废墟骑士，共4级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>

</SwitchTabGroup>
