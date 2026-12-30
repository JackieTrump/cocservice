---
title: "攻城烈焰车（投石车）升级数据 - 部落冲突"
navTitle: "攻城烈焰车"
shownTitle: "攻城烈焰车（投石车）"
description: "部落冲突（COC）攻城烈焰车升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅攻城烈焰车的数据。"
flavorText: "这架可爱的攻城机器能投掷出多个烈焰精灵，不仅会给敌方村庄造成重击，还会留下一片持续燃烧的区域。攻城烈焰车的攻击范围很远，足以让自己在攻击时远离危险，但要小心攻击范围更远的防御建筑和陷阱！法术对攻城烈焰车无效。"
module: upgrade-home
imgFolder: home_tech/0245
wiki: https://clashofclans.fandom.com/wiki/Flame_Flinger
canonical: /upgrade/flame-flinger
---

- *玩家所说的投石车指的是攻城烈焰车，而不是投石炮，投石炮的数据请参考：[投石炮](/upgrade/scattershot)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Flame_Flinger.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Flame_Flinger1.png" />
        <UnitImg imgTitle="2级" imgSrc="Flame_Flinger2.png" />
        <UnitImg imgTitle="3级" imgSrc="Flame_Flinger3.png" />
        <UnitImg imgTitle="4级" imgSrc="Flame_Flinger4.png" />
        <UnitImg imgTitle="5级" imgSrc="Flame_Flinger5.png" />
        <UnitImg imgTitle="6级" imgSrc="flame-flinger-6.webp" />
    </UnitImgGroup>
    </Panel>


<SmallTitle>重要说明</SmallTitle>

