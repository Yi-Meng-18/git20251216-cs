<template>
    <h3 style="color: greenyellow;">选项式API</h3>
    <div>数字，{{ number }}</div>
    <button @click="number += 10">增加10</button>
</template>

<script>
export default {
  data() {
    return {
      number: 10
    }
  },
  methods: {
    addNumber() {
      this.number ++
    }
  }
}
</script>