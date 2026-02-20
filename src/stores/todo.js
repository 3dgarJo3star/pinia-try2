import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref([]);

  const total = computed(() => todos.value.length);


  // actions 
  function addTodo(text) {
    todos.value.push({
        text,
        done: false  
    });
  }

  function toogleTodo(todo) {
    todo.done = !todo.done;
  }

  function removeTodo(index) {
    todos.value.splice(index, 1)
  }

  return{
    todos,
    total,
    addTodo,
    toogleTodo,
    removeTodo
  }
});