1. 如果你不了解攻城机器的基础设定，请阅读这篇文章：[浅谈攻城机器的一些基础设定](/p/6912)。
2. 攻城烈焰车部署后会投掷烈焰精灵，对敌方建筑造成持续伤害。
3. 攻城烈焰车的伤害机制比较复杂，我们只能得出定性结论，具体伤害无法计算。目前已经确定的是，攻城烈焰车有3种伤害：直接高额伤害、直接溅射伤害、后续持续伤害。由于这几种伤害的大小不一样，伤害范围也不是完全重叠，所以实战中烈焰范围内的建筑可能不是同时被摧毁的。
4. 烈焰精灵命中目标后的那一下攻击对墙有8倍伤害，但烈焰精灵的灼烧效果对 [城墙](/upgrade/walls) 没有额外伤害。
5. 攻城烈焰车部署后不能移动，即使没有受到伤害也会自动掉血。[大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备无法阻止它自动掉血。
6. 当攻城烈焰车的血量清零时，攻城烈焰车就会自动解体并释放部落城堡内的部队。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="攻击方式" pValue="寻找防御建筑攻击" />
    <UnitProperty pKey="攻击偏好" pValue="防御建筑 （偏好类型1）" :isDefensePreferredTroop="true" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="30" />
    <UnitProperty pKey="攻击距离" pValue="11格" />
    <UnitProperty pKey="攻击速度" pValue="<span class='cp-property-fn'>约5.4秒/次&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="首次进攻时机" pValue="<span class='cp-property-fn'>到达目标后4.5秒&#8288;<sup id='ref-2' style='scroll-margin-top: 160px'><a href='#fn-2' title='查看脚注'>②</a></sup></span>" />
    <UnitProperty pKey="移动速度" pValue="0.8格/秒" />
    <UnitProperty pKey="掉血速度" pValue="<span class='cp-property-fn'>每秒17血&#8288;<sup id='ref-3' style='scroll-margin-top: 160px'><a href='#fn-3' title='查看脚注'>③</a></sup></span>" />
    <UnitProperty pKey="投掷物伤害半径" pValue="1格" />
    <UnitProperty pKey="熔岩半径" pValue="2.5格" />
    <UnitProperty pKey="熔岩持续时间" pValue="30秒" />
    <UnitProperty pKey="所需攻城机器工坊等级" pValue="6" />
    <UnitProperty pKey="所需大本等级" pValue="14" />
    <UnitProperty pKey="建造时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="15,15,45000,Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 目前的公开资料显示攻城烈焰车的攻速是5秒每次，但根据我们的测试，攻城烈焰车的实际攻速约为5.4秒每次。&#8288;<a href="#ref-1" title="返回升级数据">↩</a><br>
<span id="fn-2" style="scroll-margin-top: 160px">②</span> 这是我们团队内部的测试值，仅供参考。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> 这是烈焰车不受到伤害时的掉血速度。&#8288;<a href="#ref-3" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 6,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 7,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<span id="ref-4" style="scroll-margin-top: 160px"></span>
<span id="ref-5" style="scroll-margin-top: 160px"></span>
<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 | 每秒伤害 | 每次伤害 | <span class="cp-th-wrap-footnote"></span>熔岩的<sup><a href="#fn-4" title="查看脚注">④</a></sup><br>最大伤害| <span class="cp-th-wrap-footnote"></span>最大<sup><a href="#fn-5" title="查看脚注">⑤</a></sup><br>存活时间| 生命值 | 升级花费|  升级时间  |所需<br>实验室等级|所需<br>大本等级|
| ---- |   ----  |   ----  |             ----            |            ----           |  ----  |   ---  |    ---    |       ----      |      ----     |
|   1  |   124   |   675   |              80             |          100.00秒        |  1700  |    \   |     \     |         1       |       14      |
|   2  |   137   |   750   |              95             |          105.88秒        |  1800  |  5.5M  |     3     |        10       |       14      |
|   3  |   151   |   825   |             105             |          111.76秒        |  1900  |    8M  |     4     |        10       |       14      |
|   4  |   165   |   900   |             120             |          117.64秒        |  2000  |   10M  |     7     |        11       |       14      |
|   5  |   179   |   975   |             130             |          123.52秒        |  2100  |   18M  |    12     |        14       |       16      |
| 6 | 210 | 375 | 145 | 129.41秒 | 2200 | 31M | 15 | 17 | 19 |

</UnitTable>

<span id="fn-4" style="scroll-margin-top: 160px">④</span> 攻城烈焰车发射出的熔岩伤害类似于 [毒药法术](/upgrade/poison-spell)，也就是前期伤害低，兵种或建筑待在熔岩里的时间越长瞬时伤害越高。&#8288;<a href="#ref-4" title="返回升级数据">↩</a><br>
<span id="fn-5" style="scroll-margin-top: 160px">⑤</span> 攻城烈焰车和 [攻城训练营](/upgrade/siege-barracks) 及 [滚木车](/upgrade/log-launcher) 一样会自己掉血，这个最大存活时间指的是未受到伤害时的存活时间。同样，[大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备无法阻止烈焰车自身掉血。&#8288;<a href="#ref-5" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增6级攻城烈焰车。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/04/27">
        <TimelineRow>攻城机器开始受到小火灵留下的火焰伤害；不再受到14~16本大本营毒药、生命宝石效果及守护者学徒光环的影响。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>攻城机器的建造时间被取消。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>2~5级攻城烈焰车的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>2~4级攻城烈焰车的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/04/17">
        <TimelineRow>在16本新增5级攻城烈焰车。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>2~4级攻城烈焰车的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>2~4级攻城烈焰车的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/06/27">
        <TimelineRow>攻城烈焰车击中目标后燃烧伤害的范围缩小。</TimelineRow>
        <TimelineRow>击中后燃烧伤害的持续时间从20秒延长至30秒。</TimelineRow>
        <TimelineRow>所有等级攻城烈焰车的每秒燃烧伤害降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/02/15">
        <TimelineRow>攻击效果将从原本一次投掷3个烈焰精灵组成的单一炮弹调整为投掷3个单独的烈焰精灵。</TimelineRow>
        <TimelineRow>各等级攻城烈焰车的每次攻击伤害值从675/725/775/825提升至675/750/825/900。</TimelineRow>
        <TimelineRow>间接攻击造成的溅射伤害降低。</TimelineRow>
        <TimelineRow>各等级攻城烈焰车的燃烧最高每秒伤害值从180/200/220/240降低至120/140/160/180。</TimelineRow>
        <TimelineRow>燃烧伤害递增的速度大幅增加。</TimelineRow>
        <TimelineRow>燃烧持续时间略微缩短。</TimelineRow>
        <TimelineRow>攻城烈焰车 AI 优化，变得更加稳定。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>14本可解锁新攻城机器：攻城烈焰车。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>