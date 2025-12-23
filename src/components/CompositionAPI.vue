<template>
    <h3 style="color: greenyellow;">组合式API</h3>
    <div>数字，{{ number }}</div>
    <button @click="addNumber">增加1</button>
</template>

<script setup>
    import { ref } from 'vue'
    const number = ref(1)
    const addNumber = () => {
        number.value ++
    }
</script>