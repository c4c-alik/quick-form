<template>
  <div class="config">
    <el-menu default-active="2" :collapse="isCollapse" @open="handleOpen" @close="handleClose">
      <el-menu-item index="1" @click="toggleMenu">
        <el-icon color="#388087">
          <expand v-if="isCollapse"/>
          <fold v-else/>
        </el-icon>
        <template #title>
          <span v-if="isCollapse">{{ i18n('Expand') + i18n('EnBlank') + i18n('Menu') }}</span>
          <span v-else>{{ i18n('Fold') + i18n('EnBlank') + i18n('Menu') }}</span>
        </template>
      </el-menu-item>
      <router-link to="/config/strategy?flag=true">
        <el-menu-item index="2">
          <el-icon color="#388087">
            <edit-pen/>
          </el-icon>
          <template #title>{{ i18n('Fill') + i18n('EnBlank') + i18n('Strategy') }}</template>
        </el-menu-item>
      </router-link>
      <router-link to="/config/labeltype?flag=true">
        <el-menu-item index="3">
          <el-icon color="#388087">
            <price-tag/>
          </el-icon>
          <template #title>{{ i18n('Label') + i18n('EnBlank') + i18n('Type') }}</template>
        </el-menu-item>
      </router-link>
    </el-menu>

    <div class="content" ref="contentRef">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import {
  Expand,
  Fold,
  EditPen,
  PriceTag
} from '@element-plus/icons-vue'
import {ElMenu, ElMenuItem, ElIcon} from 'element-plus'
import {i18n} from '@/i18n/index.js'

const isCollapse = ref(true)
const contentRef = ref({})

const toggleMenu = () => {
  if (isCollapse.value) {
    contentRef.value.classList.add('menu-expand')
  } else {
    contentRef.value.classList.remove('menu-expand')
  }

  isCollapse.value = !isCollapse.value
}

const handleOpen = (key, keyPath) => {
  // console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  // console.log(key, keyPath)
}
</script>

<style scoped lang="scss">
$expand-width: 200px;
$collapse-width: 65px;

.config {
  border-radius: 5px;
  height: 100% !important;
  width: 100% !important;

  position: relative;

  .el-menu {
    z-index: 1024;
    border-bottom-left-radius: 5px;

    .el-menu-item.is-active {
      background-color: $color-4 !important;
    }

    .el-menu-item:hover {
      background-color: $color-2 !important;
    }
  }

  .el-menu:not(.el-menu--collapse) {
    width: $expand-width;
    height: 100%;
  }

  .el-menu.el-menu--collapse {
    width: $collapse-width;
    height: 100%;
  }

  .content {
    width: 100%;
    height: 100%;
    box-sizing: border-box;

    position: absolute;
    top: 0;
    left: 0;

    padding-left: $collapse-width;
    transition: padding-left 0.3s ease-in-out;

    &.menu-expand {
      padding-left: $expand-width;
    }
  }
}

:deep(.el-menu) {
  --el-menu-bg-color: #{$color-1} !important;
  --el-menu-text-color: #{$color-5} !important;
  --el-menu-active-color: #{$color-1} !important;
}
</style>