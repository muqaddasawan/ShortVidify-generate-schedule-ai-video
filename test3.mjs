import { createClient } from '@supabase/supabase-js';

const client = createClient(
  'https://hmhjuvjglknrlnfrwyij.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhtaGp1dmpnbGtucmxuZnJ3eWlqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NjkzMDcsImV4cCI6MjA4OTA0NTMwN30.yUYWaXpr0FJorcUtaOkHU4oHwZvD-U6Tzlu-fI9M5aE'
);

async function test() {
  const { error: error1 } = await client.from('users').upsert({
    user_id: 'user_dummy123',
    name: 'Test',
    email: 'test@example.com'
  }, { onConflict: 'user_id' });
  console.log("Upsert Error:", error1);
}

test();
