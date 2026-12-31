---
title: "超级飞龙（金龙）升级数据 - 部落冲突"
navTitle: "超级飞龙"
shownTitle: "超级飞龙（金龙）"
description: "部落冲突（COC）超级飞龙升级数据：涵盖各等级平均每秒伤害、生命值与所需大本等级，适合查询超级飞龙炙热龙息的持续伤害和基础属性。"
flavorText: "体内有火不算什么，超级飞龙内外都冒火！只要开始战斗，他全身每一处都能迸发出熊熊烈焰。"
module: upgrade-home
imgFolder: home_tech/060d
wiki: https://clashofclans.fandom.com/wiki/Super_Dragon
canonical: /upgrade/super-dragon
---

- *如想查看该兵种的普通版本，请访问：[飞龙](/upgrade/dragon)。*
- *如想查看都城的超级飞龙，请访问：[都城超级飞龙](/upgrade/super-dragon-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Super_Dragon_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Super_Dragon7.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 超级飞龙的技能（炙热龙息）：超级飞龙攻击时可以溅射至周围目标，对它们造成持续伤害。
2. 超级飞龙的攻击机制：先以极快的速度（0.192秒/次）打完10发子弹，休息1.8秒后再发射10发子弹。超级飞龙的溅射是带有一定随机性的，每次溅射到的建筑不一定相同。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="空中单位" />
    <UnitProperty pKey="攻击偏好" pValue="<span class='cp-property-fn'>无&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="伤害类型" pValue="溅射伤害" />
    <UnitProperty pKey="溅射半径" pValue="1.6格" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="40" />
    <UnitProperty pKey="移动速度" pValue="1.75格/秒" />
    <UnitProperty pKey="攻击速度" pValue="0.192秒/次" />
    <UnitProperty pKey="每轮攻击的弹药数量" pValue="10" />
    <UnitProperty pKey="一轮攻击后歇息" pValue="1.8秒" />
    <UnitProperty pKey="攻击距离" pValue="3格" />
    <UnitProperty pKey="最低飞龙等级" pValue="7" />
    <UnitProperty pKey="最低大本等级" pValue="12" />
    <UnitProperty pKey="强化费用" pValue="2.5万黑油" />
    <UnitProperty pKey="强化有效期" pValue="3天" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="20,20,60000,Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 超级飞龙在攻击时没有首选目标，但如果自己被敌方援军、英雄或骷髅攻击，或附近的友军被这些单位攻击，超级飞龙都会转移目标去攻击这些单位。当这些单位都消灭干净之后才会继续攻击附近建筑。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<UnitTable>

|      等级     |  平均每秒伤害  | 每次伤害 | 生命值 |所需大本等级|
|      ---      |      ----     |  ----   |  ---- |    ----   |
| 3<sup id="ref-2" style="scroll-margin-top: 160px"><a href="#fn-2" title="查看脚注">②</a></sup> | 300 | 108 | 3900 | 8 |
| 4<sup><a href="#fn-2" title="查看脚注">②</a></sup> | 325 | 117 | 4500 | 9 |
| 5<sup><a href="#fn-2" title="查看脚注">②</a></sup> | 351 | 126 | 5100 | 10 |
| 6<sup><a href="#fn-2" title="查看脚注">②</a></sup> | 376 | 135 | 5600 | 11 |
| 7 | 401 | 144.07 | 6100 | 12 |
| 8 | 426 | 153.03 | 6400 | 13 |
| 9 | 451 | 161.99 | 6700 | 14 |
| 10 | 476 | 170.95 | 7200 | 15 |
| 11 | 496 | 178.12 | 7600 | 16 |
| 12 | 516 | 185.29 | 8000 | 17 |
| 13 | 536 | 192.46 | 8400 | 18 |
| 14 | 556 | 199.63 | 8800 | 19 |
</UnitTable>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 3 - 6级超级飞龙只在 [奖章活动](/p/7015) 中出现，不能通过常规方式得到。&#8288;<a href="#ref-2" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本对应的普通兵种新增等级，超级兵属性随之更新。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/04/27">
    <TimelineRow>飞龙新增13级，对应的超级飞龙开放13级。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>超级飞龙的训练时间由6:00改为5:40</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增12级飞龙，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/02/27">
        <TimelineRow>10~11级超级飞龙的生命值提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在16本新增11级飞龙，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>15本新增10级飞龙，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/05/02">
        <TimelineRow>8/9级超级飞龙的每秒伤害值从414/448降低至405/429。</TimelineRow>
        <TimelineRow>超级飞龙的射程降低1格（官方写的削0.5格，实际上就是削了1格）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/01/20">
        <TimelineRow>所有等级超级飞龙的生命值减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>新超级兵：超级飞龙。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
