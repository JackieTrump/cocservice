---
title: "蝙蝠法术升级数据 - 部落冲突"
navTitle: "蝙蝠法术"
shownTitle: "蝙蝠法术"
description: "部落冲突（COC）蝙蝠法术升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅蝙蝠法术的数据。"
flavorText: "在战场上任意地点召唤一群蝙蝠大军！在您最需要空中支援时施放蝙蝠法术。蝙蝠不会触发陷阱。"
module: upgrade-home
imgFolder: home_tech/0184
wiki: https://clashofclans.fandom.com/wiki/Bat_Spell
canonical: /upgrade/bat-spell
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Bat_Spell.png" :imgAlt="$frontmatter.navTitle" 
    :description="$frontmatter.flavorText || $frontmatter.description"
    :isSmallImg="true" />

<SmallTitle>更多图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="法术生成的蝙蝠" imgSrc="Spell_Bat.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 蝙蝠的第一次出手在到达防御建筑之后的1.5秒，而 [法师塔](/upgrade/wizard-tower) 的攻速为1.3秒/次，故蝙蝠怕法师塔。
2. 蝙蝠对 [大本营](/upgrade/town-hall) 和资源罐的伤害为对其他建筑的15%。
3. 蝙蝠无法触发城堡内的援兵。
4. 虽然蝙蝠本身无法触发陷阱，但是被其他空军触发的陷阱还是有可能攻击蝙蝠。

<SmallTitle>蝙蝠法术的属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="作用半径" pValue="2.25格" />
    <UnitProperty pKey="作用类型" pValue="在指定范围内召唤蝙蝠" />
    <UnitProperty pKey="蝙蝠生成速度" pValue="<span class='cp-property-fn'>见说明&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="占用的法术空间" pValue="1" />
    <UnitProperty pKey="所需暗黑法术工厂等级" pValue="5" />
    <UnitProperty pKey="所需大本等级" pValue="10" />
    <UnitProperty pKey="法术配置时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="3,3,135,Dark_Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 第一次生成2个蝙蝠，之后每0.6秒生成一个。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>蝙蝠的属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="空中单位" />
    <UnitProperty pKey="攻击偏好" pValue="防御建筑 （偏好类型1）" :isDefensePreferredTroop="true" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="移动速度" pValue="7格/秒" />
    <UnitProperty pKey="攻击速度" pValue="2秒/次" />
    <UnitProperty pKey="首次进攻时机" pValue="到达目标后1.5秒" />
    <UnitProperty pKey="攻击距离" pValue="0.3格" />
    <UnitProperty pKey="每秒伤害" pValue="30" />
    <UnitProperty pKey="每次伤害" pValue="60" />
    <UnitProperty pKey="生命值" pValue="20" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 2,
        "type": "cost",
        "gpClass": "research",
        "icon": "Dark_Elixir"
    },
    {
        "column": 3,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |召唤的<br>蝙蝠数量| 升级花费 | 升级时间 |所需<br>实验室等级|所需<br>大本等级|
| ---- |        ----     |   ----  |  ----   |       ----      |      ----     |
|   1  |          7      |     \   |    \    |         1       |       10      |
|   2  |          9      |    13K  |   1     |         8       |       10      |
|   3  |         11      |  25.5K  |   2     |         8       |       10      |
|   4  |         16      |    35K  |   2, 6  |         9       |       11      |
|   5  |         21      |  47.5K  |   4     |        10       |       12      |
|   6  |         22      |   140K  |   7     |        13       |       15      |
|   7  |         23      |   220K  |   8,12  |        15       |       17      |
|   8  |         25      |   300K  |   13    |        16       |       18      |
| 9 | 29 | 415K | 13 | 17 | 19 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增9级蝙蝠法术；9级起召唤的蝙蝠等级为2。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增8级蝙蝠法术。</TimelineRow>
        <TimelineRow>7级蝙蝠法术的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>6级蝙蝠法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>法术的配置时间取消，但新增了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>17本新增7级蝙蝠法术。</TimelineRow>
        <TimelineRow>2~6级蝙蝠法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>2~6级蝙蝠法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>3级和6级蝙蝠法术的升级时间减少。</TimelineRow>
        <TimelineRow>6级蝙蝠法术的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>6级蝙蝠法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>5级蝙蝠法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增6级蝙蝠法术。</TimelineRow>
        <TimelineRow>2~5级蝙蝠法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>4~5级蝙蝠法术的升级费用降低。</TimelineRow>
        <TimelineRow>2~3级蝙蝠法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>2~3级蝙蝠法术的升级费用降低。</TimelineRow>
        <TimelineRow>2~4级蝙蝠法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>