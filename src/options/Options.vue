<template>
    <div id="app">
        <div class="common-layout">
            <el-container>
                <el-header>
                    <el-menu :default-active="activeMenu" class="el-menu-demo" mode="horizontal" @select="handleSelect"
                        router>
                        <el-menu-item index="/home">Home</el-menu-item>
                        <el-menu-item index="/about">About</el-menu-item>
                        <el-menu-item index="/config">Config</el-menu-item>
                    </el-menu>
                </el-header>
                <el-main>
                    <router-view></router-view>
                </el-main>
            </el-container>
        </div>
    </div>
</template>

<script setup>
import { watch } from 'vue'
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = ref('')
watch(() => route.path,
    (newPath, oldPath) => {
        activeMenu.value = newPath;
    }
)
</script>

<style scoped>
.options {
    padding: 20px;
}
</style>