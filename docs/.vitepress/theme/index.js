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
 * 延后加载 Google Analytics (GA4)
 * - 减少首屏主线程占用与早期布局抖动，兼顾统计完整度与 PageSpeed Insights 跑分
 */
function setupDeferredGtag (router) {
  // SSR 构建阶段跳过，仅在浏览器端执行
  if (typeof window === "undefined") return;

  const GA_ID = "G-X77YZJSYGH";

  // 提前初始化 dataLayer 和占位 gtag 函数
  // 注意：必须使用 arguments 对象而非 (...args) 数组，确保新版 gtag.js 正常识别命令队列
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
  }

  let loaded = false; // 防止重复插入 gtag.js 脚本
  let timer;          // 延后加载定时器句柄

  // 实际动态插入 gtag.js 并完成 GA4 初始化配置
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

  // 直接绑定交互监听 + 2秒兜底（不再卡在 window.load，避免慢资源拖垮统计）
  timer = window.setTimeout(loadGtag, 2000);
  window.addEventListener("pointerdown", loadGtag, { once: true, passive: true });
  window.addEventListener("keydown", loadGtag, { once: true, passive: true });
  window.addEventListener("scroll", loadGtag, { once: true, passive: true });

  // 单页路由 (SPA) 切换后补发 page_view，同时保留原有的 onAfterRouteChange 逻辑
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

/*
 * 延后加载百度统计
 * - 与 GA4 保持一致的触发策略，并补充 SPA 路由切换 PV 上报
 */
function setupDeferredBaidu (router) {
  // SSR 构建阶段跳过，仅在浏览器端执行
  if (typeof window === "undefined") return;

  const HM_SRC = "https://hm.baidu.com/hm.js?fb3c5a0c37fe4b5419860a50401d1969";
  window._hmt = window._hmt || [];

  let loaded = false; // 防止重复插入 hm.js 脚本
  let timer;          // 延后加载定时器句柄

  // 实际动态插入百度统计脚本
  const loadBaidu = () => {
    if (loaded) return;
    loaded = true;
    if (timer) {
      window.clearTimeout(timer);
    }

    const hm = document.createElement("script");
    hm.async = true;
    hm.src = HM_SRC;
    document.head.appendChild(hm);
  };

  // 直接绑定交互监听 + 2秒兜底，避免被页面慢资源阻塞
  timer = window.setTimeout(loadBaidu, 2000);
  window.addEventListener("pointerdown", loadBaidu, { once: true, passive: true });
  window.addEventListener("keydown", loadBaidu, { once: true, passive: true });
  window.addEventListener("scroll", loadBaidu, { once: true, passive: true });

  // 单页路由 (SPA) 切换后补发 _trackPageview，同时保留原有的 onAfterRouteChange 逻辑
  if (router) {
    const prevAfterRouteChange = router.onAfterRouteChange;
    router.onAfterRouteChange = async (to) => {
      if (typeof prevAfterRouteChange === "function") {
        await prevAfterRouteChange(to);
      }
      if (loaded && window._hmt) {
        window._hmt.push(["_trackPageview", to]);
      }
    };
  }
}

/*
 * 延后加载 Microsoft Clarity
 * - 用于热力图与会话录屏分析；同样采用首次交互或 2 秒兜底触发以减少首屏干扰
 */
function setupDeferredClarity () {
  // SSR 构建阶段跳过，仅在浏览器端执行
  if (typeof window === "undefined") return;

  const CLARITY_ID = "zu92kx4674"; // 为 Clarity 后台的实际项目 ID

  // 初始化 clarity 占位队列，避免脚本加载前调用报错
  window.clarity =
    window.clarity ||
    function () {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };

  let loaded = false; // 防止重复插入 clarity tag 脚本
  let timer;          // 延后加载定时器句柄

  // 实际动态插入 Clarity 脚本
  const loadClarity = () => {
    if (loaded) return;
    loaded = true;
    if (timer) {
      window.clearTimeout(timer);
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${CLARITY_ID}?ref=bwt`;
    document.head.appendChild(script);
  };

  // 直接绑定交互监听 + 2秒兜底，避免影响首屏渲染与早期 PSI 跑分
  timer = window.setTimeout(loadClarity, 2000);
  window.addEventListener("pointerdown", loadClarity, { once: true, passive: true });
  window.addEventListener("keydown", loadClarity, { once: true, passive: true });
  window.addEventListener("scroll", loadClarity, { once: true, passive: true });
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
    // 挂载延后加载的 GA4、百度统计与 Microsoft Clarity
    setupDeferredGtag(router);
    setupDeferredBaidu(router);
    setupDeferredClarity();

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
};