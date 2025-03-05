<template>
  <div class="config">
    <el-menu
        default-active="2"
        class="menu"
        :collapse="isCollapse"
        @open="handleOpen"
        @close="handleClose"
    >
      <el-menu-item index="1" @click="toggleMenu">
        <el-icon>
          <expand v-if="isCollapse"/>
          <fold v-else/>
        </el-icon>
        <template #title>
          <span v-if="isCollapse">Expand Menu</span>
          <span v-else>Fold Menu</span>
        </template>
      </el-menu-item>
      <el-menu-item index="2">
        <el-icon>
          <edit-pen/>
        </el-icon>
        <template #title>Add Strategy</template>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import {
  Expand,
  Fold,
  EditPen,
} from '@element-plus/icons-vue'

const isCollapse = ref(true)

const toggleMenu = () => {
  isCollapse.value = !isCollapse.value
}

const handleOpen = (key, keyPath) => {
  console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  console.log(key, keyPath)
}
</script>

<style scoped>

.config {
  height: 100% !important;

  .menu:not(.el-menu--collapse) {
    width: 200px;
    height: 100%;
  }

  .menu.el-menu--collapse{
    width: 65px;
    height: 100%;
  }
}
</style>