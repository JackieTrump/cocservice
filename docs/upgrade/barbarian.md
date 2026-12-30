---
title: "野蛮人升级数据 - 部落冲突"
navTitle: "野蛮人"
shownTitle: "野蛮人"
description: "部落冲突（COC）野蛮人升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅野蛮人的数据。"
flavorText: "这些无畏的勇士长着引人注目的胡子，凭借一身壮硕的肌肉在敌人的村庄肆虐。训练一队野蛮人，他们将为您出生入死！"
module: upgrade-home
imgFolder: home_tech/0000
wiki: https://clashofclans.fandom.com/wiki/Barbarian
canonical: /upgrade/barbarian
---

- *如想查看该兵种的强化版本，请访问：[超级野蛮人](/upgrade/super-barbarian)。*
- *如想查看以野蛮人为原型的英雄，请访问：[野蛮人之王（蛮王、男王）](/upgrade/barbarian-king)。*
- *如想查看夜世界的狂暴野蛮人，请访问：[夜世界狂暴野蛮人](/upgrade/raged-barbarian-bh)。*
- *如想查看都城的野蛮人（仅作为派生兵种），请访问：[都城野蛮人](/upgrade/barbarian-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Barbarian_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1-2级" imgSrc="Barbarian1.png" />
        <UnitImg imgTitle="3-4级" imgSrc="Barbarian3.png" />
        <UnitImg imgTitle="5级" imgSrc="Barbarian5.png" />
        <UnitImg imgTitle="6级" imgSrc="Barbarian6.png" />
        <UnitImg imgTitle="7级" imgSrc="Barbarian7.png" />
        <UnitImg imgTitle="8级" imgSrc="Barbarian8.png" />
        <UnitImg imgTitle="9级" imgSrc="Barbarian9.png" />
        <UnitImg imgTitle="10级" imgSrc="Barbarian10.png" />
        <UnitImg imgTitle="11级" imgSrc="Barbarian11.png" />
        <UnitImg imgTitle="12级" imgSrc="Barbarian12.png" />
        <UnitImg imgTitle="13级" imgSrc="barbarian-13.webp" />
        <UnitImg imgTitle="14级" imgSrc="barbarian-14.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面近战单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="1" />
    <UnitProperty pKey="移动速度" pValue="2格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1秒/次" />
    <UnitProperty pKey="攻击距离" pValue="0.4格" />
    <UnitProperty pKey="所需训练营等级" pValue="1" />
    <UnitProperty pKey="所需大本等级" pValue="1" />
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

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 升级花费 |  升级时间  |所需实验室等级|所需大本等级|
| ---- |  ----   |  ----   |  ----  |   ----  |    ----   |    ----     |   ----    |
|   1  |     9   |     9   |    45  |      \  |       \   |      1      |     1     |
|   2  |    12   |    12   |    54  |    10k  |   0, 0,30 |      1      |     3     |
|   3  |    15   |    15   |    65  |    50k  |   0, 1    |      3      |     5     |
|   4  |    18   |    18   |    85  |   130k  |   0, 2    |      5      |     7     |
|   5  |    23   |    23   |   105  |   300k  |   0, 4    |      6      |     8     |
|   6  |    26   |    26   |   125  |   800k  |   0, 8    |      7      |     9     |
|   7  |    30   |    30   |   160  |     1M  |   0,12    |      8      |    10     |
|   8  |    34   |    34   |   205  |   1.5M  |   1       |      9      |    11     |
|   9  |    38   |    38   |   230  |   2.5M  |   1,12    |     10      |    12     |
|  10  |    42   |    42   |   250  |   4.3M  |   2       |     12      |    14     |
|  11  |    45   |    45   |   270  |     5M  |   2,12    |     13      |    15     |
|  12  |    48   |    48   |   290  |     6M  |   3       |     14      |    16     |
|  13  |    51   |    51   |   310  |    18M  |   9       |     16      |    18     |
|  14  |    54   |    54   |   330  |    30M  |   13,12   |     17      |    19     |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增14级野蛮人；部分旧等级的升级费用和升级时间下调。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增13级野蛮人；12级野蛮人的升级时间缩短。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>9~12级野蛮人的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/16">
        <TimelineRow>1~3级野蛮人的每秒伤害值提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2~12级野蛮人的升级时间减少。</TimelineRow>
        <TimelineRow>2~9、12级野蛮人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>2级野蛮人的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>3~7、9~12级野蛮人的升级时间减少。</TimelineRow>
        <TimelineRow>9~12级野蛮人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>7~11级野蛮人的升级时间减少。</TimelineRow>
        <TimelineRow>10~11级野蛮人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，同时在16本新增12级野蛮人。</TimelineRow>
        <TimelineRow>7~11级野蛮人的升级时间减少。</TimelineRow>
        <TimelineRow>8~10级野蛮人的升级花费降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>9级野蛮人的升级时间减少。</TimelineRow>
        <TimelineRow>9级野蛮人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增11级野蛮人。</TimelineRow>
        <TimelineRow>7~10级野蛮人的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>2~9级野蛮人的升级费用降低。</TimelineRow>
        <TimelineRow>2~9级野蛮人的升级时间减少。</TimelineRow>
        <TimelineRow>4~7级野蛮人的生命值提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>调整1~2级野蛮人的训练费用。</TimelineRow>
        <TimelineRow>2~9级野蛮人的升级费用降低。</TimelineRow>
        <TimelineRow>3~8级野蛮人的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/03/30">
        <TimelineRow>5~8级野蛮人的升级费用降低。</TimelineRow>
        <TimelineRow>12本新增9级野蛮人。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>包含大量降低发展成本和提高发展速度的调整，其中5~8级野蛮人的升级时间下调。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/02/22">
        <TimelineRow>7~8级野蛮人的生命值提高。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>