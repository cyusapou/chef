<template>
  <div>
    <header class="header">
      <button
        v-if="$route.name === 'detail'"
        class="back-btn"
        @click="$router.push('/')"
      >Go Back</button>
      <h1>ChefBox</h1>
      <input
        v-if="$route.name !== 'detail'"
        v-model="search"
        type="text"
        class="search-input"
        placeholder="Search recipes..."
      />
    </header>
    <router-view :search="search" />
  </div>
</template>

<script>
export default {
  data() {
    return {
      search: ''
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #e0f2fe;
  font-family: Arial, sans-serif;
}

.header {
  background: linear-gradient(to right, #3b82f6, #7c3aed);
  text-align: center;
  padding: 20px;
  position: relative;
}

.header h1 {
  color: white;
  font-size: 32px;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.search-input {
  width: 300px;
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  font-size: 14px;
  outline: none;
}

.back-btn {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  background-color: white;
  color: #3b82f6;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
}
</style>
