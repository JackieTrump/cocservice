---
title: "派对法师升级数据 - 部落冲突"
navTitle: "派对法师"
shownTitle: "派对法师"
description: "部落冲突（COC）派对法师升级数据与属性表，涵盖各等级核心属性、升级数据与所需大本等级，助你快速查阅派对法师的数据。"
flavorText: "听见远处架子鼓的声音了吗？派对法师华丽登场！他脚踩节奏，手扔火球，绝对是庆功派对的灵魂人物。"
module: upgrade-temp
imgFolder: temp_troops/0e06
wiki: https://clashofclans.fandom.com/wiki/Party_Wizard
canonical: /upgrade/party-wizard-temp
---

<UnitInfo :folder="$frontmatter.imgFolder" imgSrc="Party_Wizard_info.png" :imgAlt="$frontmatter.navTitle" :description="$frontmatter.flavorText || $frontmatter.description" />

<SmallTitle>各等级图片</SmallTitle>

<Panel>
    <UnitImgGroup :folder="$frontmatter.imgFolder">
        <UnitImg imgTitle="所有等级" imgSrc="Party_Wizard1.png" />
    </UnitImgGroup>
</Panel>

<SmallTitle>重要说明</SmallTitle>

派对法师一般在部落冲突生日（8月2日）前后推出，他比 [普通法师](/upgrade/wizard) 的移动速度更快，伤害也更高，但生命值更少。

<SmallTitle>属性</SmallTitle>

<UnitProperties>
    <UnitProperty pKey="部队类型" pValue="地面远程单位" />
    <UnitProperty pKey="攻击偏好" pValue="无" />
    <UnitProperty pKey="伤害类型" pValue="范围伤害" />
    <UnitProperty pKey="伤害半径" pValue="0.3格" />
    <UnitProperty pKey="攻击的目标" pValue="地面和空中目标" />
    <UnitProperty pKey="占据人口" pValue="4" />
    <UnitProperty pKey="移动速度" pValue="3格/秒" />
    <UnitProperty pKey="攻击速度" pValue="1秒/次" />
    <UnitProperty pKey="攻击距离" pValue="3格" />
    <UnitProperty pKey="所需训练营等级" pValue="7" />
    <UnitProperty pKey="所需大本等级" pValue="5" />
    <UnitProperty pKey="训练时间" pValue="30" trainingSystem="2022" />
</UnitProperties>

<SmallTitle>升级数据</SmallTitle>

<UnitTable>

| 等级 | 每秒伤害 | 每次伤害 | 生命值 | 对应的大本等级 |
| ---- |  ----   |  ----   |  ----  |      ----    |
| 1<sup id="ref-1" style="scroll-margin-top: 160px"><a href="#fn-1" title="查看脚注">①</a></sup> | 95 | 95 | 90 | 6 |
| 2 | 125 | 125 | 110 | 7 |
| 3 | 155 | 155 | 130 | 8 |
| 4 | 205 | 205 | 155 | 9 |
| 5 | 270 | 270 | 180 | 10 |
| 6 | 295 | 295 | 205 | 11 |
| 7 | 320 | 320 | 230 | 12 |
| 8 | 345 | 345 | 255 | 13 |
| 9 | 370 | 370 | 280 | 14 |
| 10 | 395 | 395 | 305 | 15 |
| 11 | 420 | 420 | 330 | 16 |
| 12 | 445 | 445 | 355 | 17 |
| 13 | 470 | 470 | 380 | 18 |
</UnitTable>

<span id="fn-1" style="scroll-margin-top: 160px">①</span> 游戏内部确实规定了1级派对法师的属性，但是派对法师5本才会解锁，这时候系统会自动把派对法师升到2级，所以1级派对法师实际上不会出现。&#8288;<a href="#ref-1" title="返回升级数据">↩</a>

<SmallTitle>更新历史</SmallTitle>

<Timeline>
    <TimelineItem date="2026/04/08">
        <TimelineRow>该兵种第5次推出，有效期至2026/04/29。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2023/08/02">
        <TimelineRow>该兵种第4次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2021/08/02">
        <TimelineRow>该兵种第3次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2020/08/13">
        <TimelineRow>该兵种第2次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem date="2019/08/02">
        <TimelineRow>该兵种第1次推出。</TimelineRow>
    </TimelineItem>
    <TimelineItem :historyBottom="true" />
</Timeline>
