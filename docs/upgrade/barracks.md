---
title: "训练营升级数据 - 部落冲突"
navTitle: "训练营"
shownTitle: "训练营"
description: "部落冲突（COC）训练营升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅训练营的数据。"
flavorText: "在训练营训练部队助您征战。升级训练营可解锁更高级的兵种，助您在史诗般的战斗中赢得胜利。"
module: upgrade-home
imgFolder: home_buildings/0481
wiki: https://clashofclans.fandom.com/wiki/Barracks
canonical: /upgrade/barracks
---

- *如想查看训练黑水兵的训练营，请访问：[暗黑训练营](/upgrade/dark-barracks)。*
- *如想查看夜世界的建筑大师训练营，请访问：[夜世界建筑大师训练营](/upgrade/builder-barracks-bh)。*
- *都城的训练营比较多，这里就不放链接了，如有需求请自行前往相关页面查看。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Barracks19_hd.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup title="训练营" :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Barracks1.png" />
        <UnitImg imgTitle="2级" imgSrc="Barracks2.png" />
        <UnitImg imgTitle="3级" imgSrc="Barracks3.png" />
        <UnitImg imgTitle="4级" imgSrc="Barracks4.png" />
        <UnitImg imgTitle="5级" imgSrc="Barracks5.png" />
        <UnitImg imgTitle="6级" imgSrc="Barracks6.png" />
        <UnitImg imgTitle="7级" imgSrc="Barracks7.png" />
        <UnitImg imgTitle="8级" imgSrc="Barracks8.png" />
        <UnitImg imgTitle="9级" imgSrc="Barracks9.png" />
        <UnitImg imgTitle="10级" imgSrc="Barracks10.png" />
        <UnitImg imgTitle="11级" imgSrc="Barracks11.png" />
        <UnitImg imgTitle="12级" imgSrc="Barracks12.png" />
        <UnitImg imgTitle="13级" imgSrc="Barracks13.png" />
        <UnitImg imgTitle="14级" imgSrc="Barracks14.png" />
        <UnitImg imgTitle="15级" imgSrc="Barracks15.png" />
        <UnitImg imgTitle="16级" imgSrc="Barracks16.png" />
        <UnitImg imgTitle="17级" imgSrc="Barracks17.png" imgHd="Barracks17_hd.png" />
        <UnitImg imgTitle="18级" imgSrc="Barracks18.png" />
        <UnitImg imgTitle="19级" imgSrc="Barracks19.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>建筑数量对照表</SmallTitle>

<BuildingNum>
    <BuildingNumRow title="大本等级" num="1-19" />
    <BuildingNumRow title="建筑数量" num="1" />
</BuildingNum>

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="占地面积" pValue="3×3" />
    <UnitProperty pKey="判定面积" pValue="2×2" :isJudgeSquare="true" />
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

