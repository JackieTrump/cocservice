---
title: "龙骑士升级数据 - 部落冲突"
navTitle: "龙骑士"
shownTitle: "龙骑士"
description: "部落冲突（COC）龙骑士升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅龙骑士的数据。"
flavorText: "这台热衷破坏的飞行机器很乐意，甚至是非常兴奋能够摧毁范围内的任何防御建筑。坐在里面的骷髅兵发誓说他绝不会碰那些控制装置。"
module: upgrade-home
imgFolder: home_tech/000e
wiki: https://clashofclans.fandom.com/wiki/Dragon_Rider
canonical: /upgrade/dragon-rider
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Dragon_Rider_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Dragon_Rider1.png" />
        <UnitImg imgTitle="2级" imgSrc="Dragon_Rider2.png" />
        <UnitImg imgTitle="3级" imgSrc="Dragon_Rider3.png" />
        <UnitImg imgTitle="4级" imgSrc="Dragon_Rider4.png" />
        <UnitImg imgTitle="5级" imgSrc="Dragon_Rider5.png" />
        <UnitImg imgTitle="6级" imgSrc="Dragon_Rider6.png" imgHd="Dragon_Rider6_hd.png" />
        <UnitImg imgTitle="7级" imgSrc="dragon-rider-7.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="空中单位" />
    <UnitProperty pKey="攻击偏好" pValue="防御建筑 （偏好类型1）" :isDefensePreferredTroop="true" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="25" />
    <UnitProperty pKey="移动速度" pValue="2.5格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1.2秒/次" />
    <UnitProperty pKey="攻击距离" pValue="3.5格" />
    <UnitProperty pKey="死亡伤害半径" pValue="2格" />
    <UnitProperty pKey="死亡伤害延时" pValue="0.6秒" />
    <UnitProperty pKey="所需训练营等级" pValue="15" />
    <UnitProperty pKey="所需大本等级" pValue="13" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="13,13,39000,Elixir" :isDonationCost="true" />
</UnitProperties>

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

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |  每秒伤害 | 每次伤害 | 死亡伤害 | 生命值 | 升级花费| 升级时间 |所需实验室<br>等级|所需<br>大本等级|
| ---- |   ----   |   ----  |   ----   |  ---- |   ----  |   ----  |       ----      |     ----      |
| 1 | 340 | 408 | 700 | 4100 | \ | \ | 1 | 13 |
| 2 | 370 | 444 | 800 | 4400 | 7M | 5,12 | 11 | 13 |
| 3 | 400 | 480 | 900 | 4700 | 11M | 7,12 | 12 | 14 |
| 4 | 430 | 516 | 1000 | 5100 | 13.5M | 8,12 | 14 | 16 |
| 5 | 470 | 564 | 1100 | 5600 | 17.5M | 9,12 | 15 | 17 |
| 6 | 490 | 588 | 1200 | 5900 | 21M | 11,12 | 16 | 18 |
| 7 | 510 | 612 | 1300 | 6200 | 28.5M | 12,12 | 17 | 19 |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本新增7级龙骑士。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/07/14">
    <TimelineRow>6级龙骑士生命值由6000降至5900，每秒伤害由510降至490。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/05/26">
    <TimelineRow>6级龙骑士生命值由6200降至6000，每秒伤害由520降至510。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增6级龙骑士。</TimelineRow>
        <TimelineRow>5级龙骑士的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>2~3级龙骑士的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/30">
        <TimelineRow>4~5级龙骑士的生命值增加。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2~4级龙骑士的升级时间减少。</TimelineRow>
        <TimelineRow>4级龙骑士的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>龙骑士的训练时间由4:10改为3:30</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增5级龙骑士。</TimelineRow>
        <TimelineRow>2~4级龙骑士的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，同时在16本新增4级龙骑士。</TimelineRow>
        <TimelineRow>3级龙骑士的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>2级龙骑士的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>2~3级龙骑士的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/05/02">
        <TimelineRow>家乡所有空军的攻击距离减少0.5格（超级飞龙除外，这玩意削了1格）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/01/20">
        <TimelineRow>2~3级龙骑士的生命值减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/09/27">
        <TimelineRow>龙骑士的射程降低0.5格。射程的降低意味着龙骑士需要更加靠近攻击目标才能发起远程攻击。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/06/15">
        <TimelineRow>13本可解锁新兵种：龙骑士。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>