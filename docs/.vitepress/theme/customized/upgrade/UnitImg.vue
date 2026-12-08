<script setup>
import { onMounted, ref, nextTick, computed } from "vue";
import { useData } from "vitepress";
import { getFileExtension, replaceFileExtension, getConvertWebpInfo} from "@/assets/global/utils.js";
import { toStaticUrl } from "@/assets/global/static-host.js";

const props = defineProps({
    imgTitle: {
        type: String,
        required: true
    },
    imgSrc: {
        type: String,
        required: true
    },
    imgHd: {
        type: String,
        default: null
    }
});

const { frontmatter } = useData();
const imgAlt = computed(() => {
    const unit = frontmatter.value.navTitle || "";
    const title = String(props.imgTitle).replace(/\s+/g, "");
    return unit ? unit + title : title;
});
// 可见标题：连字符两侧的空格去掉，数字与汉字之间保留
const displayTitle = computed(() => String(props.imgTitle).replace(/\s+/g, ""));
const imgItemRef = ref();
const imgSrcOriginal = props.imgSrc;
const imgExtension = getFileExtension(imgSrcOriginal);
const hasAdditionalSource = getConvertWebpInfo(imgExtension);

onMounted(() => {
    // 确定图片链接
    const refDom = imgItemRef.value;
    const folder = refDom.parentNode.getAttribute("data-folder");
    const linkPrefix = toStaticUrl("/upgrade/" + folder + "/");
    
    const imgSrcWebp = replaceFileExtension(imgSrcOriginal, ".webp");
    const imgLinkOriginal = linkPrefix + imgSrcOriginal;
    const imgLinkWebp = linkPrefix + imgSrcWebp;

    // 将图片链接写入 src
    nextTick(() => {
        const pictureDom = refDom.querySelector("picture");
        pictureDom.querySelector("img").setAttribute("src", imgLinkOriginal);
        if (hasAdditionalSource) {
            pictureDom.querySelector("source").setAttribute("srcset", imgLinkWebp);
        }
      if (props.imgHd) {
        // [修改] 仅在存在高清图文件名时拼接高清地址，避免空值产生无意义路径
          const imgLinkHd = linkPrefix + props.imgHd;
           pictureDom.querySelector("img").setAttribute("data-src-hd", imgLinkHd);
        }
    });
});
</script>

<template>
    <div class="cp-unit-img-item" ref="imgItemRef">
        <div class="cp-unit-img-title">{{ displayTitle }}</div>
        <!-- 响应式图片容器：等级图位于页面大图的下方，保持 lazy 懒加载并加入 async 异步解码 -->
        <picture>
            <source srcset="" type="image/webp" v-if="hasAdditionalSource" />
            <img loading="lazy" decoding="async" class="cp-unit-img" src="" :alt="imgAlt" />
        </picture>
    </div>
</template>

<style lang="scss">
@use '@/assets/mixins.scss' as *;

.cp-unit-img-item {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    width: 5rem;
    min-height: 6rem;
    margin-right: 0.5rem;
    margin-bottom: 0.5rem;
}

@media (min-width: $cp-col-tablat) {
    .cp-unit-img-item {
        margin-right: 0.75rem;
        margin-bottom: 0.75rem;
    }
}

.cp-unit-img-title {
    margin-bottom: 0.125rem;
}

.cp-unit-img {
    width: auto;
    height: auto;
    max-width: 5rem;
    max-height: 6rem;
}
</style>