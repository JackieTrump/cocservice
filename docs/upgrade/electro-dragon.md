---
title: "雷电飞龙升级数据 - 部落冲突"
navTitle: "雷电飞龙"
shownTitle: "雷电飞龙"
description: "部落冲突（COC）雷电飞龙升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅雷电飞龙的数据。"
flavorText: "雷电飞龙拥有钢铁般坚硬的鳞片，还能从高空中喷吐雷电。它最喜欢从空中对敌方实施毁灭性打击。被消灭时，雷电飞龙还会释放雷电再次劈向敌方！"
module: upgrade-home
imgFolder: home_tech/000c
wiki: https://clashofclans.fandom.com/wiki/Electro_Dragon
canonical: /upgrade/electro-dragon
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Electro_Dragon_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1-3级" imgSrc="Electro_Dragon1.png" />
        <UnitImg imgTitle="4级" imgSrc="Electro_Dragon4.png" />
        <UnitImg imgTitle="5级" imgSrc="Electro_Dragon5.png" />
        <UnitImg imgTitle="6级" imgSrc="Electro_Dragon6.png" />
        <UnitImg imgTitle="7级" imgSrc="Electro_Dragon7.png" />
        <UnitImg imgTitle="8级" imgSrc="Electro_Dragon8.png" />
        <UnitImg imgTitle="9级" imgSrc="Electro_Dragon9.png" imgHd="Electro_Dragon9.png" />
        <UnitImg imgTitle="10级" imgSrc="electro-dragon-10.webp" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 雷电飞龙会对3格以内 （不含3格） 的兵种或建筑造成连锁伤害，闪电的下次连锁伤害为上次的80%，伤害比例为100%、80%、64%、51.2%、41%，连锁延迟为0.128秒。
2. 雷电飞龙死亡后会对附近目标造成6次闪电伤害。
3. 雷电飞龙死亡后，正在连锁的雷电会消失。
4. 雷龙背后的背鳍是蓄能标志，共5个。当第4个亮起的时候已经蓄能完毕，就算部队或英雄隐身也会被打到，第5个亮起只是攻击时顺带的动画。

<Pic src="/upgrade/description/Electro_Dragon_Example.jpg" caption="雷电飞龙背鳍示意图" maxWidth="25rem" :lazyLoading="false" width="443" height="260" />

5. 雷龙的闪电优先连锁最近目标，距离一样时优先弹射至生命值最高的目标，生命值一样时按照建筑内部 ID 以及建造先后顺序判断。注意：这里的“生命值”指的是建筑满血时的生命值，就算残血也按满血算。详见：[揭秘-雷电飞龙闪电链传递规律](/p/2032)。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="空中单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="链式伤害" />
    <UnitProperty pKey="连锁距离" pValue="3格以内" />
    <UnitProperty pKey="最大目标数量" pValue="5 （含初始目标）" />
    <UnitProperty pKey="连锁延迟" pValue="0.128秒" />
    <UnitProperty pKey="连锁衰减" pValue="20% （逐级递减）" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="30" />
    <UnitProperty pKey="移动速度" pValue="1.6格/秒" />
    <UnitProperty pKey="攻击速度" pValue="3.5秒/次" />
    <UnitProperty pKey="攻击距离" pValue="2.5格" />
    <UnitProperty pKey="所需训练营等级" pValue="13" />
    <UnitProperty pKey="所需大本等级" pValue="11" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="15,15,45000,Elixir" :isDonationCost="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 5,
        "type": "cost",
        "gpClass": "research",
        "icon": "Elixir"
    },
    {
        "column": 6,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |  每秒伤害 | 每次伤害 |死亡后闪电伤害| 生命值 | 升级花费|  升级时间  |所需实验室等级|所需大本等级|
| ---- |   ----   |   ----  |     ----    |  ---- |   ----  |    ----   |    ----     |   ----    |
| 1 | 260 | 910 | 65×6 | 3400 | \ | \ | 1 | 11 |
| 2 | 290 | 1015 | 75×6 | 3900 | 6M | 4 | 9 | 11 |
| 3 | 320 | 1120 | 85×6 | 4400 | 7M | 4,12 | 10 | 12 |
| 4 | 350 | 1225 | 95×6 | 4700 | 9M | 7 | 11 | 13 |
| 5 | 380 | 1330 | 105×6 | 5000 | 10.5M | 7,12 | 12 | 14 |
| 6 | 410 | 1435 | 115×6 | 5400 | 13M | 8 | 13 | 15 |
| 7 | 440 | 1540 | 125×6 | 5700 | 15M | 8,12 | 14 | 16 |
| 8 | 475 | 1662.5 | 135×6 | 6400 | 18M | 9 | 15 | 17 |
| 9 | 510 | 1785 | 145×6 | 6900 | 22.5M | 12 | 16 | 18 |
| 10 | 545 | 1907.5 | 155×6 | 8000 | 29.5M | 13 | 17 | 19 |

</UnitTable>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本新增10级雷电飞龙。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/07/14">
    <TimelineRow>8级雷电飞龙生命值由6200增至6400，每秒伤害由460增至475；9级生命值由6700增至6900，每秒伤害由500增至510。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/01/12">
        <TimelineRow>1~9级雷电飞龙的每秒伤害和生命值增加。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增9级雷电飞龙。</TimelineRow>
        <TimelineRow>8级雷电飞龙的升级时间和升级费用减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/10/06">
        <TimelineRow>2、3、6、7级雷电飞龙的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>2、4~7级雷电飞龙的升级时间减少。</TimelineRow>
        <TimelineRow>2、6~7级雷电飞龙的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/02/10">
        <TimelineRow>雷电飞龙的训练时间由6:00改为4:20</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增8级雷电飞龙。</TimelineRow>
        <TimelineRow>5~7级雷电飞龙的升级时间减少。</TimelineRow>
        <TimelineRow>4~7级雷电飞龙的升级费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/06/18">
        <TimelineRow>6级雷电飞龙的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/02/27">
        <TimelineRow>6~7级雷电飞龙的生命值提升。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，同时在16本新增7级雷电飞龙。</TimelineRow>
        <TimelineRow>2~6级雷电飞龙的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/06/12">
        <TimelineRow>3~4级雷电飞龙的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增6级雷电飞龙。</TimelineRow>
        <TimelineRow>2~5级雷电飞龙的升级费用和升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/05/02">
        <TimelineRow>家乡所有空军的攻击距离减少0.5格（超级飞龙除外，这玩意削了1格）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/02/15">
        <TimelineRow>雷电飞龙的移动速度从每秒1.5格改为每秒1.6格（12改为12.8，游戏内四舍五入到13了）。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/12/09">
        <TimelineRow>2级雷电飞龙的升级时间减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/06/15">
        <TimelineRow>14本新增5级雷电飞龙。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/10/12">
        <TimelineRow>如果弹射范围内有多个等距离目标，雷电飞龙的闪电链会优先弹射至生命值最高的目标。注意：这里的“生命值”指的是建筑满血时的生命值，就算残血也按满血算。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/12/09">
        <TimelineRow>13本开放，新增4级雷电飞龙。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/04/02">
        <TimelineRow>包含大量降低发展成本和提高发展速度的调整，其中所有等级的雷电飞龙训练费用降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>