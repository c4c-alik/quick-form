<template>
    <div class="popup">
        <h1>{{ message }}</h1>
        <button @click="handleClick">Click Meaaa</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hello from Vue Popup!')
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
.popup {
    width: 300px;
    padding: 20px;
}
</style>