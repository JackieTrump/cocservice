<script setup>
import { getFileExtension, replaceFileExtension, getConvertWebpInfo} from "@/assets/global/utils.js";
import { toStaticUrl } from "@/assets/global/static-host.js";

// 组件接收的外部参数定义
const props = defineProps({
  // 静态资源所属目录路径，例如 "home_buildings/firecracker-tower"
    folder: {
        type: String,
        required: true
  },
    // 主图文件名，例如 "firecracker-tower.webp"
    imgSrc: {
        type: String,
        required: true
  },
    // 图片 alt 替代文本，用于无障碍访问与 SEO
    imgAlt: {
        type: String,
        default: ""
  },
    // 图片下方的说明文字（支持 HTML 标签）
    description: {
        type: String,
        default: null
  },
    // 是否启用小尺寸容器样式（高度 160px / 桌面端 200px）
    isSmallImg: {
        type: Boolean,
        default: false
  },
    // 默认宽度占位（560），免去逐页手动填写；特殊比例可在页面传 :width 覆盖
    width: {
        type: [Number, String],
        default: 560
    },
   // 默认高度占位（840），免去逐页手动填写；特殊比例可在页面传 :height 覆盖
    height: {
        type: [Number, String],
        default: 840
    }
});

// 拼接静态资源 CDN 基础目录路径
const linkPrefix = toStaticUrl("/upgrade/" + props.folder + "/");
// 原始图片文件名
const imgSrcOriginal = props.imgSrc;
// 提取文件后缀名（用于判断是否为非 webp 格式）
const imgExtension = getFileExtension(imgSrcOriginal);
// 判断是否需要额外生成 <source type="image/webp"> 兼容标签
const hasAdditionalSource = getConvertWebpInfo(imgExtension);
// 生成对应的 .webp 文件名及完整访问链接
const imgSrcWebp = replaceFileExtension(imgSrcOriginal, ".webp");
const imgLinkOriginal = linkPrefix + imgSrcOriginal;
const imgLinkWebp = linkPrefix + imgSrcWebp;
</script>

<template>
    <div class="cp-unit-info">
      <!-- 外层 picture 容器已通过 CSS 固定高度，防止图片加载导致页面布局偏移 (CLS) -->
        <picture :class="props.isSmallImg ? 'cp-unit-info-media cp-unit-info-media-sm' : 'cp-unit-info-media'">
          <!-- 当原图非 webp 格式时，优先提供 webp 格式资源 -->
            <source :srcset="imgLinkWebp" type="image/webp" v-if="hasAdditionalSource" />
            <!-- 主图渲染：显式声明首屏立即加载、异步解码、高优先级，并透传可选宽高 -->
            <img :src="imgLinkOriginal" :alt="props.imgAlt" loading="eager" decoding="async" fetchpriority="high" :width="props.width" :height="props.height" />
        </picture>
        <!-- 单位描述文本 -->
        <p v-if="props.description" v-html="props.description"></p>
    </div>
</template>

<style lang="scss">
@use '@/assets/mixins.scss' as *;

/* 单位主图信息卡片外层容器 */
.cp-unit-info {
    text-align: center;
    margin: 0.75rem 0;

    p {
        font-weight: 700;
    }
}

/* 主图媒体容器：移动端默认锁定 240px 高度，防止 CLS 偏移 */
.cp-unit-info-media {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 240px;

    img {
        width: auto;
        height: auto;
      /* 保持 auto 并配合 max-width/max-height，确保任何比例的原图都按真实比例缩放，绝不变形 */
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
    }
}

/* 小图模式媒体容器：移动端锁定 160px 高度 */
.cp-unit-info-media-sm {
    height: 160px;
}

/* 平板及桌面端适配：放大媒体容器锁定高度 */
@media (min-width: $cp-col-tablat) {
    .cp-unit-info-media {
        height: 300px;
    }
    
    .cp-unit-info-media-sm {
        height: 200px;
    }
}
</style>
