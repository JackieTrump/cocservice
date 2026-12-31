---
title: "巨矛投手（粉胖）升级数据 - 部落冲突"
navTitle: "巨矛投手"
shownTitle: "巨矛投手（粉胖）"
description: "部落冲突（COC）巨矛投手升级数据：涵盖各等级每秒伤害、每次伤害、生命值、升级花费与实验室及大本等级，适合查询巨矛投手的远程攻击属性和升级成本。"
flavorText: "这位力大无穷的投手目标明确，志在必得！他会从远处向敌人和防御建筑投掷威力十足的长矛。他哪来那么大力气？秘诀就在于他那浓密的胡须！"
module: upgrade-home
imgFolder: home_tech/0011
wiki: https://clashofclans.fandom.com/wiki/Thrower
canonical: /upgrade/thrower
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Thrower_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Thrower1.png" />
        <UnitImg imgTitle="2级" imgSrc="Thrower2.png" />
        <UnitImg imgTitle="3级" imgSrc="Thrower3.png" />
        <UnitImg imgTitle="4级" imgSrc="Thrower4.png" />
        <UnitImg imgTitle="5级" imgSrc="thrower-5.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面远程单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="16" />
    <UnitProperty pKey="移动速度" pValue="2.25格/秒" />
    <UnitProperty pKey="攻击速度" pValue="2.5秒/次" />
    <UnitProperty pKey="攻击距离" pValue="6格" />
    <UnitProperty pKey="所需训练营等级" pValue="18" />
    <UnitProperty pKey="所需大本等级" pValue="16" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="8,8,24000,Elixir" :isDonationCost="true" />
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

| 等级 |  每秒伤害 | 每次伤害 | 生命值 | 升级花费|  升级时间  |所需实验室等级|所需大本等级|
| ---- |   ----   |   ---   |  ---- |    ---  |     ---   |     ---     |   ----    |
| 1 | 190 | 475 | 2200 | \ | \ | 1 | 16 |
| 2 | 210 | 525 | 2350 | 15.5M | 9 | 14 | 16 |
| 3 | 220 | 550 | 2500 | 16M | 9,12 | 15 | 17 |
| 4 | 230 | 575 | 2650 | 20.5M | 11,12 | 16 | 18 |
| 5 | 240 | 600 | 2800 | 29.5M | 13 | 17 | 19 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本新增5级。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/09/22">
    <TimelineRow>移动速度从18降至16；3、4级生命值分别从2,600、2,800降至2,500、2,650，伤害分别从230、240降至220、230。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>4级巨矛投手的每秒伤害和生命值减少（回滚到2026/01平衡性调整的数据）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/28">
        <TimelineRow>所有等级巨矛投手的生命值提升。</TimelineRow>
        <TimelineRow>2~4级巨矛投手的伤害提升。</TimelineRow>
        <TimelineRow>巨矛投手的移动速度由2格/秒 提升到2.25格/秒。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增4级巨矛投手。</TimelineRow>
        <TimelineRow>2~3级巨矛投手的升级时间和升级费用减少。</TimelineRow>
        <TimelineRow>3级巨矛投手的生命值和每秒伤害增加。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/30">
        <TimelineRow>所有等级巨矛投手的生命值增加。</TimelineRow>
        <TimelineRow>所有等级巨矛投手的每秒伤害提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>巨矛投手的训练时间由3:10改为2:20</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在16本新增巨矛投手，共推出3个等级。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>