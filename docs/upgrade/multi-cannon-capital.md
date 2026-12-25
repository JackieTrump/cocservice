---
title: "都城多管加农炮升级数据 - 部落冲突"
navTitle: "多管加农炮"
shownTitle: "多管加农炮"
description: "部落冲突（COC）部落都城多管加农炮升级数据：包含各等级每秒伤害、每次伤害、生命值、升级费用、摧毁奖励、占地与判定面积及各子城建筑数量上限。"
flavorText: "拥有多根炮管的加农炮！"
module: upgrade-capital
imgFolder: capital_buildings/2204
wiki: https://clashofclans.fandom.com/wiki/Multi_Cannon
canonical: /upgrade/multi-cannon-capital
---

- *如想查看家乡改装后的加农炮，请访问该页面后切换为“连发模式”：[加农炮](/upgrade/cannon)。*
- *如想查看夜世界的加农炮，请访问：[夜世界双管加农炮](/upgrade/cannon-bh)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Multi_Cannon5.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="废墟" imgSrc="Multi_Cannon_Ruin.png" />
        <UnitImg imgTitle="1级" imgSrc="Multi_Cannon1.png" />
        <UnitImg imgTitle="2级" imgSrc="Multi_Cannon2.png" />
        <UnitImg imgTitle="3级" imgSrc="Multi_Cannon3.png" />
        <UnitImg imgTitle="4级" imgSrc="Multi_Cannon4.png" />
        <UnitImg imgTitle="5级" imgSrc="Multi_Cannon5.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>都城大本营的建筑数量</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1, 2, 3-10" />
    <BuildingNumRow title="建筑数量" num="0, 1,      2" />
</BuildingNum>

<SmallTitle>各子城的建筑数量</SmallTitle>

<DistrictTable>

|             |   1   |   2   |   3   |   4   |   5   |
|     ---     |  ---  |  ---  |  ---  |  ---  |  ---  |
|  野蛮人兵营  |   2   |   2   |   2   |   5   |   6   |
|   法师山谷   |   1   |   2   |   2   |   2   |   2   |
|   气球环礁   |   2   |   2   |   2   |   2   |   2  |
| 建筑工人工坊 |   2   |   3   |   4   |   4   |   4   |
|   戈仑石场   |   1   |   2   |   3   |   3   |   3   |
|   骷髅公园   |   3   |   4   |   4   |   5   |   \   |
|  哥布林矿井  |   2   |   2   |   2   |   2   |   \   |

</DistrictTable>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="2×2" />
    <UnitProperty pKey="判定面积" pValue="1×1" :isJudgeSquare="true" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="射程" pValue="6格" />
    <UnitProperty pKey="攻速" pValue="<span class='cp-property-fn'>2.88秒/轮&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 多管加农炮的攻击节奏是0.16秒一发，8发后休息1.6秒。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "icon": "Gold3",
        "noGoldPass": true
    },
    {
        "column": 5,
        "type": "number",
        "icon": "Gold3",
        "noGoldPass": true
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 升级费用 | 摧毁奖励 |所需都城<br>大本等级|所需子城<br>大本等级|
| ---- |   ---   |   ---   |   ---  |   ---   |   ---   |        ---        |        ---       |
|   1  |   222   |    80   |  1800  |    4k   |   140   |         2         |         1        |
|   2  |   250   |    90   |  2050  |    8k   |   150   |         3         |         2        |
|   3  |   277   |   100   |  2300  |   16k   |   160   |         5         |         3        |
|   4  |   305   |   110   |  2550  |   27k   |   170   |         7         |         4        |
|   5  |   333   |   120   |  2800  |   45k   |   180   |         9         |         5        |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2022/05/02">
        <TimelineRow>多管加农炮随着部落都城玩法一同推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>