---
title: "弹跳法术升级数据 - 部落冲突"
navTitle: "弹跳法术"
shownTitle: "弹跳法术"
description: "部落冲突（COC）弹跳法术升级数据：涵盖各等级脉冲作用时间、脉冲次数、升级花费与所需实验室及大本等级，适合查询跳墙法术持续时间。"
flavorText: "城墙挡了您的去路？那就开辟一条捷径吧！在敌军城墙附近施放该法术，就可以在城墙上方创建通道，方便您的大军直接跳过这段城墙，保证畅通无阻！"
module: upgrade-home
imgFolder: home_tech/0103
wiki: https://clashofclans.fandom.com/wiki/Jump_Spell
canonical: /upgrade/jump-spell
---

- *如想查看都城的弹跳法术，请访问：[都城弹跳法术](/upgrade/jump-spell-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Jump_Spell.png" :imgAlt="$frontmatter.navTitle"
    :description="$frontmatter.flavorText || $frontmatter.description"
    :isSmallImg="true" />

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="作用半径" pValue="3.5格" />
    <UnitProperty pKey="作用类型" pValue="范围内脉冲赋能" />
    <UnitProperty pKey="作用目标" pValue="<span class='cp-property-fn'>我方地面部队&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="两次脉冲的间隔时间" pValue="<span class='cp-property-fn'>0.3秒&#8288;<sup id='ref-2' style='scroll-margin-top: 160px'><a href='#fn-2' title='查看脚注'>②</a></sup></span>" />
    <UnitProperty pKey="每次脉冲持续时间" pValue="0.4秒" />
    <UnitProperty pKey="占用的法术空间" pValue="2" />
    <UnitProperty pKey="所需法术工厂等级" pValue="4" />
    <UnitProperty pKey="所需大本等级" pValue="9" />
    <UnitProperty pKey="法术配置时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="6,6,18000,Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 弹跳法术对我方英雄有效，对攻城机器无效。弹跳法术的弹跳能力不能与 [野猪骑士](/upgrade/hog-rider) 这类兵种自带的跳墙能力叠加，也不能让 [掘地矿工](/upgrade/miner) 改变钻地的机制。&#8288;<a href="#ref-1" title="返回升级数据">↩</a><br>
<span id="fn-2" style="scroll-margin-top: 160px">②</span> 脉冲效果和 [狂暴法术](/upgrade/rage-spell) 一样是给士兵提供增益。游戏中有可能出现兵种离开弹跳法术范围，但是仍然跳过了下一堵墙的现象，这是因为兵种移动过快导致在离开法术半径的0.1 ~ 0.4秒内跳过了墙。&#8288;<a href="#ref-2" title="返回升级数据">↩</a>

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

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |脉冲<br>作用时间|  脉冲次数  | 升级花费 |  升级时间 |所需<br>实验室等级|所需<br>大本等级|
| ---- |       ----    |    ----   |   ----  |    ----   |      ----      |       ----    |
|   1  |      20秒    |     66    |     \   |     \     |        4       |        9      |
|   2  |      40秒    |    133    |    1M   |    1      |        5       |        9      |
|   3  |      60秒    |    199    |    2M   |    2      |        8       |       10      |
|   4  |      80秒    |    266    |    5M   |    4      |       11       |       13      |
|   5  |     100秒    |    333    |    8M   |    6,12   |       13       |       15      |
</UnitTable>

注：实际上3级弹跳法术的持续时间约为199 * 0.3 = 59.7秒，60秒是四舍五入的结果。把弹跳法术从2级升到3级时，游戏面板可能会显示3级弹跳的持续时间是
59秒，这是59.7向下取整的结果。不管是59秒还是60秒，弹跳还是那个弹跳，并没有被暗改。

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2025/03/27">
        <TimelineRow>法术的配置时间取消，但新增了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2级弹跳法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>2~5级弹跳法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>5级弹跳法术的升级时间减少。</TimelineRow>
        <TimelineRow>5级弹跳法术的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>2~5级弹跳法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>4级弹跳法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增5级弹跳法术。</TimelineRow>
        <TimelineRow>3~4级弹跳法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>2~4级弹跳法术的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/06/22">
        <TimelineRow>走出弹跳法术效果范围的部队不会再重新选择目标，这是为了避免部队卡在其法术效果范围内。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本推出，并在13本新增4级弹跳法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>包含大量降低发展成本和提高发展速度的调整，其中2级弹跳法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>