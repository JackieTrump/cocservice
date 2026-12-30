---
title: "家乡村庄升级数据 - 部落冲突"
navTitle: "家乡村庄"
shownTitle: "升级数据"
description: "部落冲突（COC）家乡村庄全单位升级数据汇总查询，涵盖全等级大本营、英雄与战宠装备、圣水与暗黑兵种科技、法术、攻城机器、防御建筑及陷阱升级费用与时间。"
module: upgrade-home
canonical: /upgrade/category/home
---

<script setup>
import ListItems from "@/customized/upgrade/ListItems.vue";
import ListItem from "@/customized/upgrade/ListItem.vue";
import { getCookie } from "@/assets/global/utils.js";

let activeTabIndex = 0;
const activeTabCookieValue = getCookie("cp-upgrade-active-tab");
if (activeTabCookieValue === "home-techniques") {
    activeTabIndex = 1;
} else if (activeTabCookieValue === "home-town-hall") {
    activeTabIndex = 2;
} else if (activeTabCookieValue === "home-buildings") {
    activeTabIndex = 3;
}
</script>

如需查看其他村庄（夜世界、都城）的内容，请使用左侧菜单栏。

<SwitchTabs contentClass="cp-upgrade-item" :stickyTabs="true" :averageTabs="true" :pageTabs="true">
    <SwitchTab tabId="cp-upgrade-heroes"
        :activeTab="activeTabIndex === 0"
        upgradeCookieValue="home-heroes">英雄</SwitchTab>
    <SwitchTab tabId="cp-upgrade-techniques"
        :activeTab="activeTabIndex === 1"
        upgradeCookieValue="home-techniques">科技</SwitchTab>
    <SwitchTab tabId="cp-upgrade-town-hall"
        :activeTab="activeTabIndex === 2"
        upgradeCookieValue="home-town-hall">大本</SwitchTab>
    <SwitchTab tabId="cp-upgrade-buildings"
        :activeTab="activeTabIndex === 3"
        upgradeCookieValue="home-buildings">建筑</SwitchTab>
</SwitchTabs>

