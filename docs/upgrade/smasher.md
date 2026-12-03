---
title: "粉碎者升级数据 - 部落冲突"
navTitle: "粉碎者"
shownTitle: "粉碎者"
description: "部落冲突（COC）粉碎者升级数据：包含各等级每秒伤害、每次伤害、生命值、升级费用、升级时间及所需大本营等级等详细属性。"
flavorText: "这位重型守卫会对地面和空中部队造成溅射伤害。粉碎者是个输不起的暴躁角色——如果大本营被摧毁，他就会勃然大怒；如果他自己被击倒，他也会留下愤怒的余威。"
module: upgrade-home
imgFolder: home_th/0841
wiki: https://clashofclans.fandom.com/wiki/Smasher
canonical: /upgrade/smasher
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Smasher_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Smasher1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

- 毒药法术对粉碎者造成正常值 30% 的伤害；被冻结时粉碎者不会激活。
- 粉碎者的特殊技能（败局狂怒）：大本营被摧毁会进入狂暴状态，这种状态会持续到他被击倒为止。另外，粉碎者在被击倒后会释放一个狂暴法术，其效果与 [狂暴法术塔](/upgrade/0311-Spell-Tower) 相同，可强化防御建筑和防守方单位。
    - 无论粉碎者被击倒前是否进入了狂暴状态，这个狂暴法术都会释放。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害半径" pValue="2.5格" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="移动速度" pValue="2.5格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1.8秒/次" />
    <UnitProperty pKey="攻击距离" pValue="1.25格" />
    <UnitProperty pKey="警戒半径" pValue="14格" />
    <UnitProperty pKey="巡逻半径" pValue="12格" />
    <UnitProperty pKey="狂暴状态下移动速度提升" pValue="1.5格/秒" />
    <UnitProperty pKey="狂暴状态下伤害提升" pValue="60%" />
    <UnitProperty pKey="所需大本等级" pValue="18" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "noGoldPass": true,
        "icon": "Elixir"
    },
    {
        "column": 5,
        "type": "time",
        "noGoldPass": true,
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 升级费用 | 升级时间 | 所需大本等级 |
|  --- |   ---   |    ---  |   ---  |   ---   |   ---   |     ---     |
|   1  |   500   |    900  |  12000 |     \   |    \    |      18     |
|   2  |   550   |    990  |  13000 |   15M   |    5    |      18     |
|   3  |   600   |   1080  |  14000 |   18M   |    7    |      18     |
|   4  |   650   |   1170  |  15000 |   21M   |   9     |      18     |
|   5  |   700   |   1260  |  16000 |   23M   |   11    |      18     |
|   6  |   750   |   1350  |  17000 |   24M   |   12    |      18     |
|   7  |   800   |   1440  |  18000 |   25M   |   12,12 |      19     |
|   8  |   850   |   1530  |  19000 |   26M   |   13    |     19     |
|   9  |   900   |   1620  |  20000 |   27M   |   13,12 |     19     |
|   10  |  950   |   1710  |  21000 |   28M   |   14    |     19     |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19级大本营版本新增粉碎者6~10级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>毒药法术重新对粉碎者造成伤害，伤害为正常值的30%数值。</TimelineRow>
        <TimelineRow>守卫被冻结时，不再触发激活。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>开始受到毒药法术影响：承受完整伤害，移速和攻速降低效果按通常值的70%生效，此规则后来在四月调整。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/12">
        <TimelineRow>巡逻半径从10格增加到12格。</TimelineRow>
        <TimelineRow>警戒半径从12格增加到14格。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>推出守卫系统，粉碎者是第一批推出的守卫。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
