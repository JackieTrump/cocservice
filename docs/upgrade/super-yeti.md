---
title: "超级大雪怪升级数据 - 部落冲突"
navTitle: "超级大雪怪"
shownTitle: "超级大雪怪"
description: "部落冲突（COC）超级大雪怪升级数据：涵盖各等级每秒伤害、分裂雷电小雪怪数量与生命值，以及小雪怪的攻击属性，适合查询超级大雪怪召唤与伤害数据。"
flavorText: "这个神秘的蒙面大雪怪蓄势待发！每当他受到伤害，都会召唤出电力十足的小雪怪，电击最近的建筑，引发毁灭性的连锁反应！"
module: upgrade-home
imgFolder: home_tech/0610
wiki: https://clashofclans.fandom.com/wiki/Super_Yeti
canonical: /upgrade/super-yeti
---

- *如想查看该兵种的普通版本，请访问：[大雪怪](/upgrade/yeti)。*

<SwitchTabs contentClass="cp-unit-items" :stickyTabs="true" :pageTabs="true">
    <SwitchTab tabId="cp-unit-item-0" :activeTab="true">超级大雪怪</SwitchTab>
    <SwitchTab tabId="cp-unit-item-1">雷电小雪怪</SwitchTab>
</SwitchTabs>

<!-- ↓↓↓ 超级大雪怪 ↓↓↓ -->
<SwitchTabGroup id="cp-unit-item-0" class="cp-unit-items">
<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Super_Yeti_info.png" imgAlt="超级大雪怪"
    :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Super_Yeti1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

超级大雪怪的技能（闪电狂袭）：超级大雪怪受伤时会分裂出雷电小雪怪，具体来说是每受到400点伤害分裂一个，分裂完为止。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面近战单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="单体伤害" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="35" />
    <UnitProperty pKey="移动速度" pValue="1.5格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1秒/次" />
    <UnitProperty pKey="攻击距离" pValue="0.8格" />
    <UnitProperty pKey="最低大雪怪等级" pValue="3" />
    <UnitProperty pKey="最低大本等级" pValue="13" />
    <UnitProperty pKey="强化费用" pValue="2.5万黑油" />
    <UnitProperty pKey="强化有效期" pValue="3天" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="18,18,54000,Elixir" :isDonationCost="true" />
</UnitProperties>


<SmallTitle>升级数据</SmallTitle>

<UnitTable>

|     等级    | 每秒伤害 | 每次伤害 |分裂的雷电<br>小雪怪数量| 生命值 |所需大本等级|
|     ----    |   ---   |   ----  |          ---         |  ---- |    ----   |
| 1<sup id="ref-1" style="scroll-margin-top: 160px"><a href="#fn-1" title="查看脚注">①</a></sup> | 360 | 360 | 7 | 4600 | 12 |
| 2<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 390 | 390 | 8 | 5000 | 12 |
| 3 | 415 | 415 | 9 | 5400 | 13 |
| 4 | 440 | 440 | 10 | 5800 | 14 |
| 5 | 465 | 465 | 11 | 6200 | 15 |
| 6 | 495 | 495 | 12 | 6600 | 16 |
| 7 | 525 | 525 | 13 | 7000 | 17 |
| 8 | 550 | 550 | 14 | 7400 | 18 |
| 9 | 560 | 560 | 14 | 7600 | 19 |
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 1 - 2级超级大雪怪只在 [奖章活动](/p/7015) 中出现，不能通过常规方式得到。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

</SwitchTabGroup>

<!-- ↓↓↓ 雷电小雪怪 ↓↓↓ -->
<SwitchTabGroup id="cp-unit-item-1" class="cp-unit-items">
<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Electromite_info.png" imgAlt="雷电小雪怪"
    description="超级大雪怪受伤时，这些带电的小家伙会立刻行动，电击最近的建筑，引发惊人的连锁反应！"
    :isSmallImg="true" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Electromite1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 雷电小雪怪可以跳过城墙。
