<template>
<li class="list-group-item d-flex justify-content-between align-items-center">
<div>
<input class="form-check-input me-2" type="checkbox" :checked="todo.done" @change="$emit('toggle', todo.id)" />
<span :class="{ 'text-decoration-line-through': todo.done }">{{ todo.title }}</span>
<small class="text-muted ms-2">(id: {{ todo.id }})</small>
</div>
<div>
<button class="btn btn-sm btn-outline-danger" @click="$emit('delete', todo.id)">Delete</button>
</div>
</li>
</template>

<script>
export default {
name: 'TodoItem',
props: { todo: { type: Object, required: true } }
}
</script>
