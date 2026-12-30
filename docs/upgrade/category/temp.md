---
title: "临时单位升级数据 - 部落冲突"
navTitle: "临时单位"
shownTitle: "升级数据"
description: "部落冲突（COC）精工防御与限时临时单位数据汇总：涵盖钩索塔、旋转喷火器、圣光灯塔等赛季精工防御建筑升级数据，以及历年活动临时兵种、法术与陷阱全等级属性图鉴。"
module: upgrade-temp
canonical: /upgrade/category/temp
---

<script setup>
import ListItems from "@/customized/upgrade/ListItems.vue";
import ListItem from "@/customized/upgrade/ListItem.vue";
import { getCookie } from "@/assets/global/utils.js";

let activeTabIndex = 0;
const activeTabCookieValue = getCookie("cp-upgrade-active-tab");
if (activeTabCookieValue === "temp-troops") {
    activeTabIndex = 1;
} else if (activeTabCookieValue === "temp-others") {
    activeTabIndex = 2;
}
</script>

如需查看其他版块（家乡、夜世界、都城）的内容，请使用左侧菜单栏。

<SwitchTabs contentClass="cp-upgrade-item" :stickyTabs="true" :averageTabs="true" :pageTabs="true">
    <SwitchTab tabId="cp-upgrade-crafted"
        :activeTab="activeTabIndex === 0"
        upgradeCookieValue="temp-crafted">精工防御</SwitchTab>
    <SwitchTab tabId="cp-upgrade-temp-troops"
        :activeTab="activeTabIndex === 1"
        upgradeCookieValue="temp-troops">兵种</SwitchTab>
    <SwitchTab tabId="cp-upgrade-temp-others"
        :activeTab="activeTabIndex === 2"
        upgradeCookieValue="temp-others">其他</SwitchTab>
</SwitchTabs>

<SwitchTabGroup id="cp-upgrade-crafted" class="cp-upgrade-item">
    <ListItems title="2025-2026" imgFolder="temp_crafted">
        <ListItem name="钩索塔" imgSrc="0900/Hook_Tower4.png" link="hook-tower-temp" :lazyLoading="false" />
        <ListItem name="旋转喷火器" imgSrc="0901/Flame_Spinner4.png" link="flame-spinner-temp" :lazyLoading="false" />
        <ListItem name="碎岩迫击炮" imgSrc="0902/Crusher_Mortar4.png" link="crusher-mortar-temp" :lazyLoading="false" />
        <ListItem name="英雄警钟" imgSrc="0903/Hero_Bell4.png" link="hero-bell-temp" :lazyLoading="false" />
        <ListItem name="炸弹蜂巢" imgSrc="0904/Bomb_Hive4.png" link="bomb-hive-temp" :lazyLoading="false" />
        <ListItem name="圣光灯塔" imgSrc="0905/Light_Beam4.png" link="light-beam-temp" :lazyLoading="false" />
    </ListItems>
    <div class="cp-upgrade-index-tip">
        <SmallTitle>注意</SmallTitle>
        <ol>
            <li>小标题显示的年份以精工防御第一次推出时为准。</li>
            <li>一般来说，本页的最后三个精工防御就是目前可以使用的。</li>
             <li>由于某些兵种的年代过于久远，所以可能出现部分数据缺失的问题。如果您有详细数据，请联系我们。</li>
            <li>如想查看精制台的数据，请移步：<a href="/upgrade/crafting-station">精制台</a>。</li>
        </ol>
    </div>
</SwitchTabGroup>

