---
title: "守卫神殿升级数据 - 部落冲突"
navTitle: "守卫神殿"
shownTitle: "守卫神殿"
description: "部落冲突（COC）守卫神殿升级数据：包含建筑生命值、建造费用、建造时间、守卫升级与防守驻守机制、占地面积及所需大本营等级等详细属性。"
flavorText: "您的大本营装不下陨石装饰了？升至19本后，守卫将拥有自己的专属居所！您可以在这里升级守卫，并选择由哪个守卫来参与防守。"
module: upgrade-home
imgFolder: home_buildings/guardian-shrine
goldPass: false
wiki: https://clashofclans.fandom.com/wiki/Guardian_Shrine
canonical: /upgrade/guardian-shrine
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="guardian-shrine.webp" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="guardian-shrine.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-18, 19"/>
    <BuildingNumRow title="建筑数量" num="0,    1" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 19级大本营解锁守卫神殿后，原本附属于大本营的「守卫菜单」和防守巡逻点全部迁入此建筑。玩家可在守卫神殿中花费资源升级守卫，并选择其中一位守卫，如：[远袭者](/upgrade/longshot)、[粉碎者](/upgrade/smasher) 或[滚木手](/upgrade/logger)参与防守，同一时间仅能派出一名守卫出战。
2. 在守卫神殿中选定的防守守卫将默认同步应用到你的所有阵型布局中；与英雄旗帜不同，守卫神殿是一座拥有2000点生命值的独立建筑，可自由摆放在村庄任意位置。
3. 当守卫正在升级时，其无法在常规联机模式中参与防守，但在排位战、部落战、部落对战联赛和友谊战中仍会按升级前的等级正常出战防守。

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 生命值 | 升级费用 | 升级时间 | 所需<br>大本等级 |
| ---- |------ | -------- | -------- | ---------------|
| \    |  2000   | \     | \       | 19             |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19级大本营「泰坦大战」更新上线，全新功能建筑守卫神殿推出，大本营守卫的升级与防守部署功能迁入此建筑。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
