---
title: "隐秘哥布林（超级哥布林、超哥）升级数据 - 部落冲突"
navTitle: "隐秘哥布林"
shownTitle: "隐秘哥布林（超级哥布林、超哥）"
description: "部落冲突（COC）隐秘哥布林升级数据：涵盖各等级每秒伤害、对资源建筑伤害、生命值与所需大本等级，适合查询隐形披手机制和资源建筑伤害。"
flavorText: "隐秘哥布林身怀绝技，能在部署后隐形一段时间，但是他们获取资源时会弄出巨大的响动，很容易暴露行踪。"
module: upgrade-home
imgFolder: home_tech/0601
wiki: https://clashofclans.fandom.com/wiki/Sneaky_Goblin
canonical: /upgrade/sneaky-goblin
---

- *如想查看该兵种的普通版本，请访问：[哥布林](/upgrade/goblin)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Sneaky_Goblin_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Sneaky_Goblin7.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 隐秘哥布林的技能（隐形披风）：在部署后的5秒内隐身，不会被锁定为攻击目标。
2. 隐秘哥布林不能把援兵引出来，但是可以触发陷阱。触发 [骷髅陷阱](/upgrade/skeleton-trap) 后，骷髅会站在原地，等到隐身效果消失之后才去追击隐秘哥布林。
3. 隐秘哥布林隐身时并非无敌，仅仅是不会被锁定为目标，还是会受到伤害的。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面近战单位" />
    <UnitProperty pKey="攻击偏好" pValue="资源建筑 （2倍伤害）" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="3" />
    <UnitProperty pKey="移动速度" pValue="4格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1秒/次" />
    <UnitProperty pKey="攻击距离" pValue="0.4格" />
    <UnitProperty pKey="最低哥布林等级" pValue="7" />
    <UnitProperty pKey="最低大本等级" pValue="11" />
    <UnitProperty pKey="强化费用" pValue="2.5万黑油" />
    <UnitProperty pKey="强化有效期" pValue="3天" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="2,2,6000,Elixir" :isDonationCost="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable>

| 等级 |  每秒伤害 | 每次伤害 |对资源建筑的<br>每次伤害| 生命值 |所需大本等级|
| ---- |   ----   |   ----  |          ----        |  ---- |    ----   |
| 7 | 155 | 155 | 310 | 270 | 11 |
| 8 | 170 | 170 | 340 | 320 | 12 |
| 9 | 180 | 180 | 360 | 350 | 15 |
| 10 | 190 | 190 | 380 | 380 | 18 |
| 11 | 200 | 200 | 400 | 410 | 19 |
</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本对应的普通兵种新增等级，超级兵属性随之更新。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/04/27">
    <TimelineRow>新增10级隐秘哥布林。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>15本新增9级哥布林，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/06/27">
        <TimelineRow>7~8级隐秘哥布林的每秒伤害降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/12/07">
        <TimelineRow>超级部队的有效时间从7天缩短为3天。</TimelineRow>
        <TimelineRow>所有部队的强化费用统一调整为25,000暗黑重油。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/03/30">
        <TimelineRow>部落冲突新增“超级兵种”玩法，隐秘哥布林是首批推出的超级兵种之一。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>