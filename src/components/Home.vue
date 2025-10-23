<template>
  <div class="home">
    <h1>Welcome to Vue App</h1>
    <p>This application demonstrates:</p>
    <ul>
      <li>Form validation with error handling</li>
      <li>API data fetching</li>
      <li>Vue Router navigation</li>
    </ul>
  </div>
</template>

<script>
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Home'
}
</script>

<style scoped>
.home {
  text-align: center;
  padding: 2rem;
}

.home h1 {
  color: #333;
  margin-bottom: 1rem;
}

.home p {
  color: #666;
  margin-bottom: 1rem;
}

.home ul {
  text-align: left;
  max-width: 400px;
  margin: 0 auto;
}

.home li {
  margin-bottom: 0.5rem;
  color: #555;
}
</style>