<SwitchTabGroup id="cp-upgrade-heroes" class="cp-upgrade-item">
    <ListItems title="英雄" imgFolder="home_heroes">
        <ListItem name="野蛮人之王" imgSrc="0200/Barbarian_King_thumb.png" link="barbarian-king" :lazyLoading="false" />
        <ListItem name="弓箭女皇" imgSrc="0201/Archer_Queen_thumb.png" link="archer-queen" :lazyLoading="false" />
        <ListItem name="亡灵王子" imgSrc="0204/Minion_Prince_thumb.png" link="minion-prince" :lazyLoading="false" />
        <ListItem name="大守护者" imgSrc="0202/Grand_Warden_thumb.png" link="grand-warden" :lazyLoading="false" />
        <ListItem name="飞盾战神" imgSrc="0203/Royal_Champion_thumb.png" link="royal-champion" :lazyLoading="false" />
        <ListItem name="飞龙公爵" imgSrc="0205/Dragon_Duke_thumb.png" link="dragon-duke" :lazyLoading="false" /> 
    </ListItems>
    <ListItems title="战宠" imgFolder="home_heroes">
        <ListItem name="莱希" imgSrc="0280/L.A.S.S.I_thumb.png" link="lassi" :lazyLoading="false" />
        <ListItem name="闪枭" imgSrc="0281/Electro_Owl_thumb.png" link="electro-owl" :lazyLoading="false" />
        <ListItem name="大牦" imgSrc="0282/Mighty_Yak_thumb.png" link="mighty-yak" :lazyLoading="false" />
        <ListItem name="独角" imgSrc="0283/Unicorn_thumb.png" link="unicorn" :lazyLoading="false" />
        <ListItem name="冰牙" imgSrc="0284/Frosty_thumb.png" link="frosty" :lazyLoading="false" />
        <ListItem name="地兽" imgSrc="0285/Diggy_thumb.png" link="diggy" :lazyLoading="false" />
        <ListItem name="猛蜥" imgSrc="0286/Poison_Lizard_thumb.png" link="poison-lizard" :lazyLoading="false" />
        <ListItem name="凤凰" imgSrc="0287/Phoenix_thumb.png" link="phoenix" :lazyLoading="false" />
        <ListItem name="灵狐" imgSrc="0288/Spirit_Fox_thumb.png" link="spirit-fox" :lazyLoading="false" />
        <ListItem name="愤怒水母" imgSrc="0289/Angry_Jelly_thumb.png" link="angry-jelly" :lazyLoading="false" />
        <ListItem name="阿啾" imgSrc="028a/Sneezy_thumb.png" link="sneezy" :lazyLoading="false" />
        <ListItem name="贪婪渡鸦" imgSrc="028b/Greedy_Raven_thumb.png" link="greedy-raven" :lazyLoading="false" />
    </ListItems>
    <ListItems title="装备（野蛮人之王）" imgFolder="home_heroes">
        <ListItem name="野蛮人木偶" imgSrc="0700/Barbarian_Puppet_thumb.png" link="barbarian-puppet" :lazyLoading="false" />
        <ListItem name="狂暴药水瓶" imgSrc="0701/Rage_Vial_thumb.png" link="rage-vial" :lazyLoading="false" />
        <ListItem name="地震金靴" imgSrc="0702/Earthquake_Boots_thumb.png" link="earthquake-boots" :lazyLoading="false" />
        <ListItem name="嗜血胡须" imgSrc="0703/Vampstache_thumb.png" link="vampstache" :lazyLoading="false" />
        <ListItem name="巨型手套" imgSrc="0704/Giant_Gauntlet_thumb.png" link="giant-gauntlet" :lazyLoading="false" />
        <ListItem name="尖刺足球" imgSrc="0705/Spiky_Ball_thumb.png" link="spiky-ball" :lazyLoading="false" />
        <ListItem name="灵蛇手镯" imgSrc="0706/Snake_Bracelet_thumb.png" link="snake-bracelet" :lazyLoading="false" />
        <ListItem name="木棍马驹" imgSrc="0707/Stick_Horse_thumb.png" link="stick-horse" :lazyLoading="false" />
        <ListItem name="暴雪战斧" imgSrc="0708/blizzard-axe.webp" link="blizzard-axe" :lazyLoading="false" />
    </ListItems>
    <ListItems title="装备（弓箭女皇）" imgFolder="home_heroes">
        <ListItem name="弓箭手木偶" imgSrc="0740/Archer_Puppet_thumb.png" link="archer-puppet" />
        <ListItem name="隐形药水瓶" imgSrc="0741/Invisibility_Vial_thumb.png" link="invisibility-vial" />
        <ListItem name="巨型箭矢" imgSrc="0742/Giant_Arrow_thumb.png" link="giant-arrow" />
        <ListItem name="天使木偶" imgSrc="0743/Healer_Puppet_thumb.png" link="healer-puppet" />
        <ListItem name="冰封箭矢" imgSrc="0744/Frozen_Arrow_thumb.png" link="frozen-arrow" />
        <ListItem name="克隆魔镜" imgSrc="0745/Magic_Mirror_thumb.png" link="magic-mirror" />
        <ListItem name="动作人偶" imgSrc="0746/Action_Figure_thumb.png" link="action-figure" />
    </ListItems>
    <ListItems title="装备（亡灵王子）" imgFolder="home_heroes">
        <ListItem name="护卫玩偶" imgSrc="0720/Henchmen_Puppet_thumb.png" link="henchmen-puppet" />
        <ListItem name="暗黑魔球" imgSrc="0721/Dark_Orb_thumb.png" link="dark-orb" />
        <ListItem name="铁甲短裤" imgSrc="0722/Metal_Pants_thumb.png" link="metal-pants" />
        <ListItem name="贵族哑铃" imgSrc="0723/Noble_Iron_thumb.png" link="noble-iron" />
        <ListItem name="暗黑皇冠" imgSrc="0724/Dark_Crown.png" link="dark-crown" />
        <ListItem name="陨石法杖" imgSrc="0725/Meteor_Staff_thumb.png" link="meteor-staff" />
    </ListItems>
    <ListItems title="装备（大守护者）" imgFolder="home_heroes">
        <ListItem name="永恒书卷" imgSrc="0780/Eternal_Tome_thumb.png" link="eternal-tome" />
        <ListItem name="生命宝石" imgSrc="0781/Life_Gem_thumb.png" link="life-gem" />
        <ListItem name="狂暴宝石" imgSrc="0782/Rage_Gem_thumb.png" link="rage-gem" />
        <ListItem name="治疗书卷" imgSrc="0783/Healing_Tome_thumb.png" link="healing-tome" />
        <ListItem name="巨大火球" imgSrc="0784/Fireball_thumb.png" link="fireball" />
        <ListItem name="熔岩气球玩偶" imgSrc="0785/Lavaloon_Puppet_thumb.png" link="lavaloon-puppet" />
        <ListItem name="英雄火炬" imgSrc="0786/Heroic_Torch_thumb.png" link="heroic-torch" />
    </ListItems>
    <ListItems title="装备（飞盾战神）" imgFolder="home_heroes">
        <ListItem name="寻踪飞盾" imgSrc="07c0/Seeking_Shield_thumb.png" link="seeking-shield" />
        <ListItem name="皇家宝石" imgSrc="07c1/Royal_Gem_thumb.png" link="royal-gem" />
        <ListItem name="野猪骑士木偶" imgSrc="07c2/Hog_Rider_Puppet_thumb.png" link="hog-rider-puppet" />
        <ListItem name="急速药水瓶" imgSrc="07c3/Haste_Vial_thumb.png" link="haste-vial" />
        <ListItem name="火箭飞矛" imgSrc="07c4/Rocket_Spear_thumb.png" link="rocket-spear" />
        <ListItem name="雷电战靴" imgSrc="07c5/Electro_Boots_thumb.png" link="electro-boots" />
        <ListItem name="冷冽冰晶" imgSrc="07c6/Frost_Flake_thumb.png" link="frost-flake" />
    </ListItems>
    <ListItems title="装备（飞龙公爵）" imgFolder="home_heroes">
        <ListItem name="烈焰之心" imgSrc="07e0/Fire_Heart_thumb.png" link="fire-heart" />
        <ListItem name="助燃器" imgSrc="07e1/Flame_Blower_thumb.png" link="flame-blower" />
        <ListItem name="爆震器" imgSrc="07e2/Stun_Blaster_thumb.png" link="stun-blaster" />
        <ListItem name="反击卡组" imgSrc="07e5/revenge-deck.webp" link="revenge-deck" />
        <ListItem name="雷电獠牙" imgSrc="07e4/Electro_Fangs_thumb.png" link="electro-fangs" />
        <ListItem name="火箭背包" imgSrc="07e3/Rocket_Backpack_thumb.png" link="rocket-backpack" />
    </ListItems>
