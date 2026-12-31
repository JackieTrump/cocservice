---
title: "瓦基丽武神升级数据 - 部落冲突"
navTitle: "瓦基丽武神"
shownTitle: "瓦基丽武神"
description: "部落冲突（COC）瓦基丽武神升级数据：涵盖各等级每秒伤害、生命值、升级花费与时间、实验室及大本等级，适合查询瓦基丽武神近战属性和升级成本。"
flavorText: "这位光荣的勇士擅长使用双手斧，她在相邻的建筑物之间跑动，能够通过狂暴旋风将多个敌人或建筑一同粉碎！"
module: upgrade-home
imgFolder: home_tech/0082
wiki: https://clashofclans.fandom.com/wiki/Valkyrie
canonical: /upgrade/valkyrie
---

- *如想查看该兵种的强化版本，请访问：[超级瓦基丽武神](/upgrade/super-valkyrie)。*
- *如想查看作为临时兵种推出的超级强化版本，请访问：[铁臂终结者](/upgrade/the-disarmer-temp)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Valkyrie_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1-2级" imgSrc="Valkyrie1.png" />
        <UnitImg imgTitle="3-4级" imgSrc="Valkyrie3.png" />
        <UnitImg imgTitle="5级" imgSrc="Valkyrie5.png" />
        <UnitImg imgTitle="6-7级" imgSrc="Valkyrie6.png" />
        <UnitImg imgTitle="8级" imgSrc="Valkyrie8.png" />
        <UnitImg imgTitle="9级" imgSrc="Valkyrie9.png" />
        <UnitImg imgTitle="10级" imgSrc="Valkyrie10.png" />
        <UnitImg imgTitle="11级" imgSrc="Valkyrie11.png" />
        <UnitImg imgTitle="12级" imgSrc="valkyrie-12.webp" />
        <UnitImg imgTitle="13级" imgSrc="valkyrie-13.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面近战单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="范围攻击" />
    <UnitProperty pKey="伤害半径" pValue="1格" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="8" />
    <UnitProperty pKey="移动速度" pValue="3格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1.8秒/次" />
    <UnitProperty pKey="攻击距离" pValue="0.5格" />
    <UnitProperty pKey="首次进攻时机" pValue="到达目标后0.8秒" />
    <UnitProperty pKey="所需暗黑训练营等级" pValue="3" />
    <UnitProperty pKey="所需大本等级" pValue="8" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="4,4,180,Dark_Elixir" :isDonationCost="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "gpClass": "research",
        "icon": "Dark_Elixir"
    },
    {
        "column": 5,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |  每秒伤害 | 每次伤害 | 生命值 | 升级花费|  升级时间  |所需实验室等级|所需大本等级|
| ---- |   ----   |   ----  |  ---- |   ----  |    ----   |    ----    |   ----    |
| 1 | 94 | 169.2 | 750 | \ | \ | 1 | 8 |
| 2 | 106 | 190.8 | 850 | 3K | 0,8 | 6 | 8 |
| 3 | 119 | 214.2 | 950 | 5K | 1 | 7 | 9 |
| 4 | 133 | 239.4 | 1050 | 10K | 1,12 | 7 | 9 |
| 5 | 148 | 266.4 | 1300 | 16K | 1,18 | 8 | 10 |
| 6 | 167 | 300.6 | 1500 | 31.5K | 2 | 9 | 11 |
| 7 | 185 | 333 | 1650 | 55K | 2,6 | 10 | 12 |
| 8 | 196 | 352.8 | 1800 | 70K | 2,18 | 11 | 13 |
| 9 | 208 | 374.4 | 2000 | 95K | 4 | 12 | 14 |
| 10 | 223 | 401.4 | 2400 | 110K | 4,12 | 13 | 15 |
| 11 | 238 | 428.4 | 2600 | 140K | 5 | 14 | 16 |
| 12 | 255 | 459 | 2900 | 235K | 9,12 | 15 | 17 |
| 13 | 272 | 489.6 | 3400 | 370K | 10,12 | 17 | 19 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本新增13级。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/04/27">
    <TimelineRow>新增12级瓦基丽武神。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>5~11级瓦基丽武神的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2、4~11级瓦基丽武神的升级时间减少。</TimelineRow>
        <TimelineRow>9级瓦基丽武神的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>瓦基丽武神的训练时间由1:30改为1:10</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>2~11级瓦基丽武神的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/09/09">
        <TimelineRow>11级瓦基丽武神的生命值减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>9~10级瓦基丽武神的升级时间减少。</TimelineRow>
        <TimelineRow>9~10级瓦基丽武神的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/03">
        <TimelineRow>6~8级瓦基丽武神的每秒伤害提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在16本新增11级瓦基丽武神。</TimelineRow>
        <TimelineRow>5~10级瓦基丽武神的升级时间减少。</TimelineRow>
        <TimelineRow>2~5、9级瓦基丽武神的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>15本新增10级瓦基丽武神。</TimelineRow>
        <TimelineRow>7~8级瓦基丽武神的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>5~9级瓦基丽武神的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/06/27">
        <TimelineRow>5~9级瓦基丽武神的生命值增加。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>2~7级瓦基丽武神的升级时间减少。</TimelineRow>
        <TimelineRow>2~6级瓦基丽武神的生命值提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/08/12">
        <TimelineRow>9级瓦基丽武神的生命值从1850提升至1900。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>14本推出，并在14本新增9级瓦基丽武神。</TimelineRow>
        <TimelineRow>2~7级瓦基丽武神的升级费用降低。</TimelineRow>
        <TimelineRow>2~4、7级瓦基丽武神的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/10/12">
        <TimelineRow>2~6级瓦基丽武神的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/03/30">
        <TimelineRow>2~5级瓦基丽武神的升级费用降低。</TimelineRow>
        <TimelineRow>13本新增8级瓦基丽武神。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本开放，7级瓦基丽武神的生命值由1400提高到1450。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/09/11">
        <TimelineRow>7级瓦基丽武神的生命值由1300提高到1400。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>