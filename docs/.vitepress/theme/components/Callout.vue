<script setup>
const props = defineProps({
    type: {
        type: String,
        default: ""
    }
});

let calloutClass = "cp-callout cp-callout-";
//  移除 Emoji 变量 calloutIcon，改由模板内联 SVG 渲染以支持颜色控制
switch (props.type) {
    case "success":
        calloutClass += "success";
        break;
    case "warning":
        calloutClass += "warning";
        break;
    case "error":
        calloutClass += "error";
        break;
    default:
        calloutClass += "info";
}
</script>

<template>
    <div :class="calloutClass">
        <!--  替换原 Emoji 插值，改用单文件内联 SVG 并通过 currentColor 继承颜色 -->
        <div class="cp-callout-icon" v-if="props.type === 'success'">
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="cp-icon" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
        </div>
        <!-- warning 内联 SVG -->
        <div class="cp-callout-icon" v-else-if="props.type === 'warning'">
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="cp-icon" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
        </div>
        <!-- error 内联 SVG -->
        <div class="cp-callout-icon" v-else-if="props.type === 'error'">
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="cp-icon" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
        </div>
        <!-- info/默认内联 SVG -->
        <div class="cp-callout-icon" v-else>
            <svg xmlns="http://www.w3.org/2000/svg" class="cp-icon" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
            </svg>
        </div>
        <div class="cp-callout-content">
            <slot></slot>
        </div>
    </div>
</template>

<style lang="scss">
.cp-callout {
    display: flex;
    align-items: center; // 改为垂直居中，替代难看的底部对齐
    padding: 0.5rem 0.75rem;
    margin: 1rem 0;
    border-radius: 0.5rem;

    a {
        /* 提示框里的链接加上下划线，方便视力障碍人士认出链接 */
        color: rgb(0, 95, 204);
        text-decoration: underline;
        border-radius: 0.25rem;
        padding: 0.25rem 0.125rem;
    }

    a:hover, a:focus {
        outline: 0.1rem solid var(--cp-primary-light);
    }
}

.cp-theme-dark .cp-callout {
    a {
        color: rgb(135, 206, 235);

        &:focus {
            outline: 0.1rem solid var(--cp-primary-dark);
        }
    }
}

/* 提示信息的基本样式 */
.cp-callout-icon {
    font-size: 1.125rem;
    margin-right: 0.35rem; //  微调 SVG 图标与正文的间距
    flex-shrink: 0; //防止窄屏图标被压扁
    color: var(--cp-info-text-light); // 默认走 info 语义色
    margin-top: 0; // 清除历史顶部偏移，交由 flex 居中接管

    .cp-icon {
       width: 1.5rem; // 对齐开源编译产物的 24px 量级（1rem = 16px 时）      
        height: 1.5rem; // 保持 1:1 比例
        display: block; // 避免行内基线缝隙
        stroke: currentColor; // 覆盖全局 .cp-icon 的 stroke，继承状态语义色
        cursor: unset; // 提示图标不可点击
    }
}

.cp-theme-dark .cp-callout-icon { // 暗色模式默认 info 语义色
    color: var(--cp-info-text-dark);
}

.cp-callout-content {
    color: var(--cp-info-text-light);

    p, div, ul, li {
        color: var(--cp-info-text-light);
    }

    p, div, ul {
        margin-top: 0;
        margin-bottom: 0;
    }

    li {
        margin-top: 0.25rem;
        margin-bottom: 0.25rem;
    }
}

.cp-theme-dark .cp-callout-content {
    color: var(--cp-info-text-dark);
    
    p, div, ul, li {
        color: var(--cp-info-text-dark);
    }
}

/* 不同类型的提示信息样式 */
.cp-callout-info {
    background-color: var(--cp-info-bg-light);
    border: var(--cp-info-border-light);
}

.cp-theme-dark .cp-callout-info {
    background-color: var(--cp-info-bg-dark);
    border: var(--cp-info-border-dark);
}

.cp-callout-success {
    background-color: var(--cp-success-bg-light);
    border: var(--cp-success-border-light);

    .cp-callout-icon { // success 图标同步主题色
        color: var(--cp-success-text-light);
    }

    .cp-callout-content {
        color: var(--cp-success-text-light);

        p, div, li {
            color: var(--cp-success-text-light);
        }
    }
}

.cp-theme-dark .cp-callout-success {
    background-color: var(--cp-success-bg-dark);
    border: var(--cp-success-border-dark);

    .cp-callout-icon { // 暗色模式 success 图标同步主题色
        color: var(--cp-success-text-dark);
    }

    .cp-callout-content {
        color: var(--cp-success-text-dark);

        p, div, li {
            color: var(--cp-success-text-dark);
        }
    }
}

.cp-callout-warning {
    background-color: var(--cp-warning-bg-light);
    border: var(--cp-warning-border-light);

    .cp-callout-icon { // warning 图标同步主题色
        color: var(--cp-warning-text-light);
    }

    .cp-callout-content {
        color: var(--cp-warning-text-light);

        p, div, li {
            color: var(--cp-warning-text-light);
        }
    }
}

.cp-theme-dark .cp-callout-warning {
    background-color: var(--cp-warning-bg-dark);
    border: var(--cp-warning-border-dark);

    .cp-callout-icon { // 暗色模式 warning 图标同步主题色
        color: var(--cp-warning-text-dark);
    }

    .cp-callout-content {
        color: var(--cp-warning-text-dark);

        p, div, li {
            color: var(--cp-warning-text-dark);
        }
    }
}

.cp-callout-error {
    background-color: var(--cp-error-bg-light);
    border: var(--cp-error-border-light);

    .cp-callout-icon { // error 图标同步主题色
        color: var(--cp-error-text-light);
    }

    .cp-callout-content {
        color: var(--cp-error-text-light);

        p, div, li {
            color: var(--cp-error-text-light);
        }
    }
}

.cp-theme-dark .cp-callout-error {
    background-color: var(--cp-error-bg-dark);
    border: var(--cp-error-border-dark);

    .cp-callout-icon { // 暗色模式 error 图标同步主题色
        color: var(--cp-error-text-dark);
    }

    .cp-callout-content {
        color: var(--cp-error-text-dark);

        p, div, li {
            color: var(--cp-error-text-dark);
        }
    }
}

/* 攻略区文章的额外标记 */
.cp-callout.cp-callout-post-mark {
    transform: translateY(-0.5rem);
}

/* 旧版浏览器的提示信息 */
.cp-callout.cp-callout-old-browser {
    margin-bottom: -0.5rem;
}
</style>