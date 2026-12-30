---
title: "弓箭手升级数据 - 部落冲突"
navTitle: "弓箭手"
shownTitle: "弓箭手"
description: "部落冲突（COC）弓箭手升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅弓箭手的数据。"
flavorText: "这些神箭手在战场上总是能够百步穿杨，一箭封喉。她们觉得没有什么比一箭打爆对手更爽的了。"
module: upgrade-home
imgFolder: home_tech/0001
wiki: https://clashofclans.fandom.com/wiki/Archer
canonical: /upgrade/archer
---

- *如想查看以弓箭手为原型的英雄，请访问：[弓箭女皇（女王）](/upgrade/archer-queen)。*
- *如想查看该兵种的强化版本，请访问：[超级弓箭手](/upgrade/super-archer)。*
- *如想查看夜世界的隐秘弓箭手，请访问：[夜世界隐秘弓箭手](/upgrade/sneaky-archer-bh)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Archer_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1-2级" imgSrc="Archer1.png" />
        <UnitImg imgTitle="3-4级" imgSrc="Archer3.png" />
        <UnitImg imgTitle="5级" imgSrc="Archer5.png" />
        <UnitImg imgTitle="6级" imgSrc="Archer6.png" />
        <UnitImg imgTitle="7级" imgSrc="Archer7.png" />
        <UnitImg imgTitle="8级" imgSrc="Archer8.png" />
        <UnitImg imgTitle="9级" imgSrc="Archer9.png" />
        <UnitImg imgTitle="10级" imgSrc="Archer10.png" />
        <UnitImg imgTitle="11级" imgSrc="Archer11.png" />
        <UnitImg imgTitle="12级" imgSrc="Archer12.png" />
        <UnitImg imgTitle="13级" imgSrc="Archer13.png" imgHd="Archer13_hd.png" />
        <UnitImg imgTitle="14级" imgSrc="Archer14.png" imgHd="Archer14_hd.png" />
        <UnitImg imgTitle="15级" imgSrc="archer-15.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面远程单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="1" />
    <UnitProperty pKey="移动速度" pValue="3格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1秒/次" />
    <UnitProperty pKey="攻击距离" pValue="3.5格" />
    <UnitProperty pKey="所需训练营等级" pValue="2" />
    <UnitProperty pKey="所需大本等级" pValue="2" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="1,1,3000,Elixir" :isDonationCost="true" />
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

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 升级花费 |  升级时间  |所需实验室等级| 所需大本等级 |
| ---- |  ----   |  ----   |  ----  |   ----  |    ----   |    ----     |     ---     |
|   1  |     8   |     8   |    22  |      \  |       \   |      1      |1<sup id="ref-1" style="scroll-margin-top: 160px"><a href="#fn-1" title="查看脚注">①</a></sup>|
|   2  |    10   |    10   |    26  |    20k  |    0, 1   |      1      |      3      |
|   3  |    13   |    13   |    29  |    80k  |    0, 2   |      3      |      5      |
|   4  |    16   |    16   |    33  |   200k  |    0, 3   |      5      |      7      |
|   5  |    20   |    20   |    40  |   500k  |    0, 8   |      6      |      8      |
|   6  |    22   |    22   |    44  |     1M  |    0,12   |      7      |      9      |
|   7  |    25   |    25   |    48  |   1.5M  |    1      |      8      |     10      |
|   8  |    28   |    28   |    52  |   2.3M  |    1,12   |      9      |     11      |
|   9  |    31   |    31   |    56  |     3M  |    2      |     10      |     12      |
|  10  |    34   |    34   |    60  |   3.8M  |    2,12   |     12      |     14      |
|  11  |    37   |    37   |    64  |   5.5M  |    3,12   |     13      |     15      |
|  12  |    40   |    40   |    68  |     8M  |    4      |     14      |     16      |
|  13  |    43   |    43   |    72  |    11M  |    7      |     15      |     17      |
|  14  |    46   |    46   |    76  |    19M  |    9      |     16      |     18      |
|  15  |    49   |    49   |    80  |    31M  |   14      |     17      |     19      |
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 根据安装包解析的结果，玩家可以在1本把训练营升到2级以解锁弓箭手，但这仅仅是理论上的，实际上新手教程会直接引导玩家升到2本，根本没有在1本升级训练营的机会。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增15级弓箭手；部分旧等级的升级费用和升级时间下调。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>在18本新增14级弓箭手。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>13级弓箭手的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>9、11、12级弓箭手的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/16">
        <TimelineRow>1~3级弓箭手的生命值提升。</TimelineRow>
        <TimelineRow>1~3级弓箭手的每秒伤害值提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2~6、8~12级弓箭手的升级时间减少。</TimelineRow>
        <TimelineRow>2、4~9、11~12级弓箭手的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>17本新增13级弓箭手。</TimelineRow>
        <TimelineRow>2级弓箭手的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>3~7、10~12级弓箭手的升级时间减少。</TimelineRow>
        <TimelineRow>9~12级弓箭手的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，同时在16本新增12级弓箭手。</TimelineRow>
        <TimelineRow>7~11级弓箭手的升级时间减少。</TimelineRow>
        <TimelineRow>10级弓箭手的升级花费降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>9级弓箭手的升级时间减少。</TimelineRow>
        <TimelineRow>9级弓箭手的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增11级弓箭手。</TimelineRow>
        <TimelineRow>7~10级弓箭手的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>2~9级弓箭手的升级费用降低。</TimelineRow>
        <TimelineRow>2~9级弓箭手的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>调整1~2级弓箭手的训练费用。</TimelineRow>
        <TimelineRow>2~9级的弓箭手的升级费用降低。</TimelineRow>
        <TimelineRow>4~8级弓箭手的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/06/22">
        <TimelineRow>12本新增9级弓箭手。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/03/30">
        <TimelineRow>5~8级弓箭手的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>包含大量降低发展成本和提高发展速度的调整，其中5~8级弓箭手的升级时间下调。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
