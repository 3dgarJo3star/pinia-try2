<script setup>
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore();// asi se crean las instancias de las stores
const newTodo = ref('');
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">

    <div class="bg-white shadow-lg rounded-xl p-6 w-full max-w-md space-y-4">

      <h1 class="text-2xl font-bold text-gray-800">
        Lista de tareas
      </h1>

      <div class="flex gap-2">
        <input
          v-model="newTodo"
          placeholder="Nueva tarea"
          class="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>

        <button
          @click="store.addTodo(newTodo); newTodo=''"
          class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
          Agregar
        </button>
      </div>

      <p class="text-sm text-gray-500">
        Total: <span class="font-semibold">{{ store.total }}</span>
      </p>

      <ul class="space-y-2">
        <li
          v-for="(todo, index) in store.todos"
          :.key="index"
          class="flex items-center justify-between bg-gray-50 border rounded-lg px-3 py-2"
        >
          <div class="flex items-center gap-2">
            <input type="checkbox" v-model="todo.done" />

            <span :class="{ 'line-through text-gray-400': todo.done }">
              {{ todo.text }}
            </span>
          </div>

          <button
            @click="store.removeTodo(index)"
            class="text-red-500 hover:text-red-700 font-bold"
          >
            ✕
          </button>
        </li>
      </ul>

    </div>

  </div>
</template>
