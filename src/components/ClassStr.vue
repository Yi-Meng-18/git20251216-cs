<template>
    <h3>class属性绑定字符串</h3>
    <div v-bind:class = "className">梦想</div>
</template>

<script setup>
const className = 'box'
</script>

<style>
    .box{
        width: 200px;
        height: 200px;
        background-color: pink;
    }
</style>