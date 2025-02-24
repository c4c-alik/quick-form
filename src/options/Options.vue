<template>
    <div id="app">
        <el-container>
            <el-header class="menu-bar">
                <el-menu :default-active="activeMenu" class="menu" mode="horizontal" @select="handleSelect"
                    background-color="#224b5f" text-color="#ffffff" active-text-color="#ffd700" router>
                    <div class="base-menu">
                        <el-menu-item class="menu-tab" index="/home">
                            <img src="../../public/icons/icon32.png" alt="Quick Form" />
                            <span class="logo-font">Quick-Form</span>
                        </el-menu-item>
                        <el-menu-item class="menu-tab" index="/about">About</el-menu-item>
                        <el-menu-item class="menu-tab" index="/config">Config</el-menu-item>
                    </div>
                    <el-menu-item class="menu-tab" @click="subscribe">Login</el-menu-item>
                </el-menu>
            </el-header>
            <el-main>
                <router-view></router-view>
            </el-main>
        </el-container>
    </div>
</template>

<script setup>
import { watch } from 'vue'
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const subscribe = () => {
    window.open("http://localhost:3000/quickform", '_blank')
}

/**
 * 监控地址栏，并反向更新activeMenu
 */
const route = useRoute()
const activeMenu = ref('')
watch(() => route.path,
    (newPath, oldPath) => {
        activeMenu.value = newPath;
    }
)
</script>

<style scoped>
.menu-bar {
    padding: 0;
}

.menu-bar .menu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%
}

.base-menu {
    display: flex;
    align-items: center;
}

.menu-tab {
    font-weight: 500;
}

.logo-font {
    font-style: italic;
    font-weight: 700;
    margin-left: 10px;
    font-size: 1.3em;
}
</style>