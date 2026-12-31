---
title: "攻城滚木车升级数据 - 部落冲突"
navTitle: "攻城滚木车"
shownTitle: "攻城滚木车"
description: "部落冲突（COC）攻城滚木车升级数据：涵盖各等级每秒伤害、每次伤害、贴脸伤害、生命值与升级费用，适合查询攻城滚木车破墙数据。"
flavorText: "虽然攻城滚木车不是最快也不是最牢固的，但它绝对会让人疲于应付。攻城滚木车会不断抛出滚木，碾平路径上的一切，扫清通往敌军大本营的道路。法术对攻城滚木车无效。"
module: upgrade-home
imgFolder: home_tech/0244
wiki: https://clashofclans.fandom.com/wiki/Log_Launcher
canonical: /upgrade/log-launcher
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Log_Launcher.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Log_Launcher1.png" />
        <UnitImg imgTitle="2级" imgSrc="Log_Launcher2.png" />
        <UnitImg imgTitle="3级" imgSrc="Log_Launcher3.png" />
        <UnitImg imgTitle="4级" imgSrc="Log_Launcher4.png" />
        <UnitImg imgTitle="5级" imgSrc="Log_Launcher5.png" />
        <UnitImg imgTitle="6级" imgSrc="log-launcher-6.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 如果你不了解攻城机器的基础设定，请阅读这篇文章：[浅谈攻城机器的一些基础设定](/p/6912)。
2. 部署攻城滚木车后，它会对准 [大本营](/upgrade/town-hall) 前进，并不断释放滚木，对前进路线上的建筑造成伤害。
3. 攻城滚木车的攻击距离是20格或者4个建筑。在命中第4个建筑时滚木会消失，不会攻击至20格距离。
4. 攻城滚木车部署后，即使没有受到伤害也会自动掉血。[大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备无法阻止它自动掉血。
5. 当攻城滚木车的血量清零或到达大本营时，攻城滚木车就会自动解体并释放部落城堡内的部队。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击方式" pValue="对着大本营前进" />
    <UnitProperty pKey="攻击偏好" pValue="城墙 （4倍伤害）" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="溅射范围" pValue="长19格，宽2格" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="30" />
    <UnitProperty pKey="攻击距离" pValue="20格" />
    <UnitProperty pKey="攻击速度" pValue="3秒/次" />
    <UnitProperty pKey="移动速度" pValue="0.7格/秒" />
    <UnitProperty pKey="掉血速度" pValue="<span class='cp-property-fn'>每秒156血&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="所需攻城机器工坊等级" pValue="5" />
    <UnitProperty pKey="所需大本等级" pValue="13" />
    <UnitProperty pKey="建造时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="15,15,45000,Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 这是滚木车不受到伤害时的掉血速度。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 5,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 6,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<span id="ref-2" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |  每秒伤害 | 每次伤害 |贴脸伤害<sup><a href="#fn-2" title="查看脚注">②</a></sup>| 生命值 | 升级花费 |  升级时间  |所需<br>实验室等级|所需<br>大本等级|
| ---- |   ----   |   ----  |        ----       |  ----  |   ----  |    ----    |      ----      |      ----     |
| 1 | 140 | 420 | 2900 | 4000 | \ | \ | 1 | 13 |
| 2 | 160 | 480 | 3000 | 4400 | 3.2M | 3 | 10 | 13 |
| 3 | 180 | 540 | 3100 | 4800 | 4.5M | 4 | 10 | 13 |
| 4 | 200 | 600 | 3200 | 5200 | 7.5M | 7 | 11 | 13 |
| 5 | 220 | 660 | 3400 | 5500 | 14.5M | 8,12 | 14 | 16 |
| 6 | 230 | 690 | 3600 | 5800 | 21.5M | 12 | 16 | 18 |
</UnitTable>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 攻城滚木车会对近距离（具体几格不知道）的建筑造成额外伤害，我们将其称为“贴脸伤害”，而且“贴脸伤害”对 [城墙](/upgrade/walls) 仍然有4倍伤害。在近距离下，滚木车造成的伤害 = 每次伤害 + 贴脸伤害。&#8288;<a href="#ref-2" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/27">
    <TimelineRow>新增6级攻城滚木车。</TimelineRow>
    <TimelineRow>攻城机器开始受到小火灵留下的火焰伤害；不再受到14—16本大本营毒药、生命宝石效果及守护者学徒光环的影响。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>攻城机器的建造时间被取消。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>2~4级攻城滚木车的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/02/27">
        <TimelineRow>16本新增5级攻城滚木车。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>2~4级攻城滚木车的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>2~4级攻城滚木车的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>2~4级攻城滚木车的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/12/07">
        <TimelineRow>13本可解锁新攻城机器：攻城滚木车。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>