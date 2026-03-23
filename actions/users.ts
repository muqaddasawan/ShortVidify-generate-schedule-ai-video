'use server'

import { currentUser } from '@clerk/nextjs/server'
import { createClient } from '@supabase/supabase-js'

export async function syncCurrentUser() {
  try {
    const user = await currentUser()
    
    if (!user) {
      return { success: false, error: 'User not found in Clerk' }
    }
    
    // Fallbacks for missing data
    const email = user.emailAddresses?.[0]?.emailAddress ?? ''
    const name = [user.firstName, user.lastName].filter(Boolean).join(' ') || 'User'
    
    // Initialize Supabase admin client to bypass RLS
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    // Check if the user already exists using user_id
    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (!existingUser) {
      // Insert the user if they don't exist
      const { error } = await supabaseAdmin
        .from('users')
        .insert({
          user_id: user.id,
          email,
          name,
        })

      if (error) {
        console.error('Error syncing user to Supabase:', error)
        return { success: false, error: error.message }
      }
    }
    
    return { success: true }
  } catch (err) {
    console.error('Unexpected error during user sync:', err)
    return { success: false, error: 'Internal Server Error' }
  }
}
