---
title: "霸天巨人升级数据 - 部落冲突"
navTitle: "霸天巨人"
shownTitle: "霸天巨人"
description: "部落冲突（COC）霸天巨人升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅霸天巨人的数据。"
flavorText: "霸天巨人的力量堪比十个普通巨人，他能对防御建筑造成巨大的溅射伤害。糟糕！如果他的生命值降至一半，则会进入狂暴状态，速度和力量大幅提升。"
module: upgrade-temp
imgFolder: temp_troops/0e17
wiki: https://clashofclans.fandom.com/wiki/Giant_Giant
canonical: /upgrade/giant-giant-temp
---

- *如想查看普通巨人，请访问：[巨人](/upgrade/giant)。*
- *如想查看巨人的强化版本，请访问：[超级巨人](/upgrade/super-giant)。*
- *如想查看夜世界的巨人拳击手，请访问：[夜世界巨人拳击手](/upgrade/boxer-giant-bh)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Giant_Giant_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Giant_Giant1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 霸天巨人在2025年4月的是敌是友活动中首次作为临时兵种推出，玩家获得100活动门票（任务点数）后即可解锁。
2. 霸天巨人对 [城墙](/upgrade/walls) 有2倍伤害。
3. 当霸天巨人的生命值下降到一半时会进入狂暴状态，狂暴状态下霸天巨人的伤害和移动速度均有提升。狂暴效果持续20秒。
4. [弓箭女皇](/upgrade/archer-queen) 的 [动作人偶](/upgrade/action-figure) 装备召唤的兵种就是霸天巨人，其属性和本页中的霸天巨人相同。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面近战单位" />
    <UnitProperty pKey="攻击偏好" pValue="防御建筑 （偏好类型2）" :isDefensePreferredTroop="true" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害半径" pValue="1.5格" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="50" />
    <UnitProperty pKey="移动速度" pValue="1.65格/秒" />
    <UnitProperty pKey="攻击速度" pValue="2秒/次" />
    <UnitProperty pKey="攻击距离" pValue="1格" />
    <UnitProperty pKey="狂暴状态持续时间" pValue="20秒" />
    <UnitProperty pKey="狂暴状态伤害增加" pValue="50%" />
    <UnitProperty pKey="狂暴状态移动速度增加" pValue="1.5格/秒" />
    <UnitProperty pKey="所需训练营等级" pValue="1" />
    <UnitProperty pKey="所需大本等级" pValue="6" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable>

|       等级     | 每秒伤害 | 每次伤害 |  生命值 |对应的<br>大本等级|
|       ---      |   ---   |   ---   |    ---  |       ---      |
|  1<sup id="ref-1" style="scroll-margin-top: 160px"><a href="#fn-1" title="查看脚注">①</a></sup> |   110   |   220   |    800  |        3       |
|  2<sup><a href="#fn-1" title="查看脚注">①</a></sup> |   140   |   280   |   1600  |        4       |
|  3<sup><a href="#fn-1" title="查看脚注">①</a></sup> |   165   |   330   |   2400  |        5       |
|        4       |   190   |   380   |   3200  |        6       |
|        5       |   240   |   480   |   4800  |        7       |
|        6       |   310   |   620   |   7000  |        8       |
|        7       |   430   |   860   |   9000  |        9       |
|        8       |   550   |  1100   |  12500  |       10       |
|        9       |   620   |  1240   |  15000  |       11       |
|       10       |   700   |  1400   |  18500  |       12       |
| 11<sup id="ref-2" style="scroll-margin-top: 160px"><a href="#fn-2" title="查看脚注">②</a></sup> |   780   |  1560   |  20000  |       13       |
| 12<sup><a href="#fn-2" title="查看脚注">②</a></sup> |   820   |  1640   |  21000  |       14       |
| 13<sup><a href="#fn-2" title="查看脚注">②</a></sup> |   860   |  1720   |  22000  |       15       |
| 14<sup><a href="#fn-2" title="查看脚注">②</a></sup> |   920   |  1840   |  23500  |       16       |
| 15<sup><a href="#fn-2" title="查看脚注">②</a></sup> |   980   |  1960   |  25000  |       17       |
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 1 - 3级的霸天巨人不能直接训练，需要在活动期间摧毁对手的兵营或者使用弓箭女皇的动作人偶装备才能获得。&#8288;<a href="#ref-1" title="返回升级数据">↩</a><br>
<span id="fn-2" style="scroll-margin-top: 160px">②</span> 11-15级霸天巨人只能在活动期间训练。&#8288;<a href="#ref-2" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/09/09">
        <TimelineRow>该兵种第3次推出，有效期至2026/09/22。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/01/28">
        <TimelineRow>该兵种第2次推出，有效期至2026/02/02。</TimelineRow>
        <TimelineRow>与上次推出时相比，大守护者对霸天巨人的跟随权重降低，天鹰火炮对霸天巨人的攻击权重降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/04/14">
        <TimelineRow>14~15级霸天巨人的每秒伤害和生命值降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/04/08">
        <TimelineRow>该兵种第1次推出，有效期至2025/04/29。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>