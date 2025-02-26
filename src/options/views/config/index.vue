<template>
    <div class="options">
        <h1>Options Page</h1>
        <p>This is the options page
            asdfasdf of the extension asdfasdf</p>
        <p>{{ name }}</p>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const name = ref('i am config')
</script>

<style scoped>
.options {
    padding: 20px;
}
</style>