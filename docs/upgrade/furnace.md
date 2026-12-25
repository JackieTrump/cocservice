---
title: "烈焰熔炉升级数据 - 部落冲突"
navTitle: "烈焰熔炉"
shownTitle: "烈焰熔炉"
description: "烈焰熔炉无法移动，但会随时间召唤小火怪攻击建筑。这些好奇的小家伙所到之处都会留下火焰！"
module: upgrade-home
imgFolder: home_tech/008b
wiki: https://clashofclans.fandom.com/wiki/Furnace
canonical: /upgrade/furnace
---

<SwitchTabs contentClass="cp-unit-items" :stickyTabs="true" :pageTabs="true">
    <SwitchTab tabId="cp-unit-item-0" :activeTab="true">烈焰熔炉</SwitchTab>
    <SwitchTab tabId="cp-unit-item-1">小火怪</SwitchTab>
</SwitchTabs>

<!-- ↓↓↓ 烈焰熔炉 ↓↓↓ -->
<SwitchTabGroup id="cp-unit-item-0" class="cp-unit-items">
<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Furnace_info.png" imgAlt="烈焰熔炉"
    description="烈焰熔炉无法移动，但会随时间召唤小火怪攻击建筑。这些好奇的小家伙所到之处都会留下火焰！" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="1级" imgSrc="Furnace1.png" />
        <UnitImg imgTitle="2级" imgSrc="Furnace2.png" />
        <UnitImg imgTitle="3级" imgSrc="Furnace3.png" />
        <UnitImg imgTitle="4级" imgSrc="Furnace4.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 和 [攻城训练营](/upgrade/siege-barracks) 等攻城机器类似，烈焰熔炉部署后无法移动，并且会随时间推移自动掉血。[大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备无法阻止它自动掉血。
2. 和 [大雪怪](/upgrade/yeti) 不同，烈焰熔炉释放小火怪的速度是固定的，与烈焰熔炉受到的伤害值和剩余生命值均无关。
3. 如果烈焰熔炉被摧毁时仍有未释放完的小火怪，则未释放出的小火怪会直接消失。
4. 当烈焰熔炉作为进攻部队时，即使场上没有目标供小火怪攻击，烈焰熔炉也不会停止释放小火怪，此时烈焰熔炉释放出的小火怪会停留在生成地。
5. 当烈焰熔炉作为防守部队时，如果场上没有目标供小火怪攻击，烈焰熔炉会停止释放小火怪，此时烈焰熔炉仍然会自动掉血。如果这种无目标状态持续足够久，就会出现烈焰熔炉解体时都没有释放完全部小火怪的现象。
6. 烈焰熔炉可以被治疗单位治愈，但 [天使](/upgrade/healer) 和 [独角](/upgrade/unicorn) 都不会将它定为治疗目标。由于 [部队发射器](/upgrade/troop-launcher) 有跟天使类似的 AI，部队发射器也不会向它发射部队。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面辅助单位" />
    <UnitProperty pKey="占据人口" pValue="18" />
    <UnitProperty pKey="移动速度" pValue="0 （无法移动）" />
    <UnitProperty pKey="最长存活时间" pValue="<span class='cp-property-fn'>60秒&#8288;<sup id='ref-1' style='scroll-margin-top: 160px'><a href='#fn-1' title='查看脚注'>①</a></sup></span>" />
    <UnitProperty pKey="所需暗黑训练营等级" pValue="12" />
    <UnitProperty pKey="所需大本等级" pValue="15" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="9,9,405,Dark_Elixir" :isDonationCost="true" />
</UnitProperties>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 这是烈焰熔炉未受到伤害时的存活时间。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<script setup>
const tableExtraInfo = [
    {
        "column": 3,
        "type": "cost",
        "gpClass": "research",
        "icon": "Dark_Elixir"
    },
    {
        "column": 4,
        "type": "time",
        "gpClass": "research"
    }
];
</script>

