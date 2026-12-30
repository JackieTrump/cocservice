---
title: "疗伤法术（治疗）升级数据 - 部落冲突"
navTitle: "疗伤法术"
shownTitle: "疗伤法术（治疗）"
description: "部落冲突（COC）疗伤法术升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅疗伤法术的数据。"
flavorText: "恢复部队的元气，让他们保持战斗力！施放疗伤法术会产生一个治疗光环，治愈该法术光环之内的部队。"
module: upgrade-home
imgFolder: home_tech/0101
wiki: https://clashofclans.fandom.com/wiki/Healing_Spell
canonical: /upgrade/healing-spell
---

- *如想查看都城的疗伤法术，请访问：[都城疗伤法术](/upgrade/healing-spell-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Healing_Spell.png" :imgAlt="$frontmatter.navTitle"
    :description="$frontmatter.flavorText || $frontmatter.description"
    :isSmallImg="true" />

<SmallTitle>重要说明</SmallTitle>

1. 多个疗伤法术的效果可以叠加。
2. 疗伤法术治疗我方英雄时，其效果会减弱。疗伤法术对攻城机器无效。
3. 疗伤法术可以与 [治疗单位](/p/6925) 的治疗效果直接叠加。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="作用半径" pValue="5格" />
    <UnitProperty pKey="作用类型" pValue="范围内脉冲赋能" />
    <UnitProperty pKey="作用目标" pValue="我方部队和英雄" />
    <UnitProperty pKey="治疗次数" pValue="41" />
    <UnitProperty pKey="两次治疗的间隔时间" pValue="<span class='cp-property-fn'>0.3秒&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="法术持续时间" pValue="12秒" />
    <UnitProperty pKey="占用的法术空间" pValue="2" />
    <UnitProperty pKey="所需法术工厂等级" pValue="2" />
    <UnitProperty pKey="所需大本等级" pValue="6" />
    <UnitProperty pKey="法术配置时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="6,6,18000,Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 疗伤法术的治疗方式是每隔0.3秒给法术作用范围内兵种增加部分生命值。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 3,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 4,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<span id="ref-2" style="scroll-margin-top: 160px"></span>
<span id="ref-3" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | <span class="cp-th-wrap-footnote"></span>最大总治疗量<sup><a href="#fn-2" title="查看脚注">②</a></sup><br>（部队）|最大总治疗量<br>（英雄）| 升级花费 |  升级时间  | <span class="cp-th-wrap-footnote"></span>所需实验室<sup><a href="#fn-3" title="查看脚注">③</a></sup><br>等级|所需<br>大本等级|
| ---- |              ----              |         ----        |   ----  |    ----   |             ----            |      ----     |
|   1  |               615              |          338.25     |     \   |     \     |              2              |       6       |
|   2  |               820              |          451        |    75K  |    0, 3   |              2              |       6       |
|   3  |              1025              |          563.75     |   150K  |    0, 6   |              4              |       6       |
|   4  |              1230              |          676.5      |   300K  |    0,12   |              5              |       7       |
|   5  |              1435              |          789.25     |   900K  |    1      |              6              |       8       |
|   6  |              1640              |          902        |   1.8M  |    1,12   |              7              |       9       |
|   7  |              1845              |          1014.75    |     3M  |    3      |              8              |      10       |
|   8  |              2050              |          1127.5     |     6M  |    5      |             11              |      13       |
|   9  |              2255              |         1240.25     |    11M  |    6,12   |             13              |      15       |
|  10  |              2460              |         1353        |    14M  |    7      |             14              |      16       |
|  11  |              2747              |         1510.85     |    19M  |   10,12   |             15              |      17       |
|  12  |              3075              |         1691.25     |    29M  |   15      |             16              |      18       |
| 13 | 3485 | 1916.75 | 29.5M | 14,12 | 17 | 19 |
</UnitTable>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 升级数据表中的总治疗量指的是每个兵都可以享受这么多治疗量。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> 如果玩家升级到6级大本营并且解锁了疗伤法术，即使玩家没有立即升实验室也可以升级疗伤法术。&#8288;<a href="#ref-3" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增13级疗伤法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增12级疗伤法术。</TimelineRow>
        <TimelineRow>11级疗伤法术的升级时间减少。</TimelineRow>
        <TimelineRow>11级疗伤法术的每次治疗由65增加至67。</TimelineRow>
        <TimelineRow>所有等级疗伤法术的治疗次数由40增加至41。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>9~10级疗伤法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>法术的配置时间取消，但新增了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2~6、9~10级疗伤法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增11级疗伤法术。</TimelineRow>
        <TimelineRow>6~8、10级疗伤法术的升级时间减少。</TimelineRow>
        <TimelineRow>8~10级疗伤法术的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>9级疗伤法术的升级时间减少。</TimelineRow>
        <TimelineRow>9级疗伤法术的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在16本新增10级疗伤法术。</TimelineRow>
        <TimelineRow>6~9级疗伤法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>8级疗伤法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增9级疗伤法术。</TimelineRow>
        <TimelineRow>7~8级疗伤法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>3~7级疗伤法术的升级费用降低。</TimelineRow>
        <TimelineRow>2~7级疗伤法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>2~7级疗伤法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本新增8级疗伤法术。</TimelineRow>
        <TimelineRow>游戏中对部队的治疗量和对英雄的治疗量分别显示在了面板上。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>包含大量降低发展成本和提高发展速度的调整，其中5~6级疗伤法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>