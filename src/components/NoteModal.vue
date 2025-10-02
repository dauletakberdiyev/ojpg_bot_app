<template>
    <div 
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end md:items-center justify-center p-4"
      @click="$emit('close')"
    >
      <div 
        class="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        @click.stop
      >
        <div class="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 class="font-bold text-lg text-gray-800">Note Details</h2>
          <button
            @click="$emit('close')"
            class="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="p-6">
          <img 
            :src="note.image_url" 
            :alt="note.title"
            class="w-full h-64 object-cover rounded-xl mb-4"
          />
          
          <h3 class="text-2xl font-bold text-gray-800 mb-2">{{ note.title }}</h3>
          
          <div class="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ formatDate(note.created_at) }}
          </div>
          
          <div class="flex flex-wrap gap-2 mb-4">
            <span
              v-for="tag in note.tags"
              :key="tag"
              class="px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded-full"
            >
              {{ tag }}
            </span>
          </div>
          
          <div class="prose prose-sm max-w-none mb-6">
            <p class="text-gray-700 whitespace-pre-wrap">{{ note.content }}</p>
          </div>
          
          <div class="flex gap-3">
            <a
              :href="note.image_url"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-medium text-center transition-colors flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              View Image
            </a>
            <button
              @click="$emit('delete')"
              class="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete Note
            </button>
          </div>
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
  
  defineEmits(['close', 'delete'])
  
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