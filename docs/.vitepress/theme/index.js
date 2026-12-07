// https://vitepress.dev/guide/custom-theme
import '@/assets/style.scss';
import { setUserTheme, normalizeLink } from "@/assets/global/utils.js";
import Layout from "@/Layout.vue";
import { Dialog, Toast } from "@/components/dialog/DialogComp.vue";
import { SwitchTabs, SwitchTab, SwitchTabGroup } from "@/components/tab/TabComp.vue";
import { Pic, Vid, SmallTitle, Table, Panel, PCenter, PCaption, Resource } from "@/components/common/CommonComp.vue";
import { UnitInfo, UnitImgGroup, UnitImg, UnitProperties, UnitProperty, UnitTable, DistrictTable, BuildingNum, BuildingNumRow, Timeline, TimelineItem, TimelineRow } from "@/customized/upgrade/UnitComp.vue";
import { PostHistory, PostCopyright } from "@/customized/posts/PostComp.vue";

/*
- 延后加载 Google Analytics (GA4)，减少首屏主线程占用与早期布局抖动
 */
function setupDeferredGtag (router) {
  // SSR 阶段跳过，仅在浏览器端执行
  if (typeof window === "undefined") return;

  const GA_ID = "G-X77YZJSYGH";

  // 提前初始化 dataLayer 和占位 gtag 函数，避免脚本加载前调用报错
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function (...args) {
      window.dataLayer.push(args);
    };
  }

  let loaded = false; // 防止重复插入 gtag.js 脚本
  let timer;          // 延后加载定时器句柄

  // 实际动态插入 gtag.js 并完成 GA4 配置
  const loadGtag = () => {
    if (loaded) return;
    loaded = true;
    if (timer) {
      window.clearTimeout(timer);
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);

    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  };

  // 安排延后加载：load 后等 1500ms，或用户首次交互时提前触发
  const scheduleGtag = () => {
    timer = window.setTimeout(loadGtag, 1500);
    window.addEventListener("pointerdown", loadGtag, { once: true, passive: true });
    window.addEventListener("keydown", loadGtag, { once: true, passive: true });
    window.addEventListener("scroll", loadGtag, { once: true, passive: true });
  };

  // 兼容已加载完成和尚未加载完成的两种情况
  if (document.readyState === "complete") {
    scheduleGtag();
  } else {
    window.addEventListener("load", scheduleGtag, { once: true });
  }

  // 单页路由切换后补发 page_view，并保留原有的 onAfterRouteChange 逻辑（如关闭弹窗/隐藏网络提示）
  if (router) {
    const prevAfterRouteChange = router.onAfterRouteChange;
    router.onAfterRouteChange = async (to) => {
      if (typeof prevAfterRouteChange === "function") {
        await prevAfterRouteChange(to);
      }
      if (loaded && typeof window.gtag === "function") {
        window.gtag("config", GA_ID, { page_path: to });
      }
    };
  }
}
// 延后加载百度统计，减少首屏加载阶段干扰
function setupDeferredBaidu () {
  if (typeof window === "undefined") return;

  const HM_SRC = "https://hm.baidu.com/hm.js?fb3c5a0c37fe4b5419860a50401d1969";
  window._hmt = window._hmt || [];

  let loaded = false;
  let timer;

  const loadBaidu = () => {
    if (loaded) return;
    loaded = true;
    if (timer) {
      window.clearTimeout(timer);
    }

    const hm = document.createElement("script");
    hm.async = true;
    hm.src = HM_SRC;
    const s = document.getElementsByTagName("script")[0];
    if (s && s.parentNode) {
      s.parentNode.insertBefore(hm, s);
    } else {
      document.head.appendChild(hm);
    }
  };

  const scheduleBaidu = () => {
    timer = window.setTimeout(loadBaidu, 1500);
    window.addEventListener("pointerdown", loadBaidu, { once: true, passive: true });
    window.addEventListener("keydown", loadBaidu, { once: true, passive: true });
    window.addEventListener("scroll", loadBaidu, { once: true, passive: true });
  };

  if (document.readyState === "complete") {
    scheduleBaidu();
  } else {
    window.addEventListener("load", scheduleBaidu, { once: true });
  }
}
/*
 * 需要提前执行的代码
 */
setUserTheme();
normalizeLink();

/*
 * 主题相关的配置
 */
export default {
    Layout,
  enhanceApp ({ app, router, siteData }) {
    // 挂载延后加载的 GA4 和百度统计逻辑
    setupDeferredGtag(router);
    setupDeferredBaidu()
        /*
         * 注册全局组件
         */
        // 弹窗相关
        app.component('Dialog', Dialog);
        app.component('Toast', Toast);
        // 切换选项卡相关
        app.component('SwitchTabs', SwitchTabs);
        app.component('SwitchTab', SwitchTab);
        app.component('SwitchTabGroup', SwitchTabGroup);
        // 其他公共组件
        app.component('Pic', Pic);
        app.component('Vid', Vid);
        app.component('SmallTitle', SmallTitle);
        app.component('Table', Table);
        app.component('Panel', Panel);
        app.component('PCenter', PCenter);
        app.component('PCaption', PCaption);
        app.component('Resource', Resource);
        // 升级数据相关
        app.component('UnitInfo', UnitInfo);
        app.component('UnitImgGroup', UnitImgGroup);
        app.component('UnitImg', UnitImg);
        app.component('UnitProperties', UnitProperties);
        app.component('UnitProperty', UnitProperty);
        app.component('UnitTable', UnitTable);
        app.component('DistrictTable', DistrictTable);
        app.component('BuildingNum', BuildingNum);
        app.component('BuildingNumRow', BuildingNumRow);
        app.component('Timeline', Timeline);
        app.component('TimelineItem', TimelineItem);
        app.component('TimelineRow', TimelineRow);
        // 攻略区文章页面
        app.component('PostHistory', PostHistory);
        app.component('PostCopyright', PostCopyright);
    }
}