</SwitchTabGroup>

<SwitchTabGroup id="cp-upgrade-techniques" class="cp-upgrade-item">
    <ListItems title="圣水兵" imgFolder="home_tech">
        <ListItem name="野蛮人" imgSrc="0000/Barbarian_thumb.png" link="barbarian" />
        <ListItem name="弓箭手" imgSrc="0001/Archer_thumb.png" link="archer" />
        <ListItem name="巨人" imgSrc="0002/Giant_thumb.png" link="giant" />
        <ListItem name="哥布林" imgSrc="0003/Goblin_thumb.png" link="goblin" />
        <ListItem name="炸弹人" imgSrc="0004/Wall_Breaker_thumb.png" link="wall-breaker" />
        <ListItem name="气球兵" imgSrc="0005/Balloon_thumb.png" link="balloon" />
        <ListItem name="法师" imgSrc="0006/Wizard_thumb.png" link="wizard" />
        <ListItem name="天使" imgSrc="0007/Healer_thumb.png" link="healer" />
        <ListItem name="飞龙" imgSrc="0008/Dragon_thumb.png" link="dragon" />
        <ListItem name="皮卡超人" imgSrc="0009/P.E.K.K.A_thumb.png" link="pekka" />
        <ListItem name="飞龙宝宝" imgSrc="000a/Baby_Dragon_thumb.png" link="baby-dragon" />
        <ListItem name="掘地矿工" imgSrc="000b/Miner_thumb.png" link="miner" />
        <ListItem name="雷电飞龙" imgSrc="000c/Electro_Dragon_thumb.png" link="electro-dragon" />
        <ListItem name="大雪怪" imgSrc="000d/Yeti_thumb.png" link="yeti" />
        <ListItem name="龙骑士" imgSrc="000e/Dragon_Rider_thumb.png" link="dragon-rider" />
        <ListItem name="雷霆泰坦" imgSrc="000f/Electro_Titan_thumb.png" link="electro-titan" />
        <ListItem name="根蔓骑士" imgSrc="0010/Root_Rider_thumb.png" link="root-rider" />
        <ListItem name="巨矛投手" imgSrc="0011/Thrower_thumb.png" link="thrower" />
        <ListItem name="陨石戈仑" imgSrc="0012/Meteor_Golem_thumb.png" link="meteor-golem" />
    </ListItems>
    <ListItems title="黑水兵" imgFolder="home_tech">
        <ListItem name="亡灵" imgSrc="0080/Minion_thumb.png" link="minion" />
        <ListItem name="野猪骑士" imgSrc="0081/Hog_Rider_thumb.png" link="hog-rider" />
        <ListItem name="瓦基丽武神" imgSrc="0082/Valkyrie_thumb.png" link="valkyrie" />
        <ListItem name="戈仑石人" imgSrc="0083/Golem_thumb.png" link="golem" />
        <ListItem name="女巫" imgSrc="0084/Witch_thumb.png" link="witch" />
        <ListItem name="熔岩猎犬" imgSrc="0085/Lava_Hound_thumb.png" link="lava-hound" />
        <ListItem name="巨石投手" imgSrc="0086/Bowler_thumb.png" link="bowler" />
        <ListItem name="戈仑冰人" imgSrc="0087/Ice_Golem_thumb.png" link="ice-golem" />
        <ListItem name="英雄猎手" imgSrc="0088/Headhunter_thumb.png" link="headhunter" />
        <ListItem name="守护者学徒" imgSrc="0089/Apprentice_Warden_thumb.png" link="apprentice-warden" />
        <ListItem name="德鲁伊" imgSrc="008a/Druid_thumb.png" link="druid" />
        <ListItem name="烈焰熔炉" imgSrc="008b/Furnace_thumb.png" link="furnace" />
        <ListItem name="废墟女巫" imgSrc="0013/ruin-witch-1.webp" link="ruin-witch" />
    </ListItems>
    <ListItems title="超级兵" imgFolder="home_tech">
        <ListItem name="超级野蛮人" imgSrc="0600/Super_Barbarian_thumb.png" link="super-barbarian" />
        <ListItem name="超级弓箭手" imgSrc="0606/Super_Archer_thumb.png" link="super-archer" />
        <ListItem name="超级巨人" imgSrc="0602/Super_Giant_thumb.png" link="super-giant" />
        <ListItem name="隐秘哥布林" imgSrc="0601/Sneaky_Goblin_thumb.png" link="sneaky-goblin" />
        <ListItem name="超级炸弹人" imgSrc="0603/Super_Wall_Breaker_thumb.png" link="super-wall-breaker" />
        <ListItem name="火箭气球兵" imgSrc="060b/Rocket_Balloon_thumb.png" link="rocket-balloon" />
        <ListItem name="超级法师" imgSrc="0609/Super_Wizard_thumb.png" link="super-wizard" />
        <ListItem name="超级飞龙" imgSrc="060d/Super_Dragon_thumb.png" link="super-dragon" />
        <ListItem name="地狱飞龙" imgSrc="0604/Inferno_Dragon_thumb.png" link="inferno-dragon" />
        <ListItem name="超级矿工" imgSrc="060e/Super_Miner_thumb.png" link="super-miner" />
        <ListItem name="超级大雪怪" imgSrc="0610/Super_Yeti_thumb.png" link="super-yeti" />
        <ListItem name="超级亡灵" imgSrc="0608/Super_Minion_thumb.png" link="super-minion" />
        <ListItem name="超级野猪骑士" imgSrc="060f/Super_Hog_Rider_thumb.png" link="super-hog-rider" />
        <ListItem name="超级瓦基丽武神" imgSrc="0607/Super_Valkyrie_thumb.png" link="super-valkyrie" />
        <ListItem name="超级女巫" imgSrc="0605/Super_Witch_thumb.png" link="super-witch" />
        <ListItem name="寒冰猎犬" imgSrc="060a/Ice_Hound_thumb.png" link="ice-hound" />
        <ListItem name="超级巨石投手" imgSrc="060c/Super_Bowler_thumb.png" link="super-bowler" />
    </ListItems>
    <ListItems title="小队" imgFolder="home_tech">
        <ListItem name="野蛮人弓箭手小队" imgSrc="squads/barch-squad.webp" link="barch-squad" />
        <ListItem name="巨人法师小队" imgSrc="squads/giant-wizard-squad.webp" link="giant-wizard-squad" />
        <ListItem name="炸弹人小队" imgSrc="squads/wall-breaker-squad.webp" link="wall-breaker-squad" />
        <ListItem name="亡灵小队" imgSrc="squads/minion-squad.webp" link="minion-squad" />
        <ListItem name="气球兵小队" imgSrc="squads/balloon-squad.webp" link="balloon-squad" />
        <ListItem name="女巫戈仑小队" imgSrc="squads/golem-witch-squad.webp" link="golem-witch-squad" />
        <ListItem name="野猪骑士小队" imgSrc="squads/hog-rider-squad.webp" link="hog-rider-squad" />
        <ListItem name="掘地矿工小队" imgSrc="squads/miner-squad.webp" link="miner-squad" />
        <ListItem name="天使小队" imgSrc="squads/healer-squad.webp" link="healer-squad" />
        <ListItem name="皮卡泰坦小队" imgSrc="squads/pekka-titan-squad.webp" link="pekka-titan-squad" />
        <ListItem name="飞龙小队" imgSrc="squads/dragon-squad.webp" link="dragon-squad" />
        <ListItem name="飞龙宝宝小队" imgSrc="squads/baby-dragon-squad.webp" link="baby-dragon-squad" />
    </ListItems>
    <ListItems title="法术" imgFolder="home_tech">
        <ListItem name="雷电法术" imgSrc="0100/Lightning_Spell.png" link="lightning-spell" />
        <ListItem name="疗伤法术" imgSrc="0101/Healing_Spell.png" link="healing-spell" />
        <ListItem name="狂暴法术" imgSrc="0102/Rage_Spell.png" link="rage-spell" />
        <ListItem name="弹跳法术" imgSrc="0103/Jump_Spell.png" link="jump-spell" />
        <ListItem name="冰冻法术" imgSrc="0104/Freeze_Spell.png" link="freeze-spell" />
        <ListItem name="镜像法术" imgSrc="0105/Clone_Spell.png" link="clone-spell" />
        <ListItem name="隐形法术" imgSrc="0106/Invisibility_Spell.png" link="invisibility-spell" />
        <ListItem name="回溯法术" imgSrc="0107/Recall_Spell.png" link="recall-spell" />
        <ListItem name="复苏法术" imgSrc="0108/Revive_Spell_thumb.png" link="revive-spell" />
        <ListItem name="图腾法术" imgSrc="0109/Totem_Spell_thumb.png" link="totem-spell"/>
        <ListItem name="英勇法术" imgSrc="heroic-spell/heroic-spell.webp" link="heroic-spell"/>
        <ListItem name="毒药法术" imgSrc="0180/Poison_Spell.png" link="poison-spell" />
        <ListItem name="地震法术" imgSrc="0181/Earthquake_Spell.png" link="earthquake-spell" />
        <ListItem name="急速法术" imgSrc="0182/Haste_Spell.png" link="haste-spell" />
        <ListItem name="骷髅法术" imgSrc="0183/Skeleton_Spell.png" link="skeleton-spell" />
        <ListItem name="蝙蝠法术" imgSrc="0184/Bat_Spell.png" link="bat-spell" />
        <ListItem name="蔓生法术" imgSrc="0185/Overgrowth_Spell.png" link="overgrowth-spell" />
        <ListItem name="冰障法术" imgSrc="0186/Ice_Block_Spell_thumb.png" link="ice-block-spell" />
        <ListItem name="愤怒法术" imgSrc="0187/angry-spell-info.webp" link="angry-spell" />
    </ListItems>
    <ListItems title="攻城机器" imgFolder="home_tech">
        <ListItem name="攻城战车" imgSrc="0240/Wall_Wrecker_thumb.png" link="wall-wrecker" />
        <ListItem name="攻城飞艇" imgSrc="0241/Battle_Blimp_thumb.png" link="battle-blimp" />
        <ListItem name="攻城气球" imgSrc="0242/Stone_Slammer_thumb.png" link="stone-slammer" />
        <ListItem name="攻城训练营" imgSrc="0243/Siege_Barracks_thumb.png" link="siege-barracks" />
        <ListItem name="攻城滚木车" imgSrc="0244/Log_Launcher_thumb.png" link="log-launcher" />
        <ListItem name="攻城烈焰车" imgSrc="0245/Flame_Flinger_thumb.png" link="flame-flinger" />
        <ListItem name="攻城钻机" imgSrc="0246/Battle_Drill_thumb.png" link="battle-drill" />
        <ListItem name="部队发射器" imgSrc="0247/Troop_Launcher_thumb.png" link="troop-launcher" />
        <ListItem name="空中战车" imgSrc="0248/Sky_Wagon_thumb.png" link="sky-wagon" />
    </ListItems>
    <ListItems title="非战斗人员" imgFolder="home_tech">
        <ListItem name="实验助理" imgSrc="0800/Lab_Assistant_thumb.png" link="lab-assistant" />
        <ListItem name="建筑工人学徒" imgSrc="0801/Builder%27s_Apprentice_thumb.png" link="builders-apprentice" />
        <ListItem name="炼金术士" imgSrc="0802/Alchemist_thumb.png" link="alchemist" />
    </ListItems>
