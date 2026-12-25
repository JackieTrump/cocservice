---
title: "滚木手升级数据 - 部落冲突"
navTitle: "滚木手"
shownTitle: "滚木手"
description: "部落冲突（COC）滚木手升级数据：包含各等级每秒伤害、每次伤害、生命值、穿透距离、击退范围、升级费用、升级时间及所需大本营等级等详细属性。"
flavorText: "滚木手发射穿透性滚木，对沿途地面与空中目标造成范围伤害并击退敌人。"
module: upgrade-home
imgFolder: home_th/logger
goldPass: false
wiki: https://clashofclans.fandom.com/wiki/Logger
canonical: /upgrade/logger
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="logger.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="logger.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 解锁条件：18级大本营。18级大本营期间驻守于大本营；升至19级大本营后，守卫升级与防守选择转由[守卫神殿](/upgrade/guardian-shrine)管理，并作为所有阵型的默认守卫。
2. 毒药法术对滚木手造成正常值30%的伤害；被冻结时滚木手不会激活。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="移动速度" pValue="1格/秒" />
    <UnitProperty pKey="攻击间隔" pValue="2.5秒" />
    <UnitProperty pKey="攻击距离" pValue="7格" />
    <UnitProperty pKey="触发半径" pValue="15格" />
    <UnitProperty pKey="巡逻半径" pValue="14格" />
    <UnitProperty pKey="击退范围" pValue="1.5格" />
    <UnitProperty pKey="所需大本等级" pValue="18" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 5,
        "type": "cost",
        "noGoldPass": true,
        "icon": "Elixir"
    },
    {
        "column": 6,
        "type": "time",
        "noGoldPass": true,
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 命中后穿透距离 | 升级费用 | 升级时间 | 所需大本等级 |
| ---- | -------- | -------- | ------ | ------------------ | -------- | -------- | ------------ |
| 1    | 230      | 575      | 8000   | 5格                | \        | \        | 18           |
| 2    | 260      | 650      | 9000   | 5格                | 18M      | 7        | 18           |
| 3    | 290      | 725      | 10000  | 5格                | 22M      | 9        | 18           |
| 4    | 320      | 800      | 11000  | 6格                | 26M      | 11       | 18           |
| 5    | 350      | 875      | 12000  | 6格                | 28M      | 13       | 18           |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/12/08">
        <TimelineRow>滚木守卫的击退距离从1.5格降至1格。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19级大本营推出后，守卫归属与升级迁移至<a href="/upgrade/guardian-shrine">守卫神殿</a>。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/07/14">
        <TimelineRow>滚木手的击退距离从1格增加到1.5格；命中后穿透距离：1至3级从7格减少到5格，4至5级从8格减少到6格。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增滚木手。</TimelineRow>
        <TimelineRow>守卫被冻结时，不再触发激活。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/26">
        <TimelineRow>公布滚木守卫，共5级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>