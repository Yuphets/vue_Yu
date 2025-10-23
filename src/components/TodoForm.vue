<template>
<div class="card p-3 mb-3">
<form @submit.prevent="onSubmit" novalidate>
<div class="row g-2 align-items-center">
<div class="col">
<input v-model="title" :class="inputClass" placeholder="Add a new todo" class="form-control" />
</div>
<div class="col-auto">
<button :disabled="!titleTrim" class="btn btn-primary">Add</button>
</div>
</div>
<div v-if="title && title.length > 50" class="form-text text-warning">Title is long — keep it short.</div>
</form>
</div>
</template>

<script>
export default {
name: 'TodoForm',
props: {},
data() {
return { title: '' }
},
computed: {
titleTrim() { return this.title.trim().length > 0 },
// example of class binding using an object
inputClass() {
return {
'is-invalid': this.title && this.title.length > 100,
'is-valid': this.title && this.title.length > 0 && this.title.length <= 100
}
}
},
methods: {
onSubmit() {
const t = this.title.trim()
if (!t) return
this.$emit('add-todo', t) // emitting event up to parent
this.title = ''
}
}
}
</script>
