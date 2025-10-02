<template>
    <div
      class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
      @click="$emit('click')"
    >
      <div class="relative h-40 bg-gradient-to-br from-blue-400 to-indigo-500">
        <img 
          :src="note.image_url" 
          :alt="note.title"
          class="w-full h-full object-cover opacity-50"
        />
        <div class="absolute top-3 right-3">
          <button
            @click.stop="$emit('delete')"
            class="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-bold text-gray-800 mb-2 line-clamp-1">{{ note.title }}</h3>
        <p class="text-sm text-gray-600 mb-3 line-clamp-2">{{ note.content }}</p>
        <div class="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div class="flex items-center gap-1">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ formatDate(note.created_at) }}
          </div>
        </div>
        <div class="flex flex-wrap gap-1">
          <span
            v-for="tag in note.tags.slice(0, 3)"
            :key="tag"
            class="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full"
          >
            {{ tag }}
          </span>
          <span
            v-if="note.tags.length > 3"
            class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
          >
            +{{ note.tags.length - 3 }}
          </span>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { defineProps, defineEmits } from 'vue'
  
  defineProps({
    note: {
      type: Object,
      required: true
    }
  })
  
  defineEmits(['click', 'delete'])
  
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  </script>