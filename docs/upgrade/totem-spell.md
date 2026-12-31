---
title: "图腾法术升级数据 - 部落冲突"
navTitle: "图腾法术"
shownTitle: "图腾法术"
description: "部落冲突（COC）图腾法术升级数据：涵盖各等级图腾生命值、升级花费、升级时间与所需实验室及大本等级，适合查询图腾吸引火力和击晕效果。"
flavorText: "嘿，看那边！施放图腾法术吸引地面和空中防御的火力。附近的敌人会优先攻击图腾，从而减轻其他友方部队的压力。图腾由高密度的宇宙巨石锻造而成，落地时还会对区域内的目标造成伤害与击晕效果。"
module: upgrade-home
imgFolder: home_tech/0109
wiki: https://clashofclans.fandom.com/wiki/Totem_Spell
canonical: /upgrade/totem-spell
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Totem_Spell_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>重要说明</SmallTitle>

1. 图腾法术部署后会生成一个图腾（看起来像一根棍子），能击晕敌方建筑和部队，并使它们重置攻击目标。
    - 重置效果并不会使敌方建筑强制攻击图腾，如果我方其他单位与敌方建筑的距离比图腾与该建筑的更近，该建筑会攻击其他单位，而非图腾。
    - 图腾法术无法对城墙造成伤害。
2. 图腾是地面部队的同时，也是空中部队。因此，只攻击地面目标、只攻击空中目标和攻击地面和空中目标的防守方建筑、部队也会攻击图腾。
3. 图腾法术无法触发陷阱、法术塔及引出部落城堡内的部队。
    - 如果其他部队触发了陷阱，图腾仍会受到除了位移效果外的影响。
4. [镜像法术](/upgrade/clone-spell)、[回溯法术](/upgrade/recall-spell)、[冰障法术](/upgrade/ice-block-spell) 无法对图腾造成影响。
5. 虽然 [治疗法术](/upgrade/healing-spell) 能治疗图腾，但是图腾不会被 [天使](/upgrade/healer) 和 [德鲁伊](/upgrade/druid) 锁定。
6. 图腾被计作20人口，可以用作 [暗黑王冠](/upgrade/dark-crown) 的人口计算，也可以免疫 [隐形弹簧](/upgrade/spring-trap) 的**弹飞**效果。但是，对于 [天鹰火炮](/upgrade/eagle-artillery)，图腾法术与其他1单位的法术一样只会计作5人口。
7. [大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备不能令图腾免疫伤害。
8. 2026/02更新后，图腾落地时不能对地方建筑和部队造成伤害了，但游戏内的简介仍然保留了相关表述。本页暂时采用官方表述。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="有效半径" pValue="5格" />
    <UnitProperty pKey="作用类型" pValue="重置敌方攻击并吸引火力" />
    <UnitProperty pKey="作用目标" pValue="敌方建筑和部队" />
    <UnitProperty pKey="占用的法术空间" pValue="1" />
    <UnitProperty pKey="图腾的掉血速度" pValue="<span class='cp-property-fn'>每秒334血&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="所需法术工厂等级" pValue="9" />
    <UnitProperty pKey="所需大本等级" pValue="16" />
    <UnitProperty pKey="法术配置时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="3,3,9000,Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 这是图腾不受到伤害时的掉血速度。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 2,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 3,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |图腾生命值|升级花费|升级时间|所需<br>实验室等级|所需<br>大本等级|
| ---- |   ---   |   ---  |  ---  |       ---       |      ---      |
|   1  |  10000  |    \   |   \   |        1        |       16      |
|   2  |  11000  |   21M  |   12  |       14        |       16      |
|   3  |  12000  |   22M  |   14  |       15        |       17      |
|   4  |  13000  |   23M  |   16  |       16        |       18      |
| 5 | 14000 | 31M | 15 | 17 | 19 |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增5级图腾法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/08/31">
        <TimelineRow>修复图腾被错误按20人口计算的问题，改为1人口，避免过快触发暗黑皇冠或消耗擎天箭矢的部署人口额度。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>图腾不再受到英雄火炬的技能效果影响。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>图腾的有效半径由6格改为5格。</TimelineRow>
        <TimelineRow>图腾落地时不能对地方建筑和部队造成伤害了。</TimelineRow>
        <TimelineRow>守护者学徒和生命宝石装备无法再给图腾施加加血效果了。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/12">
        <TimelineRow>图腾增加生命值衰减机制，每秒自动减少334生命值（类似于攻城训练营和攻城滚木车）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/27">
        <TimelineRow>18本推出，并在16本新增图腾法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>