<SwitchTabGroup id="cp-upgrade-temp-troops" class="cp-upgrade-item">
    <ListItems title="2012-2021" imgFolder="temp_troops">
        <ListItem name="寒冰法师" imgSrc="0e00/Ice_Wizard_thumb.png" link="ice-wizard-temp" />
        <ListItem name="野蛮人攻城槌" imgSrc="0e01/Battle_Ram_thumb.png" link="battle-ram-temp" />
        <ListItem name="南瓜野蛮人" imgSrc="0e02/Pumpkin_Barbarian_thumb.png" link="pumpkin-barbarian-temp" />
        <ListItem name="骷髅巨人" imgSrc="0e03/Giant_Skeleton_thumb.png" link="giant-skeleton-temp" />
        <ListItem name="骷髅飞桶" imgSrc="0e04/Skeleton_Barrel_thumb.png" link="skeleton-barrel-temp" />
        <ListItem name="艾尔普里莫" imgSrc="0e05/El_Primo_thumb.png" link="el-primo-temp" />
        <ListItem name="派对法师" imgSrc="0e06/Party_Wizard_thumb.png" link="party-wizard-temp" />
        <ListItem name="皇家幽灵" imgSrc="0e07/Royal_Ghost_thumb.png" link="royal-ghost-temp" />
    </ListItems>
    <ListItems title="2022-2024" imgFolder="temp_troops">
        <ListItem name="蛮羊骑士" imgSrc="0e08/Ram_Rider_thumb.png" link="ram-rider-temp" />
        <ListItem name="野蛮箭手" imgSrc="0e09/Barcher_thumb.png" link="barcher-temp" />
        <ListItem name="野猪法师" imgSrc="0e0a/Hog_Wizard_thumb.png" link="hog-wizard-temp" />
        <ListItem name="熔岩气球" imgSrc="0e0b/Lavaloon_thumb.png" link="lavaloon-temp" />
        <ListItem name="女巫戈仑" imgSrc="0e0c/Witch_Golem_thumb.png" link="witch-golem-temp" />
        <ListItem name="饼干皮卡" imgSrc="0e0d/C.O.O.K.I.E_thumb.png" link="cookie-temp" />
        <ListItem name="烟花炮手" imgSrc="0e0e/Firecracker_thumb.png" link="firecracker-temp" />
        <ListItem name="驭水青龙" imgSrc="0e0f/Azure_Dragon_thumb.png" link="azure-dragon-temp" />
        <ListItem name="任意球野蛮人" imgSrc="0e10/Barbarian_Kicker_thumb.png" link="barbarian-kicker-temp" />
        <ListItem name="边线球巨人" imgSrc="0e11/Giant_Thrower_thumb.png" link="giant-thrower-temp" />
        <ListItem name="机甲超人" imgSrc="0e12/M.E.C.H.A_thumb.png" link="mecha-temp" />
        <ListItem name="扫帚女巫" imgSrc="0e13/Broom_Witch_thumb.png" link="broom-witch-temp" />
        <ListItem name="寒冰亡灵" imgSrc="0e14/Ice_Minion_thumb.png" link="ice-minion-temp" />
    </ListItems>
    <ListItems title="2025-2026" imgFolder="temp_troops">
        <ListItem name="灵蛇飞桶" imgSrc="0e15/Snake_Barrel_thumb.png" link="snake-barrel-temp" />
        <ListItem name="战吼狂人" imgSrc="0e16/YEETer_thumb.png" link="yeeter-temp" />
        <ListItem name="霸天巨人" imgSrc="0e17/Giant_Giant_thumb.png" link="giant-giant-temp" />
        <ListItem name="皮卡凯恩" imgSrc="0e18/K.A.N.E_thumb.png" link="kane-temp" />
        <ListItem name="铁臂终结者" imgSrc="0e19/Disarmer_thumb.png" link="the-disarmer-temp" />
        <ListItem name="收债哥布林" imgSrc="0e1a/Debt_Collector_thumb.png" link="debt-collector-temp" />
        <ListItem name="陨石戈仑" imgSrc="0e1b/Meteor_Golem_thumb.png" link="meteor-golem-temp" />
<ListItem name="图腾投手" imgSrc="0e1d/totem-thrower-info.webp" link="totem-thrower-temp" />
<ListItem name="大象骑士" imgSrc="0e1e/elephant-rider.webp" link="elephant-rider-temp" />
    </ListItems>
    <div class="cp-upgrade-index-tip">
        <SmallTitle>注意</SmallTitle>
        <ol>
            <li>小标题显示的年份以临时单位第一次推出时为准。</li>
            <li>如果某个临时单位曾经多次推出，则本站中的数据以最后一次出现时为准。</li>
            <li>临时兵种、法术无法升级，它的等级根据你的大本营等级自动确定。</li>
            <li>临时陷阱无法升级，不管玩家是几本，陷阱的属性都是一样的。</li>
            <li>临时兵种和法术无法捐赠给其他部落成员。</li>
        </ol>
    </div>
</SwitchTabGroup>

<SwitchTabGroup id="cp-upgrade-temp-others" class="cp-upgrade-item">
    <ListItems title="法术" imgFolder="temp_others">
        <ListItem name="圣诞奇袭" imgSrc="0e80/Santas_Surprise.png" link="santas-surprise-temp" />
        <ListItem name="生日大爆炸" imgSrc="0e81/Birthday_Boom.png" link="birthday-boom-temp" />
        <ListItem name="黄牌法术" imgSrc="0e83/Yellow_Card.png" link="yellow-card-temp" />
        <ListItem name="袋装小冰怪" imgSrc="0e82/Bag_of_Frostmites.png" link="bag-of-frostmites-temp" />
    </ListItems>
    <ListItems title="陷阱" imgFolder="temp_others">
        <ListItem name="南瓜炸弹" imgSrc="0f00/Pumpkin_Bomb.png" link="pumpkin-bomb-temp" />
        <ListItem name="圣诞陷阱" imgSrc="0f01/Santa_Strike.png" link="santa-strike-temp" />
        <ListItem name="冰冻陷阱" imgSrc="0f02/Freeze_Trap.png" link="freeze-trap-temp" />
        <ListItem name="玲珑陷阱" imgSrc="0f03/Shrink_Trap.png" link="shrink-trap-temp" />
    </ListItems>
    <div class="cp-upgrade-index-tip">
        <SmallTitle>注意</SmallTitle>
        <ol>
            <li>如果某个临时单位曾经多次推出，则本站中的数据以最后一次出现时为准。</li>
            <li>临时兵种、法术无法升级，它的等级根据你的大本营等级自动确定。</li>
            <li>临时陷阱无法升级，不管玩家是几本，陷阱的属性都是一样的。</li>
            <li>临时兵种和法术无法捐赠给其他部落成员。</li>
        </ol>
    </div>
</SwitchTabGroup>

<style lang="scss">
.cp-upgrade-index-tip .cp-small-subtitle {
    margin: 0 0 1rem 0.125rem;
}

.cp-upgrade-crafted-building-available {
    background-color: var(--cp-success-bg-light);
}

.cp-theme-dark .cp-upgrade-crafted-building-available {
    background-color: var(--cp-success-bg-dark);
}

</style>