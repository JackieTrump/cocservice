---
title: "狂暴法术升级数据 - 部落冲突"
navTitle: "狂暴法术"
shownTitle: "狂暴法术"
description: "部落冲突（COC）狂暴法术升级数据：涵盖各等级伤害增加、速度增加、升级花费与所需实验室及大本等级，适合查询法术强化效果。"
flavorText: "让部队士气飙涨，变得更快、更强！施放狂暴法术会产生一个狂暴效果光环！在此光环中的部队速度增快，攻击力增强。"
module: upgrade-home
imgFolder: home_tech/0102
wiki: https://clashofclans.fandom.com/wiki/Rage_Spell
canonical: /upgrade/rage-spell
---

- *如想查看都城的狂暴法术，请访问：[都城狂暴法术](/upgrade/rage-spell-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Rage_Spell.png" :imgAlt="$frontmatter.navTitle"
    :description="$frontmatter.flavorText || $frontmatter.description"
    :isSmallImg="true" />

<SmallTitle>重要说明</SmallTitle>

2. 狂暴法术可以增加兵种的移动速度和伤害，但不能增加兵种的攻击速度。
3. 狂暴法术对我方英雄的效果减半，对攻城机器无效。
4. 狂暴法术并不能提高所有类型的伤害。举个例子，狂暴法术只能提升 [超级炸弹人](/upgrade/super-wall-breaker) 的主动伤害，不能提升其死亡伤害。
5. 与其他具有狂暴效果的单位（如 [阿啾](/upgrade/sneezy) 的愤怒状态、[暗黑皇冠](/upgrade/dark-crown) 的伤害增益）叠加时，通常取效果最强的，详见：[【硬核实验】为什么我扔下了两瓶狂暴法术，效果却比一瓶还低？](/p/1362)。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="作用半径" pValue="5格" />
    <UnitProperty pKey="作用类型" pValue="范围内脉冲赋能" />
    <UnitProperty pKey="作用目标" pValue="我方部队和英雄" />
    <UnitProperty pKey="脉冲次数" pValue="<span class='cp-property-fn'>60&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="两次脉冲的间隔时间" pValue="0.3秒" />
    <UnitProperty pKey="每次脉冲的作用时间" pValue="1秒" />
    <UnitProperty pKey="法术持续时间" pValue="18秒" />
    <UnitProperty pKey="占用的法术空间" pValue="2" />
    <UnitProperty pKey="所需法术工厂等级" pValue="3" />
    <UnitProperty pKey="所需大本等级" pValue="7" />
    <UnitProperty pKey="法术配置时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="6,6,18000,Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 脉冲次数指狂暴法术给兵提供效果的次数，不可叠加。增益时间指受到脉冲效果后的持续时间。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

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
<span id="ref-4" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |伤害增加<sup><a href="#fn-2" title="查看脚注">②</a></sup>|速度增加<sup><a href="#fn-3" title="查看脚注">③</a></sup>|  升级花费 |  升级时间  |所需实验室等级<sup><a href="#fn-4" title="查看脚注">④</a></sup>|所需大本等级|
| ---- |        ----       |         ----      |    ----  |    ----    |           ----         |    ----   |
|   1  |        130%       |          20       |      \   |     \      |            3           |     7     |
|   2  |        140%       |          22       |    400K  |     0, 6   |            3           |     7     |
|   3  |        150%       |          24       |    800K  |     0,12   |            4           |     7     |
|   4  |        160%       |          26       |      1M  |     1      |            5           |     7     |
|   5  |        170%       |          28       |      2M  |     2      |            6           |     8     |
|   6  |        180%       |          30       |      5M  |     4      |           10           |    12     |
| 7 | 190% | 32 | 24M | 12,18 | 16 | 18 |
</UnitTable>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 伤害增加170%的意思是兵种的伤害是原来的1 + 170% = 2.7倍，其它同理。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> 这里的速度增加值和游戏内兵种移动速度的显示是一个意思，移动速度8等于实际的1格/秒。&#8288;<a href="#ref-3" title="返回升级数据">↩</a><br>
<span id="fn-4" style="scroll-margin-top: 160px">④</span> 如果玩家升级到7级大本营并且解锁了狂暴法术，即使玩家没有立即升实验室也可以升级狂暴法术。 &#8288;<a href="#ref-4" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增7级狂暴法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>法术的配置时间取消，但新增了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2~6级狂暴法术的升级时间减少。</TimelineRow>
        <TimelineRow>4~5级狂暴法术的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>6级狂暴法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>6级狂暴法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>6级狂暴法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>6级狂暴法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>2~5级狂暴法术的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>2~4级狂暴法术的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/06/18">
        <TimelineRow>12本新增6级狂暴法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>4~5级狂暴法术的升级时间减少。</TimelineRow>
        <TimelineRow>所有等级狂暴法术的配置费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>