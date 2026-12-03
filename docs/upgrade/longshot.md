---
title: "远袭者升级数据 - 部落冲突"
navTitle: "远袭者"
shownTitle: "远袭者"
description: "部落冲突（COC）远袭者升级数据：包含各等级每秒伤害、每次伤害、生命值、死亡伤害与半径、升级费用、升级时间及所需大本营等级等详细属性。"
flavorText: "动动脑子！远袭者能从颅骨发射远程爆炸弩箭，让入侵者满满当当地尝到溅射伤害的滋味。"
module: upgrade-home
imgFolder: home_th/0840
wiki: https://clashofclans.fandom.com/wiki/Longshot
canonical: /upgrade/longshot
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Longshot_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Longshot1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

- 远袭者的范围伤害只会影响与首个命中目标同为地面或同为空中的单位。
- 毒药法术对远袭者造成正常值 30% 的伤害；被冻结时远袭者不会激活。
- 远袭者的特殊技能（致命一击）：被击倒后会造成爆炸伤害。
    - 这个爆炸没有与 [巨型炸弹](/upgrade/0383-Giant-Bomb) 类似的击退效果。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害半径" pValue="1格" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="移动速度" pValue="1.5格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1.8秒/次" />
    <UnitProperty pKey="攻击距离" pValue="11格" />
    <UnitProperty pKey="警戒半径" pValue="19格" />
    <UnitProperty pKey="巡逻半径" pValue="17格" />
    <UnitProperty pKey="死亡伤害" pValue="1000" />
    <UnitProperty pKey="死亡伤害半径" pValue="3.5格" />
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
|  --- |   ---   |   ---   |   ---  |   ---   |   ---   |     ---     |
|   1  |   330   |   594   |   7000 |     \   |    \    |      18     |
|   2  |   360   |   648   |   8000 |  16.5M  |    7    |      18     |
|   3  |   390   |   702   |   9000 |   20M   |    9    |      18     |
|   4  |   420   |   756   |  10000 |   23M   |   11    |      18     |
|   5  |   450   |   810   |  11000 |   25M   |   13    |      18     |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>2~5级升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>毒药法术重新对远袭者造成伤害，伤害为正常值的30%。</TimelineRow>
        <TimelineRow>守卫被冻结时，不再触发激活。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>溅射伤害不再同时伤害地面与空中部队，只影响与首个命中目标同类型的单位。</TimelineRow>
        <TimelineRow>开始受到毒药法术影响：承受完整伤害，移速和攻速降低效果按通常值的70%生效，此规则后来在四月调整。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/12">
        <TimelineRow>攻击距离从12格减少到11格。</TimelineRow>
        <TimelineRow>巡逻半径从18格减少到17格。</TimelineRow>
        <TimelineRow>警戒半径从20格减少到19格。</TimelineRow>
        <TimelineRow>普攻伤害半径从1.5格减少到1格。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>推出守卫系统，远袭者是第一批推出的守卫。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
