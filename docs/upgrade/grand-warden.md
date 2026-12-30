---
title: "大守护者（咏王）升级数据 - 部落冲突"
navTitle: "大守护者"
shownTitle: "大守护者（咏王）"
description: "部落冲突（COC）大守护者升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅大守护者的数据。"
flavorText: "大守护者是一位强大的魔法大师，他会用手中的法杖支援进攻部队。他可以跳过城墙或和空中部队一样飞翔，因此可以为任何进攻部队提供帮助。防守时，他将变成一座强大的防御塔。"
module: upgrade-home
imgFolder: home_heroes/0202
wiki: https://clashofclans.fandom.com/wiki/Grand_Warden
canonical: /upgrade/grand-warden
---

- *如想查看守护者学徒，请访问：[守护者学徒](/upgrade/apprentice-warden)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Grand_Warden_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>重要说明</SmallTitle>

1. 无论你使用了地面还是飞行模式，大守护者都可以无视城墙。
    - 防守时，大守护者始终处于地面模式。
2. 2024年11月更新后，大守护者防守时不再变成雕像，而是会和其他英雄一样走动。
3. 如想查看英雄皮肤，请移步这篇文章：[部落冲突英雄皮肤（造型）一览](/p/6540)。
4. 近几年官方对英雄系统进行了多次改动，为了让回归玩家更好适应，我们准备了这篇文章：[目前 coc 的英雄系统是什么样的？](/p/6827)
3. 下方的数据均为不含装备的数据。
4. 英雄在防守时没有装备。

<SmallTitle>大守护者的属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="英雄类型" pValue="地面/空中辅助单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="25" />
    <UnitProperty pKey="移动速度" pValue="2格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1.8秒/次" />
    <UnitProperty pKey="攻击距离" pValue="<span class='cp-property-fn'>7格&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="所需大本等级" pValue="11" />
    <UnitProperty pKey="搜索半径" pValue="<span class='cp-property-fn'>10格&#8288;<sup id='ref-2' style='scroll-margin-top: 160px'><a href='#fn-2' title='查看脚注'>②</a></sup></span>" />
    <UnitProperty pKey="巡逻半径" pValue="<span class='cp-property-fn'>2格&#8288;<sup id='ref-3' style='scroll-margin-top: 160px'><a href='#fn-3' title='查看脚注'>③</a></sup></span>" />
    <UnitProperty pKey="技能持续时间" pValue="与具体装备有关" />
    <UnitProperty pKey="光环半径" pValue="<span class='cp-property-fn'>9格&#8288;<sup id='ref-4' style='scroll-margin-top: 160px'><a href='#fn-4' title='查看脚注'>④</a></sup></span>" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 地面模式为7格，空中模式进攻时约6.6格。注意：6.6这个数据是玩家自行测试得到的，并非官方数据。&#8288;<a href="#ref-1" title="返回升级数据">↩</a><br>
