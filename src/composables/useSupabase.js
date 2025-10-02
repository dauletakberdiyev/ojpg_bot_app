import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

export function useSupabase() {
  // Fetch notes for a user
  const fetchNotes = async (userId) => {
    try {
      const { data: notes, error: notesError } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (notesError) throw notesError

      // Fetch tags for all notes
      const noteIds = notes.map(note => note.id)
      const { data: tags, error: tagsError } = await supabase
        .from('note_tags')
        .select('*')
        .in('note_id', noteIds)

      if (tagsError) throw tagsError

      // Combine notes with their tags
      const notesWithTags = notes.map(note => ({
        ...note,
        tags: tags.filter(tag => tag.note_id === note.id).map(tag => tag.tag)
      }))

      return { data: notesWithTags, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  // Delete a note
  const deleteNote = async (noteId) => {
    try {
      // Tags will be deleted automatically due to CASCADE
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId)

      return { success: !error, error }
    } catch (error) {
      return { success: false, error }
    }
  }

  // Get all unique tags for a user
  const fetchUserTags = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select(`
          id,
          note_tags (tag)
        `)
        .eq('user_id', userId)

      if (error) throw error

      const allTags = new Set()
      data.forEach(note => {
        note.note_tags.forEach(tagObj => {
          allTags.add(tagObj.tag)
        })
      })

      return { data: Array.from(allTags), error: null }
    } catch (error) {
      return { data: [], error }
    }
  }

  return {
    fetchNotes,
    deleteNote,
    fetchUserTags
  }
}