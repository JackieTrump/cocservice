---
title: "超级炸弹人（超炸）升级数据 - 部落冲突"
navTitle: "超级炸弹人"
shownTitle: "超级炸弹人（超炸）"
description: "部落冲突（COC）超级炸弹人升级数据：涵盖各等级面板伤害、中途死亡伤害、成功爆破伤害（均区分对建筑和对城墙）、生命值与所需大本等级，适合查询超级炸弹人的爆炸伤害。"
flavorText: "谁能想到，脚踩炸弹滚出去比抱着它跑出去效果好这么多！超级炸弹人使用的是延时引信炸弹，无论什么情况它都会爆炸。拒绝哑弹！"
module: upgrade-home
imgFolder: home_tech/0603
wiki: https://clashofclans.fandom.com/wiki/Super_Wall_Breaker
canonical: /upgrade/super-wall-breaker
---

- *如想查看该兵种的普通版本，请访问：[炸弹人](/upgrade/wall-breaker)。*

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Super_Wall_Breaker_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Super_Wall_Breaker7.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

1. 超级炸弹人的技能（超级炸弹）：一定会引爆的大号炸弹。也就是说如果超级炸弹人中途死亡，炸弹会就地爆炸。
2. 和 [普通炸弹人](/upgrade/wall-breaker) 一样，超级炸弹人也是范围伤害，同样可以同时炸开两层连起来的墙。下图中画出来的所有 [城墙](/upgrade/walls) 都可以受到伤害。

<Pic src="/upgrade/description/Breaking_Walls_2.jpg" caption="超级炸弹人的伤害范围" :lazyLoading="false" maxWidth="10rem" width="284" height="228" />

3. 根据解析安装包的结果，超级炸弹人的攻速是一秒一次，也即每秒伤害等于每次伤害。但实际上它引爆炸弹后自身也会死亡，所以这个兵种不讨论攻速。下方所说的攻击伤害均为每次伤害。
4. 超级炸弹人的伤害分为主动伤害和死亡伤害。如果炸弹人成功爆破，则建筑受到炸弹人的主动伤害加死亡伤害；如果在爆破之前被打死，并且死亡伤害波及到了建筑，则建筑受到炸弹人的死亡伤害。详见：[【超级部队】超级炸弹人爆炸机制分析](/p/1279){target="_blank"}。文章是老了点，但机制没变。
5. 即使超级炸弹人被 [弹簧](/upgrade/spring-trap) 弹飞，炸弹仍然可以爆炸，满级超级炸弹人的死亡伤害可以直接炸掉最高级城墙。
6. [狂暴法术](/upgrade/rage-spell) 只对主动伤害有效，对死亡伤害无效。
7. [大守护者](/upgrade/grand-warden) 的 [永恒书卷](/upgrade/eternal-tome) 装备无法让超级炸弹人攻击后存活。
8. 2020年10月更新后，对超级炸弹人而言，[弹跳法术](/upgrade/jump-spell) 覆盖的城墙，等价于城墙消失。
9. 超级炸弹人的寻路机制和普通炸弹人一样，可参考这篇文章：[【炸弹人机制讲解】揭示寻路和炸弹的真相](/p/1957)，文章老但结论不变。
10. 部分高本玩家会用“炸弹人”指代超级炸弹人，而非普通炸弹人，在看解说视频的时候需要注意一下。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面辅助单位" />
    <UnitProperty pKey="攻击偏好" pValue="城墙 （40倍伤害）" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="主动伤害爆炸半径" pValue="0.8格" />
    <UnitProperty pKey="死亡伤害爆炸半径" pValue="1.5格" />
    <UnitProperty pKey="攻击的目标" pValue="仅地面目标" />
    <UnitProperty pKey="占据人口" pValue="8" />
    <UnitProperty pKey="移动速度" pValue="3.5格/秒" />
    <UnitProperty pKey="到达目标后的停顿时间" pValue="1秒" />
    <UnitProperty pKey="攻击距离" pValue="0.6格" />
    <UnitProperty pKey="最低炸弹人等级" pValue="7" />
    <UnitProperty pKey="最低大本等级" pValue="11" />
    <UnitProperty pKey="强化费用" pValue="2.5万黑油" />
    <UnitProperty pKey="强化有效期" pValue="3天" />
    <UnitProperty pKey="训练时间" pValue="无" trainingSystem="2025" />
    <UnitProperty pKey="捐赠费用" pValue="4,4,12000,Elixir" :isDonationCost="true" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<span id="ref-2" style="scroll-margin-top: 160px"></span>
