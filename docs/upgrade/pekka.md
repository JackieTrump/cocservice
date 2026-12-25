---
title: "皮卡超人升级数据 - 部落冲突"
navTitle: "皮卡超人"
shownTitle: "皮卡超人"
description: "皮卡超人是骑士？是武士？还是机器人？只有天知道！皮卡超人的重型盔甲可以抵御强大的攻击。"
module: upgrade-home
imgFolder: home_tech/0009
wiki: https://clashofclans.fandom.com/wiki/P.E.K.K.A
canonical: /upgrade/pekka
---

- *如想查看夜世界的雷霆皮卡（原超级皮卡），请访问：[夜世界雷霆皮卡](/upgrade/power-pekka-bh)。*
- *如想查看都城的雷霆皮卡（原超级皮卡），请访问：[都城雷霆皮卡](/upgrade/power-pekka-capital)。*
- *如想查看作为临时兵种推出的强化版皮卡，请访问：[皮卡凯恩](/upgrade/kane-temp)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="P.E.K.K.A_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="PEKKA1.png" />
        <UnitImg imgTitle="2级" imgSrc="PEKKA2.png" />
        <UnitImg imgTitle="3级" imgSrc="PEKKA3.png" />
        <UnitImg imgTitle="4级" imgSrc="PEKKA4.png" />
        <UnitImg imgTitle="5级" imgSrc="PEKKA5.png" />
        <UnitImg imgTitle="6级" imgSrc="PEKKA6.png" />
        <UnitImg imgTitle="7级" imgSrc="PEKKA7.png" />
        <UnitImg imgTitle="8级" imgSrc="PEKKA8.png" />
        <UnitImg imgTitle="9级" imgSrc="PEKKA9.png" />
        <UnitImg imgTitle="10级" imgSrc="PEKKA10.png" />
        <UnitImg imgTitle="11级" imgSrc="PEKKA11.png" />
        <UnitImg imgTitle="12级" imgSrc="PEKKA12.png" />
        <UnitImg imgTitle="13级" imgSrc="PEKKA13.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面近战单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="25" />
    <UnitProperty pKey="移动速度" pValue="2格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1.8秒/次" />
    <UnitProperty pKey="攻击距离" pValue="0.8格" />
    <UnitProperty pKey="所需训练营等级" pValue="10" />
    <UnitProperty pKey="所需大本等级" pValue="8" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="13,13,39000,Elixir" :isDonationCost="true" />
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

| 等级 |  每秒伤害 | 每次伤害 | 生命值 | 升级花费 |  升级时间  |所需实验室等级|所需大本等级|
| ---- |   ----   |   ----  |  ---- |   ----  |    ----   |    ----     |   ----    |
|   1  |    260   |   468   |  3000 |      \  |       \   |      1      |     8     |
|   2  |    290   |   522   |  3500 |   600k  |    0,12   |      6      |     8     |
|   3  |    320   |   576   |  4000 |   1.3M  |    1      |      6      |     8     |
|   4  |    360   |   648   |  4500 |     2M  |    1,12   |      7      |     9     |
|   5  |    410   |   738   |  5000 |   2.1M  |    1,16   |      8      |    10     |
|   6  |    470   |   846   |  5500 |   2.5M  |    2      |      8      |    10     |
|   7  |    540   |   972   |  5900 |   4.5M  |    3      |      9      |    11     |
|   8  |    610   |  1098   |  6300 |     5M  |    3,12   |     10      |    12     |
|   9  |    680   |  1224   |  6700 |   5.8M  |    4      |     11      |    13     |
|  10  |    750   |  1350   |  7200 |  10.5M  |    5,12   |     13      |    15     |
|  11  |    810   |  1458   |  7700 |    12M  |    7      |     14      |    16     |
|  12  |    870   |  1566   |  8200 |    16M  |   10      |     15      |    17     |
|  13  |    940   |  1692   |  8800 |    28M  |   14,12  |     16      |    18     |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19 本版本新增 14 级。<a href="https://supercell.com/en/games/clashofclans/blog/release-notes/the-clash-of-titans-update-is-rolling-out/" target="_blank" rel="noopener noreferrer">官方公告</a></TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/10/17">
        <TimelineRow>官方预告：皮卡超人伤害提高。 <a href="https://supercell.com/en/games/clashofclans/blog/news/balance-changes-incoming-october-2026/" target="_blank" rel="noopener noreferrer">官方公告</a></TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增13级皮卡超人。</TimelineRow>
        <TimelineRow>12级皮卡超人的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>9~11级皮卡超人的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>5~9、11级皮卡超人的升级时间减少。</TimelineRow>
        <TimelineRow>2~6、8~11级皮卡超人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>17本新增12级皮卡超人。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>4~11级皮卡超人的升级时间减少。</TimelineRow>
        <TimelineRow>2、6~11级皮卡超人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>10级皮卡超人的升级时间减少。</TimelineRow>
        <TimelineRow>10级皮卡超人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，同时在16本新增11级皮卡超人。</TimelineRow>
        <TimelineRow>5~10级皮卡超人的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>15本新增10级皮卡超人。</TimelineRow>
        <TimelineRow>8~9级皮卡超人的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>5~9级皮卡超人的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/06/27">
        <TimelineRow>2~7级皮卡超人的生命值增加。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>2~9级皮卡超人的升级费用降低。</TimelineRow>
        <TimelineRow>2~7级皮卡超人的升级时间减少。</TimelineRow>
        <TimelineRow>1~6级皮卡超人的生命值提升。</TimelineRow>
        <TimelineRow>1~3级皮卡超人的伤害增加。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>2~7级皮卡超人的升级费用降低。</TimelineRow>
        <TimelineRow>2~6级皮卡超人的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/10/12">
        <TimelineRow>13本新增9级皮卡超人。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/03/30">
        <TimelineRow>2~7级皮卡超人的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>8级皮卡超人有新模型。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>2~3、5~7级皮卡超人的升级时间减少。</TimelineRow>
        <TimelineRow>所有等级皮卡超人的训练费用降低。</TimelineRow>
    </TimelineItem>

    <TimelineItem :historyBottom="true" />
</Timeline>