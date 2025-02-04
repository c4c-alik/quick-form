<template>
    <div class="popup">
        <h1>{{ message }}</h1>
        <button @click="handleClick">Click Me</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hello from Vue Popup!')
const handleClick = () => {
    chrome.tabs.query({ active: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { action: "greet" });
    });
}
</script>

<style scoped>
.popup {
    width: 300px;
    padding: 20px;
}
</style>