2. 雷电小雪怪攻击一次后就会死亡，[大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备也无法阻止。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面辅助单位" />
    <UnitProperty pKey="攻击偏好" pValue="<span class='cp-property-fn'>建筑 （4倍伤害）&#8288;<sup id='ref-2' style='scroll-margin-top: 160px'><a href='#fn-2' title='查看脚注'>②</a></sup></span>" />
    <UnitProperty pKey="伤害类型" pValue="链式伤害" />
    <UnitProperty pKey="连锁距离" pValue="3格以内" />
    <UnitProperty pKey="最大目标数量" pValue="3 （含初始目标）" />
    <UnitProperty pKey="连锁延迟" pValue="0.128秒" />
    <UnitProperty pKey="连锁衰减" pValue="20% （逐级递减）" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="目标数量" pValue="3" />
    <UnitProperty pKey="占据人口" pValue="<span class='cp-property-fn'>3&#8288;<sup id='ref-3' style='scroll-margin-top: 160px'><a href='#fn-3' title='查看脚注'>③</a></sup></span>" />
    <UnitProperty pKey="移动速度" pValue="3格/秒" />
    <UnitProperty pKey="攻击时机" pValue="<span class='cp-property-fn'>到达目标后0.5秒&#8288;<sup id='ref-4' style='scroll-margin-top: 160px'><a href='#fn-4' title='查看脚注'>④</a></sup></span>" />
    <UnitProperty pKey="攻击距离" pValue="2.5格" />
</UnitProperties>

<span id="fn-2" style="scroll-margin-top: 160px">②</span> 雷电小雪怪优先攻击建筑（注意并不一定是防御建筑），如果有城堡部队或英雄攻击它，它可以反击，反击完后继续攻击建筑。如果所有的建筑均被 [隐形法术](/upgrade/invisibility-spell) 隐形，或被 [蔓生法术](/upgrade/overgrowth-spell) 缠绕，则雷电小雪怪会攻击最近的目标。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> 在考虑雷电小雪怪与 [隐形弹簧](/upgrade/spring-trap)、[镜像法术](/upgrade/clone-spell) 或 [回溯法术](/upgrade/recall-spell) 的相互作用时，雷电小雪怪应被视为3人口。&#8288;<a href="#ref-3" title="返回升级数据">↩</a><br>
<span id="fn-4" style="scroll-margin-top: 160px">④</span> 根据解析安装包的结果，雷电小雪怪的攻击速度是一秒一次，但实际上雷电小雪怪的首次攻击时机为到达目标后0.5秒，且攻击一次后就会死亡，因此其攻速值无意义。&#8288;<a href="#ref-4" title="返回升级数据">↩</a>

<SmallTitle>升级数据</SmallTitle>

<UnitTable>

|     等级    | 每次伤害 | 对建筑的<br>每次伤害 | 生命值 |所需大本等级|
|     ----    |   ----  |         ---         |  ---  |    ----   |
| 1<sup id="ref-5" style="scroll-margin-top: 160px"><a href="#fn-5" title="查看脚注">⑤</a></sup> | 56 | 224 | 300 | 12 |
| 2<sup><a href="#fn-5" title="查看脚注">⑤</a></sup> | 64 | 256 | 350 | 12 |
| 3 | 72 | 288 | 400 | 13 |
| 4 | 78 | 312 | 450 | 14 |
| 5 | 84 | 336 | 500 | 15 |
| 6 | 88 | 352 | 550 | 16 |
| 7 | 90 | 360 | 575 | 17 |
| 8 | 92 | 368 | 590 | 18 |
| 9 | 94 | 376 | 600 | 19 |
</UnitTable>

<span id="fn-5" style="scroll-margin-top: 160px">⑤</span> 1 - 2级雷电小雪怪只在 [奖章活动](/p/7015) 中出现，不能通过常规方式得到。&#8288;<a href="#ref-5" title="返回升级数据">↩</a>
</SwitchTabGroup>

<!-- ↓↓↓ 公共部分 ↓↓↓ -->
<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本对应的普通兵种新增等级，超级兵属性随之更新。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2026/04/27">
    <TimelineRow>大雪怪新增8级，对应的超级雪怪开放8级。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/05/12">
        <TimelineRow>超级大雪怪于2025年5月的“迷你大舞台”活动中正式推出，并作为永久兵种加入游戏。</TimelineRow>
        <TimelineRow>与之前相比，6-7级超级大雪怪可分裂出的雷电小雪怪数量略微减少。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>官方确认之前添加超级大雪怪并非有意为之，并移除了该兵种。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/24">
        <TimelineRow>新增超级大雪怪。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>