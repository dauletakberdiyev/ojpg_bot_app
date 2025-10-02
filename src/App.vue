<template>
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <!-- Loading State -->
      <div v-if="loading" class="min-h-screen flex items-center justify-center">
        <div class="text-center">
          <div class="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p class="text-gray-600">Loading your notes...</p>
        </div>
      </div>
  
      <!-- Main App -->
      <div v-else>
        <!-- Header -->
        <div class="bg-white shadow-sm sticky top-0 z-10">
          <div class="max-w-4xl mx-auto px-4 py-4">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                  {{ userInitial }}
                </div>
                <div>
                  <h1 class="font-bold text-lg text-gray-800">My Notes</h1>
                  <p class="text-sm text-gray-500">@{{ user?.username || 'user' }}</p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm font-semibold text-gray-700">{{ notes.length }}</p>
                <p class="text-xs text-gray-500">Total Notes</p>
              </div>
            </div>
  
            <!-- Search -->
            <div class="relative">
              <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search notes by title or content..."
                class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
  
        <!-- Tags Filter -->
        <TagFilter 
          v-if="allTags.length > 0"
          :tags="allTags"
          :selected-tags="selectedTags"
          @toggle-tag="toggleTag"
        />
  
        <!-- Notes Grid -->
        <div class="max-w-4xl mx-auto px-4 py-6">
          <!-- Empty State -->
          <div v-if="filteredNotes.length === 0" class="text-center py-12">
            <div class="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-700 mb-2">No notes found</h3>
            <p class="text-gray-500">Try adjusting your search or filters</p>
          </div>
  
          <!-- Notes Grid -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NoteCard
              v-for="note in filteredNotes"
              :key="note.id"
              :note="note"
              @click="openNoteModal(note)"
              @delete="confirmDelete(note.id)"
            />
          </div>
        </div>
  
        <!-- Note Modal -->
        <NoteModal
          v-if="selectedNote"
          :note="selectedNote"
          @close="selectedNote = null"
          @delete="confirmDelete(selectedNote.id)"
        />
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import { useSupabase } from './composables/useSupabase'
  import NoteCard from './components/NoteCard.vue'
  import NoteModal from './components/NoteModal.vue'
  import TagFilter from './components/TagFilter.vue'
  
  const { fetchNotes, deleteNote } = useSupabase()
  
  // State
  const user = ref(null)
  const notes = ref([])
  const searchQuery = ref('')
  const selectedTags = ref([])
  const selectedNote = ref(null)
  const loading = ref(true)
  
  // Computed
  const userInitial = computed(() => {
    return user.value?.first_name?.[0]?.toUpperCase() || 'U'
  })
  
  const allTags = computed(() => {
    const tags = new Set()
    notes.value.forEach(note => {
      note.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  })
  
  const filteredNotes = computed(() => {
    let filtered = notes.value
  
    // Filter by search query
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      )
    }
  
    // Filter by selected tags
    if (selectedTags.value.length > 0) {
      filtered = filtered.filter(note =>
        selectedTags.value.some(tag => note.tags.includes(tag))
      )
    }
  
    return filtered
  })
  
  // Methods
  const toggleTag = (tag) => {
    const index = selectedTags.value.indexOf(tag)
    if (index > -1) {
      selectedTags.value.splice(index, 1)
    } else {
      selectedTags.value.push(tag)
    }
  }
  
  const openNoteModal = (note) => {
    selectedNote.value = note
  }
  
  const confirmDelete = async (noteId) => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.showConfirm(
        'Are you sure you want to delete this note?',
        async (confirmed) => {
          if (confirmed) {
            await handleDelete(noteId)
          }
        }
      )
    } else {
      if (confirm('Are you sure you want to delete this note?')) {
        await handleDelete(noteId)
      }
    }
  }
  
  const handleDelete = async (noteId) => {
    const { success } = await deleteNote(noteId)
    if (success) {
      notes.value = notes.value.filter(note => note.id !== noteId)
      selectedNote.value = null
      
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.showAlert('Note deleted successfully!')
      }
    } else {
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.showAlert('Failed to delete note. Please try again.')
      } else {
        alert('Failed to delete note. Please try again.')
      }
    }
  }
  
  const loadNotes = async () => {
    const { data, error } = await fetchNotes(user.value.id)
    if (!error && data) {
      notes.value = data
    }
    loading.value = false
  }
  
  // Initialize
  onMounted(() => {
    // Initialize Telegram WebApp
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp
      tg.ready()
      tg.expand()
      
      // Get user from Telegram
      user.value = tg.initDataUnsafe?.user || {
        id: 123456789,
        first_name: 'Demo',
        username: 'demo_user'
      }
      
      // Set theme
      document.body.style.backgroundColor = tg.backgroundColor || '#f0f4ff'
    } else {
      // Development mode - use mock user
      user.value = {
        id: 123456789,
        first_name: 'Demo',
        username: 'demo_user'
      }
    }
    
    loadNotes()
  })
  </script>