<span id="fn-2" style="scroll-margin-top: 160px">②</span> 如果敌军进入这个范围，英雄会奔向敌军，并进行反击。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> 在没有敌人的情况下，英雄也会走动，而这个走动的范围叫巡逻半径。&#8288;<a href="#ref-3" title="返回升级数据">↩</a><br>
<span id="fn-4" style="scroll-margin-top: 160px">④</span> 这个光环半径是诸多装备的有效范围。&#8288;<a href="#ref-4" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 4,
        "type": "cost",
        "gpClass": "building",
        "icon": "Elixir"
    },
    {
        "column": 5,
        "type": "time",
        "gpClass": "building"
    },
    {
        "column": 6,
        "type": "dailyCost",
        "icon": "Elixir"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |每秒伤害|每次伤害|生命值 |升级费用|升级时间|日均消耗|所需英雄<br>殿堂等级|所需<br>大本等级|
| ---  |  ---  |  ---  |  ---  | ---   |  ---  |   ---  |       ---        |      ---      |
|   1  |   43  |  77.4 |   850 |    1M |  0    |        |         5        |       11      |
|   2  |   44  |  79.2 |   868 |    1M |  0, 2 |        |         5        |       11      |
|   3  |   46  |  82.8 |   886 |  1.1M |  0, 4 |        |         5        |       11      |
|   4  |   48  |  86.4 |   904 |  1.2M |  0, 8 |        |         5        |       11      |
|   5  |   49  |  88.2 |   923 |  1.4M |  0,10 |        |         5        |       11      |
|   6  |   51  |  91.8 |   942 |  1.5M |  0,12 |        |         5        |       11      |
|   7  |   54  |  97.2 |   961 |  1.7M |  0,14 |        |         5        |       11      |
|   8  |   56  | 100.8 |   982 |  1.8M |  0,16 |        |         5        |       11      |
|   9  |   59  | 106.2 |  1003 |    2M |  0,18 |        |         5        |       11      |
|  10  |   61  | 109.8 |  1025 |  2.3M |  0,20 |        |         5        |       11      |
|  11  |   64  | 115.2 |  1048 |  2.7M |  1    |        |         5        |       11      |
|  12  |   66  | 118.8 |  1072 |    3M |  1    |        |         5        |       11      |
|  13  |   70  | 126   |  1097 |  3.4M |  1    |        |         5        |       11      |
|  14  |   73  | 131.4 |  1122 |  3.7M |  1    |        |         5        |       11      |
|  15  |   77  | 138.6 |  1148 |  4.1M |  1    |        |         5        |       11      |
|  16  |   80  | 144   |  1173 |  4.4M |  1    |        |         5        |       11      |
|  17  |   83  | 149.4 |  1199 |  4.8M |  1    |        |         5        |       11      |
|  18  |   87  | 156.6 |  1224 |  5.1M |  1    |        |         5        |       11      |
|  19  |   90  | 162   |  1250 |  5.5M |  1    |        |         5        |       11      |
|  20  |   94  | 169.2 |  1275 |    6M |  1    |        |         5        |       11      |
|  21  |   98  | 176.4 |  1301 |  6.1M |  1    |        |         6        |       12      |
|  22  |  102  | 183.6 |  1327 |  6.2M |  1    |        |         6        |       12      |
|  23  |  106  | 190.8 |  1354 |  6.3M |  1    |        |         6        |       12      |
|  24  |  111  | 199.8 |  1381 |  6.4M |  1    |        |         6        |       12      |
|  25  |  116  | 208.8 |  1409 |  6.5M |  1    |        |         6        |       12      |
|  26  |  121  | 217.8 |  1438 |  6.6M |  1,12 |        |         6        |       12      |
|  27  |  126  | 226.8 |  1467 |  6.7M |  1,12 |        |         6        |       12      |
|  28  |  131  | 235.8 |  1497 |  6.8M |  1,12 |        |         6        |       12      |
|  29  |  137  | 246.6 |  1527 |  6.9M |  1,12 |        |         6        |       12      |
|  30  |  143  | 257.4 |  1558 |    7M |  1,12 |        |         6        |       12      |
|  31  |  149  | 268.2 |  1590 |  7.1M |  2    |        |         6        |       12      |
|  32  |  155  | 279   |  1622 |  7.2M |  2    |        |         6        |       12      |
|  33  |  162  | 291.6 |  1655 |  7.3M |  2    |        |         6        |       12      |
|  34  |  168  | 302.4 |  1688 |  7.4M |  2    |        |         6        |       12      |
|  35  |  175  | 315   |  1722 |  7.5M |  2    |        |         6        |       12      |
|  36  |  183  | 329.4 |  1757 |  7.6M |  2    |        |         6        |       12      |
|  37  |  190  | 342   |  1793 |  7.7M |  2    |        |         6        |       12      |
|  38  |  198  | 356.4 |  1829 |  7.8M |  2    |        |         6        |       12      |
|  39  |  207  | 372.6 |  1867 |  7.9M |  2    |        |         6        |       12      |
|  40  |  215  | 387   |  1904 |    8M |  2    |        |         6        |       12      |
|  41  |  221  | 397.8 |  1921 |  8.3M |  3    |        |         7        |       13      |
|  42  |  226  | 406.8 |  1938 |  8.6M |  3    |        |         7        |       13      |
|  43  |  230  | 414   |  1955 |  8.9M |  3    |        |         7        |       13      |
|  44  |  234  | 421.2 |  1972 |  9.2M |  3    |        |         7        |       13      |
|  45  |  237  | 426.6 |  1989 |  9.5M |  3    |        |         7        |       13      |
|  46  |  241  | 433.8 |  2006 |  9.8M |  3    |        |         7        |       13      |
|  47  |  244  | 439.2 |  2023 | 10.1M |  3    |        |         7        |       13      |
|  48  |  247  | 444.6 |  2040 | 10.4M |  3    |        |         7        |       13      |
|  49  |  251  | 451.8 |  2057 | 10.7M |  3    |        |         7        |       13      |
|  50  |  254  | 457.2 |  2074 |   11M |  3    |        |         7        |       13      |
|  51  |  258  | 464.4 |  2091 | 11.4M |  4    |        |         8        |       14      |
|  52  |  261  | 469.8 |  2108 | 11.8M |  4    |        |         8        |       14      |
|  53  |  264  | 475.2 |  2125 | 12.2M |  4    |        |         8        |       14      |
|  54  |  268  | 482.4 |  2142 | 12.6M |  4    |        |         8        |       14      |
|  55  |  271  | 487.8 |  2159 |   13M |  4    |        |         8        |       14      |
|  56  |  274  | 493.2 |  2176 | 13.4M |  5    |        |         8        |       14      |
|  57  |  276  | 496.8 |  2193 | 13.8M |  5    |        |         8        |       14      |
|  58  |  279  | 502.2 |  2210 | 14.2M |  5    |        |         8        |       14      |
|  59  |  281  | 505.8 |  2227 | 14.6M |  5    |        |         8        |       14      |
|  60  |  284  | 511.2 |  2244 |   15M |  5    |        |         8        |       14      |
|  61  |  286  | 514.8 |  2261 | 15.5M |  6    |        |         9        |       15      |
|  62  |  289  | 520.2 |  2278 |   16M |  6    |        |         9        |       15      |
|  63  |  292  | 525.6 |  2295 | 16.5M |  6    |        |         9        |       15      |
|  64  |  294  | 529.2 |  2312 |   17M |  6    |        |         9        |       15      |
|  65  |  297  | 534.6 |  2329 | 17.5M |  6    |        |         9        |       15      |
|  66  |  299  | 538.2 |  2346 |   18M |  7    |        |        10        |       16      |
|  67  |  302  | 543.6 |  2363 | 18.5M |  7    |        |        10        |       16      |
|  68  |  304  | 547.2 |  2380 |   19M |  7    |        |        10        |       16      |
|  69  |  307  | 552.6 |  2397 | 19.5M |  7    |        |        10        |       16      |
|  70  |  309  | 556.2 |  2414 |   20M |  7    |        |        10        |       16      |
|  71  |  312  | 561.6 |  2431 | 20.5M |  8    |        |        11        |       17      |
|  72  |  315  | 567   |  2448 |   21M |  8    |        |        11        |       17      |
|  73  |  318  | 572.4 |  2465 | 21.5M |  8    |        |        11        |       17      |
|  74  |  321  | 577.8 |  2482 |   22M |  8    |        |        11        |       17      |
|  75  |  324  | 583.2 |  2499 | 22.5M |  8    |        |        11        |       17      |
|  76  |  327  | 588.6 |  2516 |   24M |  8    |        |        12        |       18      |
|  77  |  330  | 594   |  2533 | 25.5M |  8    |        |        12        |       18      |
|  78  |  333  | 599.4 |  2550 |   27M |  8    |        |        12        |       18      |
|  79  |  336  | 604.8 |  2567 | 28.5M |  8    |        |        12        |       18      |
|  80  |  339  | 610.2 |  2584 |   30M |  8    |        |        12        |       18      |
| 81 | 342 | 615.6 | 2601 | 26.5M | 8 | | 12 | 18 |
| 82 | 345 | 621 | 2618 | 27.5M | 8 | | 12 | 18 |
| 83 | 348 | 626.4 | 2635 | 28.5M | 8 | | 12 | 18 |
| 84 | 351 | 631.8 | 2652 | 29M | 8 | | 12 | 18 |
| 85 | 354 | 637.2 | 2669 | 29.5M | 8 | | 12 | 18 |
| 86 | 357 | 642.6 | 2686 | 31M | 8 | | 13 | 19 |
| 87 | 360 | 648 | 2703 | 31.25M | 8 | | 13 | 19 |
| 88 | 363 | 653.4 | 2720 | 31.5M | 8 | | 13 | 19 |
| 89 | 366 | 658.8 | 2737 | 31.75M | 8 | | 13 | 19 |
| 90 | 369 | 664.2 | 2754 | 32M | 8 | | 13 | 19 |
</UnitTable>

<SmallTitle>技能回血数据</SmallTitle>

下表中的生命值恢复量是基础属性，与装备无关。即使没有装备，开技能也会回血。

<Table maxWidth="25rem">

| 大守护者等级 | 开启技能后生命值恢复 |
|     ---     |         ---        |
|    1-4    |          90        |
|    5-9    |          97        |
|   10-14   |         109        |
|   15-19   |         122        |
|   20-24   |         135        |
|   25-29   |         149        |
|   30-34   |         165        |
|   35-39   |         182        |
|   40-44   |         202        |
|   45-49   |         211        |
|   50-54   |         220        |
|   55-59   |         229        |
|   60-64   |         238        |
|   65-69   |         247        |
|   70-74   |         256        |
|   75-79   |         265        |
| 80-84 | 275 |
| 85-89 | 285 |
| 90 | 295 |
</Table>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
        <TimelineRow>19本版本新增86~90级大守护者。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/06/15">
        <TimelineRow>新增81~85级大守护者，降低76~80级的圣水升级费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2026/02/23">
        <TimelineRow>21~25、36~40、46~55级大守护者的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增76~80级大守护者。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>现在14级大本营即可解锁56~60级大守护者。</TimelineRow>
        <TimelineRow>10、26~70级大守护者的升级时间减少。</TimelineRow>
        <TimelineRow>21~64级大守护者的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>取消英雄的恢复时间，现在英雄可以像战宠一样瞬间恢复。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>英雄的升级操作被整合进英雄殿堂，取消王座，同时引入英雄栏位和战旗的概念。</TimelineRow>
        <TimelineRow>英雄不再拥有警戒半径，遇到敌人后头顶不会冒问号，而是直接反击。</TimelineRow>
        <TimelineRow>在17本新增71-75级大守护者。</TimelineRow>
        <TimelineRow>11~60级大守护者的升级时间减少。</TimelineRow>
        <TimelineRow>1级大守护者的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>5~10、12~55级大守护者的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，同时在16本新增66~70级大守护者。</TimelineRow>
        <TimelineRow>所有等级大守护者的每秒伤害和生命值降低。</TimelineRow>
        <TimelineRow>所有等级的升级时间和升级成本降低。</TimelineRow>
        <TimelineRow>废除原来的技能系统，用装备系统代替。</TimelineRow>
        <TimelineRow>现在所有英雄开启技能后都会回血了。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>15本新增61~65级大守护者。</TimelineRow>
        <TimelineRow>大守护者现在不太会跟随野蛮人和弓箭手了。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/05/15">
        <TimelineRow>在重新部署召回的大守护者时，大守护者将重新计算跟随军队。</TimelineRow>
        <TimelineRow>增加雷霆泰坦的「大守护者权重」，让大守护者更有可能跟随他们。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增56~60级大守护者。</TimelineRow>
        <TimelineRow>2~55级大守护者的升级费用减少。</TimelineRow>
        <TimelineRow>6~50级大守护者的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/02/15">
        <TimelineRow>英雄引入额外生命值概念，战斗时先消耗额外生命值再消耗本身的生命值，也就是说你可以连续打两场。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>1~20，22~40级大守护者的升级花费降低。</TimelineRow>
        <TimelineRow>2~15级大守护者的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/29">
        <TimelineRow>降低了大守护者跟随战宠的几率。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>现在英雄可以搭配战宠了。</TimelineRow>
        <TimelineRow>14本推出，并在14本新增51~55级大守护者。</TimelineRow>
        <TimelineRow>修复了其他友军都没攻打城墙的情况下，大守护者会去攻打城墙的问题。</TimelineRow>
        <TimelineRow>如果在大守护者受到伤害的同时激活永恒书卷技能，他可以免疫伤害，不会再出现一个黑雷把血炸空的同时开大的情况了。</TimelineRow>
        <TimelineRow>1~10级大守护者的升级花费降低。</TimelineRow>
        <TimelineRow>2~8级大守护者的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/01/20">
        <TimelineRow>大守护者降低跟随攻城滚木车和攻城飞艇的优先级，以减少他跟随这两种攻城机器冲向敌方大本营并陷入危险的几率。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/12/07">
        <TimelineRow>战斗结束时，如果英雄的技能尚未使用，英雄会自动恢复一部分生命值（数值等于他们使用技能时可恢复的生命值）。这样就缩短了英雄的冷却时间，让他们可以更快投入下一场战斗！</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/10/12">
        <TimelineRow>更新后，英雄会一直处于防御状态，而且在进行防御后会自动恢复为满血状态。“正在防御”和“正在休息”两种模式间的切换功能已被移除。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/06/22">
        <TimelineRow>所有等级大守护者的恢复时间减少。</TimelineRow>
        <TimelineRow>优化了大守护者的机制，现在他在空中模式时能更有效地跟随部队，不会那么容易分心。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/05/20">
        <TimelineRow>调整大守护者的 AI，降低跟随飞龙和皮卡超人的优先级。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/03/30">
        <TimelineRow>调整了大守护者 AI，让他在友军被冻住时反应更合理；如果没有跟随任何友军，他会更频繁地重新选择目标。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本推出，并在13本新增41~50级大守护者。</TimelineRow>
        <TimelineRow>进攻时，如果英雄技能一直没有被手动开启，英雄在即将被击败时会自动开启英雄技能进行自救。该功能可以在“设置>更多设置”中关闭。</TimelineRow>
        <TimelineRow>如果大守护者在攻击城墙，而他附近的友军全部阵亡，系统将强制他更换目标。</TimelineRow>
        <TimelineRow>略微降低大守护者跟随熔岩猎犬的倾向。</TimelineRow>
        <TimelineRow>大守护者攻击时发射的光束将更像是从法杖射出的，而不是腹部。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/06/18">
        <TimelineRow>12本新增31~40级大守护者。</TimelineRow>
        <TimelineRow>为了让英雄可以穿上皮肤，继蛮王和女王之后，本次更新之后大守护者也改成了3D 模型。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
