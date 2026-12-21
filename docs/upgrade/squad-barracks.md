---
title: "小队训练营升级数据 - 部落冲突"
navTitle: "小队训练营"
shownTitle: "小队训练营"
description: "部落冲突（COC）小队训练营升级数据与属性表，涵盖各级生命值、升级花费、升级时间与所需大本等级，助你快速查阅每级解锁的小队。"
flavorText: "小队训练营集结了村庄里训练有素的精锐战斗小队！建造并升级小队训练营，即可解锁更多特色小队，在战斗中为你提供强力支援。"
module: upgrade-home
imgFolder: home_buildings/squad-barracks
wiki: https://clashofclans.fandom.com/wiki/Squad_Barracks
canonical: /upgrade/squad-barracks
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="squad-barracks.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
   <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="squad-barracks-1.webp" />
        <UnitImg imgTitle="2级" imgSrc="squad-barracks-2.webp" />
        <UnitImg imgTitle="3级" imgSrc="squad-barracks-3.webp" />
        <UnitImg imgTitle="4级" imgSrc="squad-barracks-4.webp" />
        <UnitImg imgTitle="5级" imgSrc="squad-barracks-5.webp" />
        <UnitImg imgTitle="6级" imgSrc="squad-barracks-6.webp" />
        <UnitImg imgTitle="7级" imgSrc="squad-barracks-7.webp" />
        <UnitImg imgTitle="8级" imgSrc="squad-barracks-8.webp" />
        <UnitImg imgTitle="9级" imgSrc="squad-barracks-9.webp" />
        <UnitImg imgTitle="10级" imgSrc="squad-barracks-10.webp" />
        <UnitImg imgTitle="11级" imgSrc="squad-barracks-11.webp" />
        <UnitImg imgTitle="12级" imgSrc="squad-barracks-12.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-7, 8-19" />
    <BuildingNumRow title="建筑数量" num="    0,      1" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 8本可建造小队训练营，之后每升一级训练营就开放一种新小队。出战成员沿用玩家的兵种研究等级，尚未解锁的兵种以1级出战。小队只能由自己部署，不能捐赠。到19本后可在[实验室](/upgrade/laboratory)研究小队（需要 17 级实验室），升至 2 级即可获得小队能力。
2. 全部12支小队可在升级数据目录的“科技”分类中查看。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="所需大本等级" pValue="8" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 2,
        "type": "cost",
        "gpClass": "building",
        "icon": "Elixir"
    },
    {
        "column": 3,
        "type": "time",
        "gpClass": "building"
    },
    {
        "column": 4,
        "type": "exp",
        "icon": "Exp"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 生命值 | 升级费用 | 升级时间  | 升级后可<br>获得的经验 | 所需<br>大本等级 | 解锁小队       |
| ---- | ------ | -------- | --------- | ---------------------- | ---------------- | ---------------- |
| 1    | 500    | 1.7M     | 2,0,0,0   |                        | 8                | [野蛮人弓箭手小队](/upgrade/barch-squad) |
| 2    | 560    | 3M       | 3,0,0,0   |                        | 9                | [巨人法师小队](/upgrade/giant-wizard-squad)     |
| 3    | 620    | 3.8M     | 5,0,0,0   |                        | 10               | [炸弹人小队](/upgrade/wall-breaker-squad)       |
| 4    | 680    | 6M       | 6,0,0,0   |                        | 11               | [亡灵小队](/upgrade/minion-squad)         |
| 5    | 740    | 7.5M     | 7,0,0,0   |                        | 12               | [气球兵小队](/upgrade/balloon-squad)       |
| 6    | 800    | 10M      | 7,12,0,0  |                        | 13               | [女巫戈仑小队](/upgrade/golem-witch-squad)     |
| 7    | 860    | 12.5M    | 8,0,0,0   |                        | 14               | [野猪骑士小队](/upgrade/hog-rider-squad)     |
| 8    | 920    | 15M      | 9,12,0,0  |                        | 15               | [掘地矿工小队](/upgrade/miner-squad)     |
| 9    | 980    | 16M      | 10,0,0,0  |                        | 16               | [天使小队](/upgrade/healer-squad)         |
| 10   | 1040   | 20M      | 11,0,0,0  |                        | 17               | [皮卡泰坦小队](/upgrade/pekka-titan-squad)     |
| 11   | 1100   | 26M      | 13,12,0,0 |                        | 18               | [飞龙小队](/upgrade/dragon-squad)         |
| 12   | 1160   | 32M      | 16,0,0,0  |                        | 19               | [飞龙宝宝小队](/upgrade/baby-dragon-squad)     |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>新增小队训练营，共12级，每级解锁一种小队。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>