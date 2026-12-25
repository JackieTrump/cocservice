---
title: "飞龙公爵升级数据 - 部落冲突"
navTitle: "飞龙公爵"
shownTitle: "飞龙公爵"
description: "这名坦克型飞行英雄因为情绪管理问题被关了起来，一旦远离友方飞行单位，他就会变得更加愤怒与强大！进入皇室狂暴状态后，他的伤害会提升100、攻击速度提升50%，同时使自身受到的陷阱伤害减半。在防守时，他只能被敌方的对空单位攻击。"
module: upgrade-home
imgFolder: home_heroes/0205
wiki: https://clashofclans.fandom.com/wiki/Dragon_Duke
canonical: /upgrade/dragon-duke
---

- *如想查看飞龙公爵的创作原型，请访问：[飞龙](/upgrade/dragon)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Dragon_Duke_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.description" />

<SmallTitle>重要说明</SmallTitle>

1. 如想查看英雄皮肤，请移步这篇文章：[部落冲突英雄皮肤（造型）一览](/p/6540)。
2. 近几年官方对英雄系统进行了多次改动，为了让回归玩家更好适应，我们准备了这篇文章：[目前 coc 的英雄系统是什么样的？](/p/6827)
3. 下方的数据均为不含装备的数据。
4. 英雄在防守时没有装备。

<SmallTitle>飞龙公爵的属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="英雄类型" pValue="空中单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="25" />
    <UnitProperty pKey="移动速度" pValue="2.5格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1.2秒/次" />
    <UnitProperty pKey="攻击距离" pValue="1.25格" />
    <UnitProperty pKey="所需英雄殿堂等级" pValue="9" />
    <UnitProperty pKey="所需大本等级" pValue="15" />
    <UnitProperty pKey="搜索半径" pValue="<span class='cp-property-fn'>10格&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="巡逻半径" pValue="<span class='cp-property-fn'>3格&#8288;<sup id='ref-2' style='scroll-margin-top: 160px'><a href='#fn-2' title='查看脚注'>②</a></sup></span>" />
    <UnitProperty pKey="落单时伤害提升" pValue="100%" />
    <UnitProperty pKey="落单时攻击速度提升" pValue="50%" />
    <UnitProperty pKey="落单时陷阱伤害减免" pValue="20%" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 如果敌军进入这个范围，英雄会奔向敌军，并进行反击。&#8288;<a href="#ref-1" title="返回升级数据">↩</a><br>
