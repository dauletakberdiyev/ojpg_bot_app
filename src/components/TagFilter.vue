<template>
    <div class="bg-white border-b border-gray-200 sticky top-[140px] z-10">
      <div class="max-w-4xl mx-auto px-4 py-3">
        <div class="flex items-center gap-2 overflow-x-auto pb-2">
          <svg class="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          <button
            v-for="tag in tags"
            :key="tag"
            @click="$emit('toggle-tag', tag)"
            :class="[
              'px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
              selectedTags.includes(tag)
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            ]"
          >
            {{ tag }}
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { defineProps, defineEmits } from 'vue'
  
  defineProps({
    tags: {
      type: Array,
      required: true
    },
    selectedTags: {
      type: Array,
      required: true
    }
  })
  
  defineEmits(['toggle-tag'])
  </script>