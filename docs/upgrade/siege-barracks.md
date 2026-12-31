---
title: "攻城训练营升级数据 - 部落冲突"
navTitle: "攻城训练营"
shownTitle: "攻城训练营"
description: "部落冲突（COC）攻城训练营升级数据：涵盖各等级皮卡数量、法师数量、生命值、升级花费与时间，适合查询攻城训练营释放部队的数据。"
flavorText: "攻城训练营平稳降落在战场后，首先会释放出装载的皮卡超人和法师，然后再释放出部落援军。想知道攻城训练营为什么能塞得下这么多部队？天机不可泄露，你还是不知道比较好。"
module: upgrade-home
imgFolder: home_tech/0243
wiki: https://clashofclans.fandom.com/wiki/Siege_Barracks
canonical: /upgrade/siege-barracks
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Siege_Barracks.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup title="常规模型" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Siege_Barracks1.png" />
        <UnitImg imgTitle="2级" imgSrc="Siege_Barracks2.png" />
        <UnitImg imgTitle="3级" imgSrc="Siege_Barracks3.png" />
        <UnitImg imgTitle="4级" imgSrc="Siege_Barracks4.png" />
        <UnitImg imgTitle="5级" imgSrc="Siege_Barracks5.png" />
        <UnitImg imgTitle="6级" imgSrc="siege-barracks-6.webp" />
    </UnitImgGroup>
    <UnitImgGroup title="正在降落的攻城训练营" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Parachute_Barracks1.png" />
        <UnitImg imgTitle="2级" imgSrc="Parachute_Barracks2.png" />
        <UnitImg imgTitle="3级" imgSrc="Parachute_Barracks3.png" />
        <UnitImg imgTitle="4级" imgSrc="Parachute_Barracks4.png" />
        <UnitImg imgTitle="5级" imgSrc="Parachute_Barracks5.png" />
        <UnitImg imgTitle="6级" imgSrc="parachute-barracks-6.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 如果你不了解攻城机器的基础设定，请阅读这篇文章：[浅谈攻城机器的一些基础设定](/p/6912)。
2. 部署攻城训练营后，它会在指定位置迅速着陆，并释放部队。
  - 在释放部落援军之前，攻城训练营会首先派出自带的部队。它会先释放 [皮卡超人](/upgrade/pekka)，然后每隔几秒便释放一个 [法师](/upgrade/wizard) 参与进攻，直到释放完所有法师。
3. 攻城训练营部署后不能移动，即使没有受到伤害也会自动掉血。[大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备无法阻止它自动掉血。
4. 攻城训练营中自带部队（皮卡和法师）的等级以使用者的科技为准，而部落城堡内的援军等级以捐赠者的科技为准。
5. 当攻城训练营的血量清零，或释放完成所有自带部队后，攻城训练营就会自动解体并释放部落城堡内的部队。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击方式" pValue="部署后生成额外部队" />
    <UnitProperty pKey="占据人口" pValue="30" />
    <UnitProperty pKey="最长生存时间" pValue="30秒" />
    <UnitProperty pKey="移动速度" pValue="0 （无法移动）" />
    <UnitProperty pKey="所需攻城机器工坊等级" pValue="4" />
    <UnitProperty pKey="所需大本等级" pValue="13" />
    <UnitProperty pKey="建造时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="15,15,45000,Elixir" :isDonationCost="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 5,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |  皮卡数量 | 法师数量 | 生命值 | 升级花费|  升级时间  |所需实验室等级|所需大本等级|
| ---- |   ----   |   ----  |  ----  |  ----  |    ----   |    ----     |   ----    |
| 1 | 1 | 6 | 3300 | \ | \ | 1 | 13 |
| 2 | 1 | 8 | 3700 | 3.5M | 3 | 10 | 13 |
| 3 | 1 | 10 | 4100 | 5M | 4 | 10 | 13 |
| 4 | 1 | 11 | 4500 | 8M | 7 | 11 | 13 |
| 5 | 2 | 11 | 4800 | 14.5M | 8,12 | 14 | 16 |
| 6 | 2 | 12 | 5100 | 20.5M | 11,12 | 16 | 18 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/27">
    <TimelineRow>新增6级攻城训练营。</TimelineRow>
    <TimelineRow>攻城机器开始受到小火灵留下的火焰伤害；不再受到14—16本大本营毒药、生命宝石效果及守护者学徒光环的影响。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>攻城机器的建造时间被取消。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>2~4级攻城训练营的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/02/27">
        <TimelineRow>16本新增5级攻城训练营。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>2~4级攻城训练营的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>2~4级攻城训练营的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>2~4级攻城训练营的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>修复了攻城训练营持续时间计算不准确的问题，之前它实际的持续时间和信息界面显示的30秒有出入。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/10/12">
        <TimelineRow>4级攻城训练营的法师数量减少一个。</TimelineRow>
        <TimelineRow>如果您没有部署攻城机器，当其他军队都被消灭后，战斗不再会自动结束。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>