<span id="fn-2" style="scroll-margin-top: 160px">②</span> 在没有敌人的情况下，英雄也会走动，而这个走动的范围叫巡逻半径。&#8288;<a href="#ref-2" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "gpClass": "building",
        "icon": "Dark_Elixir"
    },
    {
        "column": 5,
        "type": "time",
        "gpClass": "building"
    },
    {
        "column": 6,
        "type": "dailyCost",
        "icon": "Dark_Elixir"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |每秒伤害|每次伤害| 生命值 |升级费用|升级时间|日均消耗|所需英雄<br>殿堂等级|所需<br>大本等级|
| ---  |  ---  |  ---  |  ---  |  ---  |  ---   |   ---  |        ---       |      ---      |
|   1  |  304  | 364.8 |  9100 |     0 |  0, 0  |        |         9        |       15      |
|   2  |  308  | 369.6 |  9175 |   50k |  0, 6  |        |         9        |       15      |
|   3  |  312  | 374.4 |  9250 |   60k |  0,12  |        |         9        |       15      |
|   4  |  316  | 379.2 |  9325 |   70k |  1     |        |         9        |       15      |
|   5  |  320  | 384   |  9400 |   80k |  1     |        |         9        |       15      |
|   6  |  324  | 388.8 |  9475 |   90k |  2     |        |         9        |       15      |
|   7  |  328  | 393.6 |  9550 |  100k |  2     |        |         9        |       15      |
|   8  |  332  | 398.4 |  9625 |  110k |  2     |        |         9        |       15      |
|   9  |  336  | 403.2 |  9700 |  120k |  3     |        |         9        |       15      |
|  10  |  340  | 408   |  9775 |  130k |  3     |        |         9        |       15      |
|  11  |  344  | 412.8 |  9850 |  150k |  4     |        |        10        |       16      |
|  12  |  348  | 417.6 |  9925 |  175k |  5     |        |        10        |       16      |
|  13  |  352  | 422.4 | 10000 |  200k |  5     |        |        10        |       16      |
|  14  |  356  | 427.2 | 10075 |  225k |  6     |        |        10        |       16      |
|  15  |  360  | 432   | 10150 |  250k |  6     |        |        10        |       16      |
|  16  |  364  | 436.8 | 10225 |  275k |  7     |        |        11        |       17      |
|  17  |  368  | 441.6 | 10300 |  300k |  7     |        |        11        |       17      |
|  18  |  372  | 446.4 | 10375 |  325k |  8     |        |        11        |       17      |
|  19  |  376  | 451.2 | 10450 |  350k |  8     |        |        11        |       17      |
|  20  |  380  | 456   | 10525 |  375k |  8     |        |        11        |       17      |
|  21  |  384  | 460.8 | 10600 |  400k |  8     |        |        12        |       18      |
|  22  |  388  | 465.6 | 10675 |  420k |  8     |        |        12        |       18      |
|  23  |  392  | 470.4 | 10750 |  440k |  8     |        |        12        |       18      |
|  24  |  396  | 475.2 | 10825 |  460k |  8     |        |        12        |       18      |
|  25  |  400  | 480   | 10900 |  480k |  8     |        |        12        |       18      |
| 26 | 404 | 484.8 | 10975 | 500k | 8 | | 13 | 19 |
| 27 | 408 | 489.6 | 11050 | 505k | 8 | | 13 | 19 |
| 28 | 412 | 494.4 | 11125 | 510k | 8 | | 13 | 19 |
| 29 | 416 | 499.2 | 11200 | 515k | 8 | | 13 | 19 |
| 30 | 420 | 504 | 11275 | 520k | 8 | | 13 | 19 |

</UnitTable>

<SmallTitle>技能回血数据</SmallTitle>

下表中的生命值恢复量是基础属性，与装备无关。即使没有装备，开技能也会回血。

<Table maxWidth="25rem">

| 飞龙公爵等级 | 开启技能后生命值恢复 |
|     ---     |         ---        |
|    1-4    |         3500       |
|    5-9    |         3750       |
|   10-14   |         4000       |
|   15-19   |         4250       |
|   20-24   |         4500       |
| 25-29 | 4750 |
| 30 | 5000 |

</Table>


<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增26~30级飞龙公爵。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/08/31">
        <TimelineRow>修复火箭背包冲刺缺少火焰效果或过早结束、助燃器朝向错误的问题；冲刺途中凤凰临时复活结束时，公爵仍会先完成冲刺再被击败。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/07/14">
        <TimelineRow>陷阱伤害减免从40%降至20%。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/05/26">
        <TimelineRow>陷阱伤害减免从50%降至40%。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/03/01">
        <TimelineRow>飞龙公爵正式推出，15本可解锁。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/27">
        <TimelineRow>公布飞龙公爵的技能机制。 <a href="https://clashofclans.fandom.com/wiki/Dragon_Duke#History" target="_blank" rel="noopener noreferrer">来源</a></TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>飞龙公爵已经添加到游戏中，但需要通过活动获取。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/22">
        <TimelineRow>正式公布飞龙公爵。 <a href="https://clashofclans.fandom.com/wiki/Dragon_Duke#History" target="_blank" rel="noopener noreferrer">来源</a></TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/19">
        <TimelineRow>2 月 19—21 日，官方通过社交媒体和视频预告飞龙公爵。 <a href="https://clashofclans.fandom.com/wiki/Dragon_Duke#History" target="_blank" rel="noopener noreferrer">来源</a></TimelineRow>
    </TimelineItem>

    <TimelineItem :historyBottom="true" />
</Timeline>
