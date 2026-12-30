---
title: "愤怒法术升级数据 - 部落冲突"
navTitle: "愤怒法术"
shownTitle: "愤怒法术"
englishName: "Angry Spell"
description: "部落冲突（COC）愤怒法术升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅愤怒法术的数据。"
flavorText: "这个法术会让作用范围内的部队暂时陷入暴走状态，转而攻击防御建筑！"
module: upgrade-home
imgFolder: home_tech/0187
wiki: https://clashofclans.fandom.com/wiki/Angry_Spell
canonical: /upgrade/angry-spell
dataSyncedOn: 2026-10-13
dataVersionUpdatedOn: 2026-11-17
---

<script setup>
const tableExtraInfo0 = [
    {
        "column": 3,
        "type": "cost",
        "icon": "Dark_Elixir",
        "gpClass": "research",
        "noGoldPass": false
    },
    {
        "column": 4,
        "type": "time",
        "gpClass": "research",
        "noGoldPass": false
    }
];
</script>

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="angry-spell-info.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>重要说明</SmallTitle>

1. 15本建成8级[暗黑法术工厂](/upgrade/dark-spell-factory)后解锁。
2. 进入法术范围的部队会暂时优先攻击防御建筑，效果结束后恢复原来的攻击偏好。原本就优先攻击防御建筑的部队不受影响。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="半径" pValue="6格" />
    <UnitProperty pKey="效果类型" pValue="改变攻击偏好" />
    <UnitProperty pKey="目标" pValue="地面和空中" />
    <UnitProperty pKey="占据人口" pValue="1" />
    <UnitProperty pKey="所需暗黑法术工厂等级" pValue="8" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable :tableExtraInfo="tableExtraInfo0">

| 等级 | 愤怒持续时间 | 陷阱<br>持续时间 | 升级花费 | 升级时间 | 所需<br>实验室等级 | 所需<br>大本等级 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 7秒 | 5秒 | \ | \ | \ | \ |
| 2 | 8秒 | 5秒 | 150000 | 9,0,0,0 | 14 | 16 |
| 3 | 10秒 | 5秒 | 250000 | 12,0,0,0 | 15 | 17 |
| 4 | 12秒 | 5秒 | 350000 | 13,0,0,0 | 16 | 18 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/08/31">
        <TimelineRow>修复较低大本等级玩家的部落城堡援军请求中不显示愤怒法术的问题；陨石戈仑在分裂、被投掷或合体时，不再丢失愤怒效果和目标。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/18">
        <TimelineRow>修复带有伤害倍率技能的部队在愤怒法术影响下，将该倍率错误用于防御建筑的问题。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/16">
        <TimelineRow>推出愤怒法术，开放1-4级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
