---
title: "铁匠铺升级数据 - 部落冲突"
navTitle: "铁匠铺"
shownTitle: "铁匠铺"
description: "部落冲突（COC）铁匠铺升级数据与属性表，涵盖各等级生命值、矿石容量、升级费用、升级时间、解锁装备与装备等级上限，助你快速查阅铁匠铺的升级需求。"
flavorText: "把合适的魔法矿石带到这来，升级英雄的装备，让他们变得更加强大！熔炉冒出的烟可用于熏制美味的牛腩，虽然这并不健康。"
module: upgrade-home
imgFolder: home_buildings/0488
wiki: https://clashofclans.fandom.com/wiki/Blacksmith
canonical: /upgrade/blacksmith
officialEquipmentGuide: https://supercell.com/en/games/clashofclans/zh-hans/blog/news/an-all-new-equipment-rarity-is-coming-to-clash-of-clans/
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="blacksmith-11.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1-2级" imgSrc="Blacksmith1.png" />
        <UnitImg imgTitle="3-4级" imgSrc="Blacksmith3.png" />
        <UnitImg imgTitle="5-6级" imgSrc="Blacksmith5.png" />
        <UnitImg imgTitle="7-8级" imgSrc="Blacksmith7.png" />
        <UnitImg imgTitle="9级" imgSrc="Blacksmith9.png" />
        <UnitImg imgTitle="10级" imgSrc="blacksmith-10.webp" />
        <UnitImg imgTitle="11级" imgSrc="blacksmith-11.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-7, 8-19" />
    <BuildingNumRow title="建筑数量" num="    0,      1" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 升级铁匠铺可以使英雄装备升级到更高的等级，并解锁新的装备，同时也可以增加矿石的最大储量。
2. 所谓的矿石指闪亮矿石（蓝矿）、璀璨矿石（紫矿）、星辉矿石（黄矿）这三种资源，这三种资源只在升级装备时使用，其中蓝矿最常见，黄矿最稀缺。
3. 英雄装备可以赋予英雄一定的技能，详情请前往对应的装备页面查看。
4. 升级装备不需要时间，只需花费矿石。
5. 升级装备不占用 [建筑工人](/upgrade/builders-hut)，也不占用 [实验室](/upgrade/laboratory)。
6. 铁匠铺免疫 [雷电法术](/upgrade/lightning-spell) 伤害，理论上属于资源类建筑，但不被 [哥布林](/upgrade/goblin) 优先攻击。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 2,
        "type": "number",
        "icon": "Shiny_Ore",
        "noGoldPass": true
    },
    {
        "column": 3,
        "type": "number",
        "icon": "Glowy_Ore",
        "noGoldPass": true
    },
    {
        "column": 4,
        "type": "number",
        "icon": "Starry_Ore",
        "noGoldPass": true
    },
    {
        "column": 5,
        "type": "cost",
        "gpClass": "building",
        "icon": "Elixir"
    },
    {
        "column": 6,
        "type": "time",
        "gpClass": "building"
    },
    {
        "column": 7,
        "type": "exp",
        "icon": "Exp"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |  生命值 |蓝矿的<br>最大储量|紫矿的<br>最大储量|黄矿的<br>最大储量|  升级费用 | 升级时间 |升级后可<br>获得的经验|所需<br>大本等级| 解锁的装备 |
| ---- |   ---- |        ---      |        ---      |       ---      |    ---   |   ---   |         ---         |      ---      |    ---    |
|   1  |   700  |        10k      |       1000      |       200      |   600k   |   0,12  |                     |        8      |<a href="/upgrade/earthquake-boots">地震金靴</a>|
|   2  |   800  |        15k      |       1500      |       300      |   1.2M   |   1     |                     |        9      |<a href="/upgrade/giant-arrow">巨型箭矢</a>|
|   3  |   900  |        20k      |       2000      |       400      |   2.3M   |   2     |                     |       10      |<a href="/upgrade/vampstache">嗜血胡须</a><br><a href="/upgrade/metal-pants">铁甲短裤</a>|
|   4  |  1000  |        25k      |       2500      |       500      |     3M   |   3     |                     |       11      |<a href="/upgrade/rage-gem">狂暴宝石</a>|
|   5  |  1100  |        30k      |       3000      |       600      |     5M   |   4     |                     |       12      |<a href="/upgrade/healer-puppet">天使木偶</a><br><a href="/upgrade/noble-iron">贵族哑铃</a>|
|   6  |  1200  |        35k      |       3500      |       700      |   6.2M   |   4,12  |                     |       13      |<a href="/upgrade/healing-tome">治疗书卷</a>|
|   7  |  1300  |        40k      |       4000      |       800      |   9.2M   |   5     |                     |       14      |<a href="/upgrade/hog-rider-puppet">野猪骑士木偶</a>|
|   8  |  1400  |        45k      |       4500      |       900      |    10M   |   6     |                     |       15      |<a href="/upgrade/haste-vial">急速药水瓶</a>|
| 9 | 1500 | 50k | 5000 | 1000 | 11M | 7 |  | 16 | <a href="/upgrade/stun-blaster">爆震器</a> |
| 10 | 1600 | 50k | 5000 | 1000 | 17M | 10 |  | 17 | <a href="/upgrade/electro-fangs">雷电獠牙</a> |
| 11 | 1700 | 50k | 5000 | 1000 | 31M | 15,12 |  | 18 | \ |
</UnitTable>

<SmallTitle>英雄装备等级上限</SmallTitle>

18本可将铁匠铺升到11级，把已获得的传奇装备从30级继续升到33级。首件传奇装备[暴雪战斧](/upgrade/blizzard-axe)通过铸造活动获取。

<UnitTable>

| 铁匠铺等级 | 普通装备上限 | 史诗装备上限 | 传奇装备上限 |
| --- | --- | --- | --- |
| 1 | 9 | 12 | 15 |
| 2 | 9 | 12 | 15 |
| 3 | 12 | 15 | 18 |
| 4 | 12 | 15 | 18 |
| 5 | 15 | 18 | 21 |
| 6 | 15 | 18 | 21 |
| 7 | 18 | 21 | 24 |
| 8 | 18 | 24 | 27 |
| 9 | 18 | 27 | 30 |
| 10 | 18 | 27 | 30 |
| 11 | 18 | 27 | 33 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/12/08">
        <TimelineRow>新增11级铁匠铺，18本可升，传奇装备等级上限提高至33级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/11/16">
        <TimelineRow>铁匠铺可被伤害法术击中。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>新增10级铁匠铺。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>6~9级铁匠铺的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>1~6、8~9级铁匠铺的升级时间减少。</TimelineRow>
        <TimelineRow>1~2、5~9级铁匠铺的升级费用降低。</TimelineRow>
        <TimelineRow>5级铁匠铺可以再解锁一个装备：贵族哑铃。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>3级铁匠铺可以再解锁一个装备：铁甲短裤。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">  
        <TimelineRow>8级铁匠铺的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/02/27">
        <TimelineRow>铁匠铺改为使用圣水升级。</TimelineRow>
        <TimelineRow>现在7~8级铁匠铺可以解锁新装备了。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，新建筑：铁匠铺，共设9个等级。其中前6个等级可解锁新装备，后3个等级不解锁任何装备。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>