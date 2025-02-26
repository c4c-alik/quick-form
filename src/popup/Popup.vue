<template>
    <div class="popup" id="app">
        <el-container>
            <el-aside width="200px">
                <el-menu default-active="2" class="el-menu-vertical-demo" :collapse="isCollapse" @open="handleOpen"
                    background-color="#224b5f" text-color="#ffffff" active-text-color="#ffd700" @close="handleClose">
                    <el-menu-item index="1">
                        <router-link to="/config">
                            <el-icon><icon-menu /></el-icon>
                        </router-link>
                        <template #title>Config</template>
                    </el-menu-item>
                    <el-menu-item index="2">
                        <router-link to="/about">
                            <el-icon>
                                <document />
                            </el-icon>
                        </router-link>
                        <template #title>About</template>
                    </el-menu-item>
                    <el-menu-item @click="subscribe">
                        <el-icon>
                            <setting />
                        </el-icon>
                        <template #title>Login</template>
                    </el-menu-item>
                </el-menu>
            </el-aside>
            <el-container>
                <el-header>
                    <router-link to="/home" class="logo" style="display: flex; align-items: center; color: #ffffff">
                        <img src="../../public/icons/icon32.png" alt="Quick Form" />
                        <span class="logo-font">Quick-Form</span>
                    </router-link>
                </el-header>
                <el-main style="border: 1px solid orchid;">
                    <router-view></router-view>
                </el-main>
                <el-footer>Footer</el-footer>
            </el-container>
        </el-container>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import {
    Document,
    Menu as IconMenu,
    Location,
    Setting,
} from '@element-plus/icons-vue'

const isCollapse = ref(true)
const handleOpen = (key, keyPath) => {
    console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
    console.log(key, keyPath)
}

const subscribe = () => {
    console.log('subscribe')
}

const handleClick = () => {
    chrome.tabs.query({ active: true }, (tabs) => {

        // 策略
        const data = {}

        // 发送策略
        chrome.tabs.sendMessage(tabs[0].id, {
            action: "greet",
            data
        }, (response) => {
            if (chrome.runtime.lastError) {
                console.error("[quick-form] message send error:", chrome.runtime.lastError);
                return;
            }
            console.log("[quick-form] recived message from content script:", response);
        });
    });
}
</script>

<style scoped>
.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 200px;
    min-height: 400px;
}

.popup {
    width: 400px;
    height: 600px;
}

.menu-bar {
    padding: 0;
    background-color: #224b5f;
    width: 100%;

    display: flex;
}

.menu-bar .menu {
    height: 100%;
    width: 100%;

    display: flex;
    flex-flow: 1;
    justify-content: end;
    align-items: center;
}

.menu-tab {
    font-weight: 500;
}

.logo {
    display: flex;
    align-items: center;
    color: rgb(255, 255, 255);
    padding-left: 20px;
}

.logo-font {
    font-style: italic;
    font-weight: 700;
    margin-left: 10px;
    font-size: 1.3em;
    white-space: nowrap;
}
</style>