<UnitTable :tableExtraInfo="tableExtraInfo">

| 等级 |最多可生成的<br>小火怪数量| 生命值 | 升级花费|  升级时间  |所需<br>实验室等级|所需<br>大本等级|
|  --- |          ---           |  ---- |  ----   |    ----   |       ----      |      ----     |
|   1  |           19           |  1530 |    \    |      \    |         1       |       15      |
|   2  |           20           |  1620 |   200k  |     12    |        13       |       15      |
|   3  |           21           |  1710 |   260K  |     14    |        14       |       16      |
|   4  |           22           |  1800 |   320K  |     16    |        15       |       17      |
</UnitTable>
</SwitchTabGroup>

<!-- ↓↓↓ 小火怪 ↓↓↓ -->
<SwitchTabGroup id="cp-unit-item-1" class="cp-unit-items">
<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Firemite_info.png" imgAlt="小火怪"
    description="这些小家伙速度快、好奇心强，生命值较低，对探索建筑有着炽热的渴望！它们只想找个温暖的地方藏起来，所到之处都会留下火焰，对目标造成持续伤害。" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Firemite1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 和小雪怪类似，小火怪攻击时会先接近目标建筑，然后在短暂停顿后跳到建筑身上并造成伤害。在跳跃状态下，小火怪是无敌的，且不能被其他单位锁定。
2. 和小雪怪类似，小火怪可以跳过城墙。
3. 小火怪攻击后会留下一个火坑，并对目标造成持续伤害。
4. 和 [毒药法术](/upgrade/poison-spell) 类似，这个火坑的伤害是递增的，多个火坑不能叠加伤害，但能更快到达最高伤害。
5. 小火怪攻击一次后就会死亡，[大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备也无法阻止。

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面辅助单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="<span class='cp-property-fn'>1&#8288;<sup id='ref-2' style='scroll-margin-top: 160px'><a href='#fn-2' title='查看脚注'>②</a></sup></span>" />
    <UnitProperty pKey="攻击时机" pValue="<span class='cp-property-fn'>到达目标后0.5秒&#8288;<sup id='ref-3' style='scroll-margin-top: 160px'><a href='#fn-3' title='查看脚注'>③</a></sup></span>" />
    <UnitProperty pKey="移动速度" pValue="4格/秒" />
    <UnitProperty pKey="火坑持续时间" pValue="10秒" />
    <UnitProperty pKey="普攻伤害半径" pValue="0.1格" />
    <UnitProperty pKey="火坑灼烧半径" pValue="0.8格" />
</UnitProperties>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 在考虑小火怪与 [隐形弹簧](/upgrade/spring-trap)、[镜像法术](/upgrade/clone-spell) 或 [回溯法术](/upgrade/recall-spell) 的相互作用时，小火怪应被视为1人口。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> 根据解析安装包的结果，小火怪的攻击速度是一秒一次，但实际上小火怪的首次攻击时机为到达目标后0.5秒，且攻击一次后就会死亡，因此其攻速值无意义。&#8288;<a href="#ref-3" title="返回升级数据">↩</a>

<UnitTable>

| 等级 | 每个小火怪的<br>攻击伤害 | 火坑的<br>最高每秒伤害 | 生命值 |
|  --- |          ---           |          ---         |   ---  |
|   1  |           50           |          100         |   250  |
|   2  |           60           |          120         |   275  |
|   3  |           70           |          135         |   300  |
|   4  |           80           |          150         |   325  |
</UnitTable>
</SwitchTabGroup>

<!-- ↓↓↓ 公共部分 ↓↓↓ -->
<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/27">
        <TimelineRow>小火灵留下的火焰现在可以伤害攻城机器。 <a href="https://supercell.com/en/games/clashofclans/blog/release-notes/the-sound-of-clash-update/" target="_blank" rel="noopener noreferrer">官方公告</a></TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>新兵种：烈焰熔炉，15本可解锁。</TimelineRow>
    </TimelineItem>
</Timeline>