</SwitchTabGroup>

<SwitchTabGroup id="cp-upgrade-town-hall" class="cp-upgrade-item">
    <ListItems title="大本及武器" imgFolder="home_buildings">
        <ListItem name="大本营" imgSrc="0400/town-hall-19.webp" link="town-hall" />
        <ListItem name="巨型特斯拉电磁塔" imgSrc="030c/Giga_Tesla_thumb.png" link="giga-tesla" />
        <ListItem name="巨型地狱之塔" imgSrc="030d/Giga_Inferno16_thumb.png" link="giga-inferno" />
        <ListItem name="地狱火炮" imgSrc="0315/Inferno_Artillery5.png" link="inferno-artillery" />
    </ListItems>
    <ListItems title="守卫" imgFolder="home_th">
        <ListItem name="远袭者" imgSrc="0840/Longshot_thumb.png" link="longshot" />
        <ListItem name="粉碎者" imgSrc="0841/Smasher_thumb.png" link="smasher" />
        <ListItem name="滚木手" imgSrc="logger/logger.webp" link="logger" />
    </ListItems>
</SwitchTabGroup>

<SwitchTabGroup id="cp-upgrade-buildings" class="cp-upgrade-item">
    <ListItems title="防御建筑" imgFolder="home_buildings">
        <ListItem name="城墙" imgSrc="0300/Wall19.png" link="walls" />
        <ListItem name="加农炮" imgSrc="0301/Cannon21.png" link="cannon" />
        <ListItem name="箭塔" imgSrc="0302/Archer_Tower21.png" link="archer-tower" />
        <ListItem name="迫击炮" imgSrc="0303/Mortar18.png" link="mortar" />
        <ListItem name="防空火箭" imgSrc="0304/Air_Defense16.png" link="air-defense" />
        <ListItem name="法师塔" imgSrc="0305/Wizard_Tower17.png" link="wizard-tower" />
        <ListItem name="空气炮" imgSrc="0306/Air_Sweeper7.png" link="air-sweeper" />
        <ListItem name="特斯拉电磁塔" imgSrc="0307/Hidden_Tesla17.png" link="hidden-tesla" />
        <ListItem name="炸弹塔" imgSrc="0308/Bomb_Tower13.png" link="bomb-tower" />
        <ListItem name="X连弩" imgSrc="0309/X-Bow12.png" link="x-bow" />
        <ListItem name="地狱之塔" imgSrc="030a/Inferno_Tower12.png" link="inferno-tower" />
        <ListItem name="天鹰火炮" imgSrc="030b/Eagle_Artillery7.png" link="eagle-artillery" />
        <ListItem name="投石炮" imgSrc="030e/Scattershot6.png" link="scattershot" />
        <ListItem name="建筑工人小屋" imgSrc="0500/Builders_Hut7.png" link="builders-hut" />
        <ListItem name="法术塔" imgSrc="0311/Spell_Tower4_Rage.png" link="spell-tower" />
        <ListItem name="巨石碑" imgSrc="0312/Monolith4.png" link="monolith" />
        <ListItem name="跳弹加农炮" imgSrc="0313/Ricochet_Cannon4.png" link="ricochet-cannon" />
        <ListItem name="多人箭塔" imgSrc="0314/Multi-Archer_Tower4.png" link="multi-archer-tower" />
        <ListItem name="火焰喷射器" imgSrc="0316/Firespitter3.png" link="firespitter" />
        <ListItem name="复合机械塔" imgSrc="0317/Multi-Gear_Tower3_LongRange.png" link="multi-gear-tower" />
        <ListItem name="超级法师塔" imgSrc="0318/Super_Wizard_Tower2.png" link="super-wizard-tower" />
        <ListItem name="复仇之塔" imgSrc="0319/Revenge_Tower2_Dormant.png" link="revenge-tower" />
        <ListItem name="尖刺塔" imgSrc="spiky-tower/spiky-tower-2.webp" link="spiky-tower" />
        <ListItem name="烟花炮手塔" imgSrc="firecracker-tower/firecracker-tower-2.webp" link="firecracker-tower" />
    </ListItems>
    <ListItems title="陷阱" imgFolder="home_buildings">
        <ListItem name="隐形炸弹" imgSrc="0380/Bomb13.png" link="bomb" />
        <ListItem name="隐形弹簧" imgSrc="0381/Spring_Trap13.png" link="spring-trap" />
        <ListItem name="空中炸弹" imgSrc="0382/Air_Bomb13.png" link="air-bomb" />
        <ListItem name="巨型炸弹" imgSrc="0383/Giant_Bomb11.png" link="giant-bomb" />
        <ListItem name="搜空地雷" imgSrc="0384/Seeking_Air_Mine7.png" link="seeking-air-mine" />
        <ListItem name="骷髅陷阱" imgSrc="0385/Skeleton_Trap5.png" link="skeleton-trap" />
        <ListItem name="飓风陷阱" imgSrc="0386/Tornado_Trap2.png" link="tornado-trap" />
        <ListItem name="终极炸弹" imgSrc="0387/Giga_Bomb4.png" link="giga-bomb" />
    </ListItems>
    <ListItems title="资源类建筑" imgFolder="home_buildings">
        <ListItem name="金矿" imgSrc="0401/Gold_Mine17.png" link="gold-mine" />
        <ListItem name="圣水收集器" imgSrc="0402/Elixir_Collector17.png" link="elixir-collector" />
        <ListItem name="暗黑重油钻井" imgSrc="0403/Dark_Elixir_Drill11.png" link="dark-elixir-drill" />
        <ListItem name="储金罐" imgSrc="0404/Gold_Storage19.png" link="gold-storage" />
        <ListItem name="圣水瓶" imgSrc="0405/Elixir_Storage19.png" link="elixir-storage" />
        <ListItem name="暗黑重油罐" imgSrc="0406/Dark_Elixir_Storage13.png" link="dark-elixir-storage" />
        <ListItem name="部落城堡" imgSrc="0407/Clan_Castle14.png" link="clan-castle" />
    </ListItems>
    <ListItems title="军事建筑" imgFolder="home_buildings">
        <ListItem name="兵营" imgSrc="0480/Army_Camp13.png" link="army-camp" />
        <ListItem name="训练营" imgSrc="0481/Barracks19.png" link="barracks" />
        <ListItem name="暗黑训练营" imgSrc="0482/Dark_Barracks12.png" link="dark-barracks" />
        <ListItem name="实验室" imgSrc="0483/Laboratory16.png" link="laboratory" />
        <ListItem name="法术工厂" imgSrc="0484/Spell_Factory9.png" link="spell-factory" />
        <ListItem name="暗黑法术工厂" imgSrc="0485/Dark_Spell_Factory7.png" link="dark-spell-factory" />
        <ListItem name="攻城机器工坊" imgSrc="0486/Workshop8.png" link="workshop" />
        <ListItem name="战宠小屋" imgSrc="0487/Pet_House12.png" link="pet-house" />
        <ListItem name="铁匠铺" imgSrc="0488/Blacksmith9.png" link="blacksmith" />
        <ListItem name="英雄殿堂" imgSrc="0489/Hero_Hall12.png" link="hero-hall" />
        <ListItem name="精制台" imgSrc="048a/Crafting_Station_thumb.png" link="crafting-station" />
        <ListItem name="守卫神殿" imgSrc="guardian-shrine/guardian-shrine.webp" link="guardian-shrine" />
        <ListItem name="小队训练营" imgSrc="squad-barracks/squad-barracks-12.webp" link="squad-barracks" />
    </ListItems>
    <ListItems title="其他建筑" imgFolder="home_buildings">
        <ListItem name="小博木屋" imgSrc="0501/B.O.Bs_Hut.png" link="bobs-hut" />
        <ListItem name="帮手小屋" imgSrc="0502/Helper_Hut.png" link="helper-hut" />
    </ListItems>
</SwitchTabGroup>