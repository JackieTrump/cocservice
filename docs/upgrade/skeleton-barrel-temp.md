---
title: "骷髅飞桶升级数据 - 部落冲突"
navTitle: "骷髅飞桶"
shownTitle: "骷髅飞桶"
description: "部落冲突（COC）骷髅飞桶升级数据：涵盖各等级伤害、分裂出的骷髅数量、训练费用、生命值与对应大本等级，适合查询活动兵种骷髅飞桶的升级数据。"
flavorText: "鸟儿？飞机？都不是，这是坐在骷髅桶里的哈里、拉里、特里还有几个朋友，他们正飞向最近的建筑！"
module: upgrade-temp
imgFolder: temp_troops/0e04
wiki: https://clashofclans.fandom.com/wiki/Skeleton_Barrel/Home_Village
canonical: /upgrade/skeleton-barrel-temp
---

- *如想查看都城的同名临时兵种，请访问：[都城骷髅飞桶](/upgrade/skeleton-barrel-capital)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Skeleton_Barrel_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Skeleton_Barrel1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="空中单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害半径" pValue="1.2格" />
    <UnitProperty pKey="占据人口" pValue="5" />
    <UnitProperty pKey="移动速度" pValue="1.3格/秒" />
    <UnitProperty pKey="骷髅投放频率" pValue="1秒/次" />
    <UnitProperty pKey="首次投放时机" pValue="到达目标后2.25秒" />
    <UnitProperty pKey="攻击距离" pValue="0.5格" />
    <UnitProperty pKey="所需训练营等级" pValue="6" />
    <UnitProperty pKey="所需大本等级" pValue="4" />
    <UnitProperty pKey="特殊技能" pValue="<span class='cp-property-fn'>见说明&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="训练时间" pValue="30" trainingSystem="legacy" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 部署骷髅飞桶后，它会走向最近的建筑并释放骷髅。如果在死亡前未成功释放骷髅，则在死亡时释放。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 3,
        "type": "trainingCost",
        "icon": "Elixir"
    }
];
</script>

<span id="ref-2" style="scroll-margin-top: 160px"></span>
<span id="ref-3" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

|等级<sup><a href="#fn-2" title="查看脚注">②</a></sup>| 伤害 |分裂出的<br>骷髅数量|训练费用<sup><a href="#fn-3" title="查看脚注">③</a></sup>| 生命值|对应的<br>大本等级|
|       ---      |  --- |       ----       |        ---        |  ---  |      ----      |
|        1       |   96 |         8        |        2500       |  180  |        4       |
|        2       |  144 |         9        |        3000       |  216  |        6       |
|        3       |  216 |        10        |        3500       |  280  |        7       |
|        4       |  324 |        11        |        4000       |  390  |        8       |
|        5       |  486 |        12        |        4500       |  505  |        9       |
|        6       |  594 |        13        |        5000       |  690  |       10       |
|        7       |  708 |        14        |        5500       |  840  |       11       |
|        8       |  768 |        15        |        6000       |  940  |       12       |
</UnitTable>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 升级数据表中的“等级”对应游戏内显示的等级，骷髅飞桶没有1级。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> 2022年6月更新后，训练部队、配置法术、建造攻城机器不需要资源了，而该兵种最后一次推出时训练费用尚未取消。&#8288;<a href="#ref-3" title="返回升级数据">↩</a><br>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2020/10">
        <TimelineRow>该兵种第2次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2018/10">
        <TimelineRow>该兵种第1次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>