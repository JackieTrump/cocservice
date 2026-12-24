---
title: "都城狂暴法术升级数据 - 部落冲突"
navTitle: "狂暴法术"
shownTitle: "狂暴法术"
description: "让部队士气飙涨，变得更快、更强！施放狂暴法术会产生一个狂暴效果光环！在此光环中的部队速度增快，攻击力增强。"
module: upgrade-capital
imgFolder: capital_tech/2104
wiki: https://clashofclans.fandom.com/wiki/Rage_Spell/Clan_Capital
canonical: /upgrade/rage-spell-capital
---

- *如想查看家乡的狂暴法术，请访问：[狂暴法术](/upgrade/rage-spell)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Rage_Spell_info.png" :imgAlt="$frontmatter.navTitle"
    description="让部队士气飙涨，变得更快、更强！<br>施放狂暴法术会产生一个狂暴效果光环！在此光环中的部队速度增快，攻击力增强。"
    :isSmallImg="true" />

<SmallTitle>重要说明</SmallTitle>

当都城之巅的大本营升到6级，并且解锁飞龙悬崖后，系统会自动建造 [狂暴法术工厂](/upgrade/rage-spell-factory-capital)，建造完成后即解锁狂暴法术。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="作用方式" pValue="范围内脉冲赋能" />
    <UnitProperty pKey="作用半径" pValue="4.5格" />
    <UnitProperty pKey="脉冲间隔时间" pValue="0.3秒" />
    <UnitProperty pKey="有效时间" pValue="两次进攻" />
    <UnitProperty pKey="占用的法术空间" pValue="3" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<span id="ref-1" style="scroll-margin-top: 160px"></span>
<UnitTable>

| 等级 | 伤害提升 |移动速度提升<sup><a href="#fn-1" title="查看脚注">①</a></sup>|
| ---- |  ----   |          ---          |
|   1  |   70%   |           10          |
|   2  |   80%   |           12          |
|   3  |   90%   |           14          |
|   4  |  100%   |           16          |
|   5  |  110%   |           18          |
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 这里的8点移动速度代表1格/秒。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2022/06/30">
        <TimelineRow>将狂暴法术的“伤害提升”属性降低20%。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/05/02">
        <TimelineRow>狂暴法术随着部落都城玩法一同推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>