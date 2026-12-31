---
title: "圣诞陷阱升级数据 - 部落冲突"
navTitle: "圣诞陷阱"
shownTitle: "圣诞陷阱"
description: "部落冲突（COC）圣诞陷阱数据：涵盖爆炸伤害、所需大本等级与历次活动限时信息，适合查询圣诞节限定陷阱数据。"
flavorText: "给敌人制造一份特别的惊喜。您的慷慨定将获得回报！"
module: upgrade-temp
imgFolder: temp_others/0f01
wiki: https://clashofclans.fandom.com/wiki/Santa_Strike
canonical: /upgrade/santa-strike-temp
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Santa_Strike.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" :isSmallImg="true" />

<SmallTitle>更多图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="未重新布置" imgSrc="Santa_Strike_unarmed.png" />
        <UnitImg imgTitle="炸弹投放图" imgSrc="SantaSleigh_2016-17.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-3, 4-10" />
    <BuildingNumRow title="建筑数量" num="    0,      1" />
</BuildingNum>

<SmallTitle>重要说明</SmallTitle>

1. 该陷阱最后一次推出时部落冲突最高10本，因此建筑数量这里最高就写到10本。
2. 该陷阱最后一次推出时部落冲突还没有黄金令牌功能，为了让大家用起来不那么违和，我们决定让黄金令牌减免设置在本页无效。
3. 圣诞陷阱的作用：当兵种靠近圣诞陷阱时，天上会出现飞行物投放炸弹，并且对触发的兵种造成伤害。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="1×1" />
    <UnitProperty pKey="作用类型" pValue="每个炸弹都是单体伤害" />
    <UnitProperty pKey="作用目标" pValue="仅地面目标" />
    <UnitProperty pKey="空投的炸弹数量" pValue="5" />
    <UnitProperty pKey="触发半径" pValue="1格" />
    <UnitProperty pKey="爆炸伤害" pValue="20" />
    <UnitProperty pKey="建造费用" pValue="1 000" :isUpgradeCost="true" resourceType="Gold" :noGoldPass="true" />
    <UnitProperty pKey="重新布置费用" pValue="<span class='cp-property-fn'>1 000&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" :isUpgradeCost="true" resourceType="Gold" :noGoldPass="true" />
    <UnitProperty pKey="建造时间" pValue="无 （立即完成）" />
    <UnitProperty pKey="新建获得的经验值" pValue="0" />
    <UnitProperty pKey="所需大本等级" pValue="4" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 在2019年2月更新之前，陷阱被触发后， 需要玩家花费金币手动布置。这次更新后，玩家上线后即可自动重新布置陷阱，并且是免费的。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2013/12/05">
        <TimelineRow>该陷阱第2次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2012/12">
        <TimelineRow>该陷阱第1次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>