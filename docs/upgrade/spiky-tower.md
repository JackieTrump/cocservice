---
title: "尖刺塔升级数据 - 部落冲突"
navTitle: "尖刺塔"
shownTitle: "尖刺塔"
description: "部落冲突（COC）尖刺塔升级数据：包含各等级反击伤害、生命值、升级费用、升级时间、启动范围、反伤机制及所需大本营等级等详细属性。"
flavorText: "这可不是站在原地挨打的建筑。如果你派个大家伙来，反击会更凶悍！"
module: upgrade-home
imgFolder: home_buildings/spiky-tower
wiki: https://clashofclans.fandom.com/wiki/Spiky_Tower
canonical: /upgrade/spiky-tower
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="spiky-tower.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="spiky-tower-1.webp" />
        <UnitImg imgTitle="2级" imgSrc="spiky-tower-2.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-18, 19"/>
    <BuildingNumRow title="建筑数量" num="0,    2" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 19级大本营最多可放置两座尖刺塔。有敌军进入11格范围时，尖刺塔开始启动。启动后，每次受到部队攻击，它都会按攻击者自身的最大生命值造成反伤。法术伤害、英雄装备技能和摧毁塔的最后一击不会触发反伤。冰冻法术对塔无效。

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 3,
        "type": "cost",
        "gpClass": "building",
        "icon": "Dark_Elixir"
    },
    {
        "column": 4,
        "type": "time",
        "gpClass": "building"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 反击伤害（目标生命上限） | 生命值 | 升级费用 | 升级时间 | 所需<br>大本等级 |
| ---- | ---------------------- | -------------| -------| ---------| ------------|
| 1    | 6%    | 5959     | 500k       | 15                  | 19               |
| 2    | 9%    | 6363     | 510k       | 15,12               | 19               |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/12/21">
        <TimelineRow>尖刺塔新增0.6秒的反击冷却时间。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19级大本营「泰坦大战」更新上线，全新防御建筑尖刺塔推出，最高可升至2级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/13">
        <TimelineRow>公布尖刺塔。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
