<template>
<div class="container py-4">
<nav class="navbar navbar-expand-lg navbar-light bg-light rounded mb-4">
<div class="container-fluid">
<a class="navbar-brand" href="#">Vue To-Do Tracker</a>
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
<span class="navbar-toggler-icon"></span>
</button>
<div class="collapse navbar-collapse" id="nav">
<ul class="navbar-nav me-auto mb-2 mb-lg-0">
<li class="nav-item">
<router-link class="nav-link" to="/">Home</router-link>
</li>
<li class="nav-item">
<router-link class="nav-link" to="/about">About</router-link>
</li>
</ul>
<div class="d-flex align-items-center small text-muted">Persistent localStorage • Bootstrap</div>
</div>
</div>
</nav>


<router-view />


<footer class="text-center mt-4 text-muted">Demo • Composition API & Options API • CRUD via localStorage</footer>
</div>
</template>


<script>
export default {
name: 'App'
}
</script>
