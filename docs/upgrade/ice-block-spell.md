---
title: "冰障法术升级数据 - 部落冲突"
navTitle: "冰障法术"
shownTitle: "冰障法术"
description: "冻得结结实实，绝对安全！利用此冷冻合剂将您的地面与空中部队包裹在冰块中，几乎可以抵挡所有伤害，但同时会冻结他们的移动与攻击！"
module: upgrade-home
imgFolder: home_tech/0186
wiki: https://clashofclans.fandom.com/wiki/Ice_Block_Spell
canonical: /upgrade/ice-block-spell
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Ice_Block_Spell_info.png" :imgAlt="$frontmatter.navTitle"
    description="冻得结结实实，绝对安全！<br>利用此冷冻合剂将您的地面与空中部队包裹在冰块中，几乎可以抵挡所有伤害，但同时会冻结他们的移动与攻击！" />

<SmallTitle>重要说明</SmallTitle>

1. 冰障法术会暂时冻结部队，让部队无法攻击和移动，被冻结的部队在此期间会获得减伤效果。
    - 冰障法术对敌方单位无效。
    - 冰障法术的定身及减伤效果只对法术释放时在法术范围内的部队有效，对法术释放后进入范围的部队无效。
    - 冰障法术对攻城机器无效。
    - 冰障法术对释放法术时位于地下的部队（例如 [掘地矿工](/upgrade/miner)）无效。但如果掘地矿工在法术释放时位于地面，则会受到影响。
2. 冰障法术的作用是冻结我方部队，让我方部队获得减伤效果，而 [冰冻法术](/upgrade/freeze-spell) 的作用是冻结敌方单位，停止敌方的移动和攻击。两者的作用不同，不要混淆。
3. 冰障法术的减伤效果不能与 [巨型手套](/upgrade/giant-gauntlet)、[永恒书卷](/upgrade/eternal-tome) 等单位的减伤效果直接叠加，只能取最高的减伤效果。
4. 被冻结的部队会受到 [空气炮](/upgrade/air-sweeper)、[飓风陷阱](/upgrade/tornado-trap) 等单位的位移效果影响，会被带着移动。
5. 即使 [戈仑石人](/upgrade/golem)、[熔岩猎犬](/upgrade/lava-hound)、[大雪怪](/upgrade/yeti) 这类会生成派生单位的兵种已经被冻结，它们也可以正常生成派生单位，且新生成的单位不会被冻结。
6. 冰障法术对 [蝙蝠法术](/upgrade/bat-spell) 和 [骷髅法术](/upgrade/skeleton-spell) 生成的部队有效，即使是新生成的单位也会被冻结。
7. 即使 [烈焰熔炉](/upgrade/furnace) 被冰障法术冻结，它也可以分裂出部队。
8. 在冻结期间，[德鲁伊](/upgrade/druid) 的变身计时器不会停止。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="作用半径" pValue="5格" />
    <UnitProperty pKey="作用类型" pValue="冻结我方部队，并让部队获得减伤效果" />
    <UnitProperty pKey="作用目标" pValue="我方部队 （不含攻城机器）" />
    <UnitProperty pKey="占用的法术空间" pValue="1" />
    <UnitProperty pKey="所需暗黑法术工厂等级" pValue="7" />
    <UnitProperty pKey="所需大本等级" pValue="14" />
    <UnitProperty pKey="法术配置时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="3,3,135,Dark_Elixir" :isDonationCost="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 3,
        "type": "cost",
        "gpClass": "research",
        "icon": "Dark_Elixir"
    },
    {
        "column": 4,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 所受伤害减少 | 法术持续时间 | 升级花费 | 升级时间 | 所需实验室等级 | 所需大本等级 |
| ---- |    -----    |     ---     |   ---   |   ---   |      ----     |     ----    |
|   1  |     86%     |     7秒    |    \    |     \   |       1       |      14     |
|   2  |     88%     |     7秒    |   140k  |    10   |      12       |      14     |
|   3  |     90%     |     7秒    |   200k  |    11   |      13       |      15     |
|   4  |     92%     |     7秒    |   280k  |    14   |      14       |      16     |
|   5  |     94%     |     7秒    |   320k  |    16   |      15       |      17     |
| 6 | 96% | 7秒 | 290k | 11 | 16 | 18 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增6级冰障法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/19">
        <TimelineRow>新法术：冰障法术，14本可解锁，共推出5个等级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>