<template>
    <div class="options">
        <h1>Options Page</h1>
        <p>This is the options page of the extension</p>
        <p>{{ name }}</p>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const name = ref('i am about')
</script>

<style scoped>
.options {
    padding: 20px;
}
</style>