| 等级 |  生命值 | 升级费用 |  升级时间  |升级后可获<br>得的经验| 所需<br>大本等级 | 解锁的兵种 |
| ---- |   ---  |   ----  |     ---    |         ---        |       ---       |    ---    |
|    1 |   100  |    100  |  0, 0, 0,10|                    |         1       |<a href="/upgrade/barbarian">野蛮人</a>|
|    2 |   200  |    500  |  0, 0, 0,15|                    |  1<sup id="ref-1" style="scroll-margin-top: 160px"><a href="#fn-1" title="查看脚注">①</a></sup>  |<a href="/upgrade/archer">弓箭手</a>|
|    3 |   250  |   2500  |  0, 0, 2   |                    |  1<sup><a href="#fn-1" title="查看脚注">①</a></sup>  |<a href="/upgrade/giant">巨人</a>|
|    4 |   300  |   5000  |  0, 0,30   |                    |         2       |<a href="/upgrade/goblin">哥布林</a>|
|    5 |   360  |    20k  |  0, 2      |                    |         3       |<a href="/upgrade/wall-breaker">炸弹人</a>|
|    6 |   420  |   120k  |  0, 4      |                    |         4       |<a href="/upgrade/balloon">气球兵</a>|
|    7 |   500  |   270k  |  0, 6      |                    |         5       |<a href="/upgrade/wizard">法师</a>|
|    8 |   575  |   600k  |  0,12      |                    |         6       |<a href="/upgrade/healer">天使</a>|
|    9 |   650  |     1M  |  1         |                    |         7       |<a href="/upgrade/dragon">飞龙</a>|
|   10 |   730  |   1.4M  |  1,12      |                    |         8       |<a href="/upgrade/pekka">皮卡超人</a>|
|   11 |   810  |   2.6M  |  2         |                    |         9       |<a href="/upgrade/baby-dragon">飞龙宝宝</a>|
|   12 |   900  |   3.7M  |  4         |                    |        10       |<a href="/upgrade/miner">掘地矿工</a>|
|   13 |   980  |     6M  |  5         |                    |        11       |<a href="/upgrade/electro-dragon">雷电飞龙</a>|
|   14 |  1050  |     7M  |  6         |                    |        12       |<a href="/upgrade/yeti">大雪怪</a>|
|   15 |  1150  |     9M  |  7         |                    |        13       |<a href="/upgrade/dragon-rider">龙骑士</a>|
|   16 |  1250  |    11M  |  7,12      |                    |        14       |<a href="/upgrade/electro-titan">雷霆泰坦</a>|
|   17 |  1350  |  12.6M  |  8         |                    |        15       |<a href="/upgrade/root-rider">根蔓骑士</a>|
|   18 |  1450  |    15M  |  9         |                    |        16       |<a href="/upgrade/thrower">巨矛投手</a>|
|   19 |  1520  |    26M  | 14         |                    |        17       |<a href="/upgrade/meteor-golem">陨石戈仑</a>|
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 根据安装包解析的结果，玩家可以在1本把训练营升到3级，但这仅仅是理论上的，实际上新手教程会直接引导玩家升到2本，根本没有在1本升级训练营的机会。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2025/11/17">
        <TimelineRow>17本新增19级训练营。</TimelineRow>    
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>14~18级训练营的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/06/16">
        <TimelineRow>1~8级训练营的生命值减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">  
        <TimelineRow>2~3、5~13、17~18级训练营的升级时间减少。</TimelineRow>
        <TimelineRow>8、13、15、18级训练营的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>2~4级训练营的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在16本新增18级训练营。</TimelineRow>    
        <TimelineRow>5、11~17级训练营的升级时间减少。</TimelineRow>
        <TimelineRow>14、17级训练营的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>16~17级训练营的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在15本新增17级训练营。</TimelineRow>    
        <TimelineRow>15~16级训练营的升级时间减少。</TimelineRow>
        <TimelineRow>9~10级训练营的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">  
        <TimelineRow>14~15级训练营的升级费用和时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在14本新增16级训练营，可解锁新兵种：雷霆泰坦。</TimelineRow>
        <TimelineRow>四个训练营合并为一个，更新后的兵种训练时间等同于更新前四个训练营的训练时间。</TimelineRow>
        <TimelineRow>训练营升级时兵种可继续训练部队，但训练速度减半（训练时间翻倍）。</TimelineRow>
        <TimelineRow>5~15级训练营的升级费用和升级时间增加。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>6~12级训练营的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/06/15">
        <TimelineRow>13本新增15级训练营，新兵种：龙骑士。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>1~2、11~12级训练营的升级费用降低。</TimelineRow>
        <TimelineRow>3、10~13级训练营的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本推出，并在13本新增14级训练营，可解锁新兵种：大雪怪。</TimelineRow>
    </TimelineItem>
        <TimelineItem date="2019/04/02">
        <TimelineRow>2~13级训练营的升级时间减少。</TimelineRow>
        <TimelineRow>9~12级训练营的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>