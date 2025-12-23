<template>
    <h3 style="color: red;">class属性绑定数组</h3>
    <div v-bind:class="{activeClass, borderClass}">真正的梦想为何物</div>
    <div v-bind:class="[isActive? 'activeClass' : '', borderClass]">梦想</div>
    <div v-bind:class="[{active: isActive}, borderClass]">未来</div>
</template>

<script setup>
    import { ref } from 'vue'
    const isActive = ref(true)
    const activeClass = 'active'
    const borderClass = 'border'

</script>

<style>
    .active{
        width: 100px;
        height: 10px;
        margin-bottom: 2px;
        background-color: pink;
        color: red;
    }
    .border{
        border: 2px solid black;
    }

</style>