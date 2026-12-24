---
title: "都城骷髅召唤法术升级数据 - 部落冲突"
navTitle: "骷髅召唤法术"
shownTitle: "骷髅召唤法术"
description: "可怕的魔法让这个法术有了起死回生的魔力！战场上的部队阵亡后，骷髅召唤法术将召唤一定数量的骷髅兵，具体数量取决于阵亡部队的所需空间。如果飞行部队阵亡，则会召唤出飞行骷髅兵。"
module: upgrade-capital
imgFolder: capital_tech/2105
wiki: https://clashofclans.fandom.com/wiki/Graveyard_Spell
canonical: /upgrade/graveyard-spell-capital
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Graveyard_Spell_info.png" :imgAlt="$frontmatter.navTitle"
    description="可怕的魔法让这个法术有了起死回生的魔力！<br>战场上的部队阵亡后，骷髅召唤法术将召唤一定数量的骷髅兵，具体数量取决于阵亡部队的所需空间。如果飞行部队阵亡，则会召唤出飞行骷髅兵。"
    :isSmallImg="true" />

<SmallTitle>重要说明</SmallTitle>

1. 当骷髅公园这个子城的大本营升到2级，系统会自动建造 [骷髅召唤法术工厂](/upgrade/graveyard-spell-factory-capital)，建造完成后即解锁骷髅召唤法术。
2. 骷髅召唤法术可以在部队被打死之后生成骷髅，三个人口折合一个骷髅。攻击部队和防御部队都计入总数，产生的骷髅类型取决于死了的部队是哪种类型，地面部队产生地面骷髅，空中部队产生空中骷髅。
3. 死亡的地面部队和空中部队是分开计算的，比如说你打死了5人口的地面单位和10人口的空中单位，则只会生成1个地面骷髅和3个空中骷髅，一共生成4个骷髅，而不是5个。
4. 计算人口时需使用“防守人口”，而非“配兵人口”，相关数据在对应的兵种页面能看到。
5. 地面的骷髅携带盾牌，可以至少承受两次攻击，类似于家乡的骷髅法术召唤出来的骷髅。此外，空中的骷髅类似于家乡的骷髅陷阱中的对空骷髅，空中的骷髅移动速度更快，并且可以瞄准空中单位。
6. 如果生成的骷髅被障碍物阻挡或者离陆地太远，则骷髅不会生成。未能生成的骷髅也会计入总数，并受上限影响。

<SmallTitle>骷髅召唤法术的属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="作用方式" pValue="将阵亡的兵种转化为骷髅" />
    <UnitProperty pKey="作用半径" pValue="3.2格" />
    <UnitProperty pKey="最短转化间隔" pValue="0.3秒" />
    <UnitProperty pKey="有效时间" pValue="两次进攻" />
    <UnitProperty pKey="占用的法术空间" pValue="2" />
</UnitProperties>

<SmallTitle>骷髅（地面）的属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="攻击目标" pValue="仅地面目标" />
    <UnitProperty pKey="移动速度" pValue="2秒" />
    <UnitProperty pKey="攻击速度" pValue="1秒/次" />
    <UnitProperty pKey="攻击距离" pValue="0.3格" />
    <UnitProperty pKey="每秒伤害" pValue="25" />
    <UnitProperty pKey="每次伤害" pValue="25" />
    <UnitProperty pKey="本体生命值" pValue="30" />
    <UnitProperty pKey="盾牌生命值" pValue="30" />
</UnitProperties>

<SmallTitle>骷髅（空中）的属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="攻击目标" pValue="地面和空中目标" />
    <UnitProperty pKey="移动速度" pValue="1.2秒" />
    <UnitProperty pKey="攻击速度" pValue="0.7秒/次" />
    <UnitProperty pKey="攻击距离" pValue="0.1格" />
    <UnitProperty pKey="每秒伤害" pValue="25" />
    <UnitProperty pKey="每次伤害" pValue="17.5" />
    <UnitProperty pKey="本体生命值" pValue="30" />
</UnitProperties>

<SmallTitle>骷髅召唤法术的升级数据</SmallTitle>

<span id="ref-1" style="scroll-margin-top: 160px"></span>
<UnitTable>

| 等级 |召唤的骷髅上限<sup><a href="#fn-1" title="查看脚注">①</a></sup>|
|  --- |           ---          |
|   1  |            21          |
|   2  |            24          |
|   3  |            27          |
|   4  |            29          |
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 骷髅召唤法术每次进攻都可以召唤这么多骷髅，因此两次进攻最多可召唤的数量就是上述数据乘以2。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2023/09/14">
        <TimelineRow>2~4级骷髅召唤法术召唤的骷髅兵数量从25/29/32减少至24/27/29。</TimelineRow>
        <TimelineRow>将触发陷阱所需的骷髅数量从1个增加到2。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/01/23">
        <TimelineRow>骷髅召唤法术召唤的骷髅兵数量从23/27/31/35减少至21/25/29/32。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/12/21">
        <TimelineRow>骷髅召唤法术生成的骷髅数量从30/33/36/39降低至23/27/31/35。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/12/12">
        <TimelineRow>新法术：骷髅召唤法术。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>