<span id="ref-3" style="scroll-margin-top: 160px"></span>
<span id="ref-4" style="scroll-margin-top: 160px"></span>
<UnitTable>

| 等级 |  面板伤害<sup><a href="#fn-2" title="查看脚注">②</a></sup>  | <span class="cp-th-wrap-footnote"></span>中途死亡<sup><a href="#fn-3" title="查看脚注">③</a></sup><br>（对建筑） | <span class="cp-th-wrap-footnote"></span>成功爆破<sup><a href="#fn-4" title="查看脚注">④</a></sup><br>（对建筑） | 中途死亡<br>（对城墙） | 成功爆破<br>（对城墙） | 生命值 |所需大本等级|
|      ---      |    ----   |          ----       |         ----       |         ---         |         ----        |  ---- |    ----   |
| 5<sup id="ref-1" style="scroll-margin-top: 160px"><a href="#fn-1" title="查看脚注">①</a></sup> | 34 | 105 | 139 | 4200 | 5560 | 250 | 8 |
| 6<sup><a href="#fn-1" title="查看脚注">①</a></sup> | 56 | 140 | 196 | 5600 | 7840 | 300 | 10 |
| 7 | 78 | 175 | 253 | 7000 | 10120 | 350 | 11 |
| 8 | 100 | 225 | 325 | 9000 | 13000 | 400 | 12 |
| 9 | 120 | 275 | 395 | 11000 | 15800 | 450 | 13 |
| 10 | 130 | 313 | 443 | 12520 | 17720 | 475 | 14 |
| 11 | 140 | 338 | 478 | 13520 | 19120 | 500 | 15 |
| 12 | 150 | 363 | 513 | 14520 | 20520 | 525 | 16 |
| 13 | 160 | 388 | 548 | 15520 | 21920 | 550 | 17 |
| 14 | 170 | 413 | 583 | 16520 | 23320 | 575 | 18 |
| 15 | 180 | 438 | 618 | 17520 | 24720 | 600 | 19 |
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 5 - 6级超级炸弹人只在 [奖章活动](/p/7015) 中出现，不能通过常规方式得到。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>


<span id="fn-2" style="scroll-margin-top: 160px">②</span> **面板伤害**：指主动伤害。升级数据表中“对建筑”两列为原始伤害，“对城墙”两列已按 40 倍计算。&#8288;<a href="#ref-2" title="返回升级数据">↩</a><br>
<span id="fn-3" style="scroll-margin-top: 160px">③</span> **中途死亡**：指超级炸弹人中途死亡的爆炸伤害。&#8288;<a href="#ref-3" title="返回升级数据">↩</a><br>
<span id="fn-4" style="scroll-margin-top: 160px">④</span> **成功爆破**：指超级炸弹人成功自爆的伤害，等于主动伤害加死亡伤害；对城墙再乘 40 倍（升级数据表中“对城墙”两列已乘）。&#8288;<a href="#ref-4" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/11/16">
    <TimelineRow>19本版本对应的普通兵种新增等级，超级兵属性随之更新。</TimelineRow>
</TimelineItem>
    <TimelineItem date="2025/11/17">
        <TimelineRow>18本推出，并在18本新增14级炸弹人，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2025/03/27">
        <TimelineRow>部队的训练时间取消，但增加了捐赠费用。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2024/11/25">
        <TimelineRow>17本推出，并在17本新增13级炸弹人，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/12/12">
        <TimelineRow>16本推出，并在16本新增12级炸弹人，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/10/10">
        <TimelineRow>15本推出，并在15本新增11级炸弹人，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2022/06/27">
        <TimelineRow>为配合城墙的生命值调整，7~9级超级炸弹人被摧毁时造成的伤害也一起降低。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/04/12">
        <TimelineRow>14本推出，并在14本新增10级炸弹人，超级部队的等级也相应更新。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/12/07">
        <TimelineRow>超级部队的有效时间从7天缩短为3天。</TimelineRow>
        <TimelineRow>所有部队的强化费用统一调整为25,000暗黑重油。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/05/20">
        <TimelineRow>超级炸弹人的炸弹爆炸范围从2格缩小至1.6格。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/03/30">
        <TimelineRow>部落冲突新增“超级兵种”玩法，超级炸弹人是首批推出的超级兵种之一。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>