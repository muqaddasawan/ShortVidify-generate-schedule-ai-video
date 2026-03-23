import { syncCurrentUser } from '@/actions/users'
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Video, Calendar, User as UserIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function DashboardPage() {
  const user = await currentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  // Ensure user is synced to Supabase when they hit the dashboard.
  // This serves as a robust fallback to webhooks.
  await syncCurrentUser()

  return (
    <div className="container mx-auto p-6 md:p-8 pt-24 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Welcome back, {user.firstName || 'User'}! Here is an overview of your projects.
          </p>
        </div>
        
        <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6">
          + New Project
        </Button>
      </div>
      
      {/* Dashboard shell for future features */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
         {/* Feature Card 1 */}
         <div className="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-white dark:bg-slate-900/50 hover:border-purple-500/30 transition-colors">
            <div className="size-10 rounded-xl bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
              <Video className="size-5" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Video Projects</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">You have no active video projects yet.</p>
         </div>

         {/* Feature Card 2 */}
         <div className="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-white dark:bg-slate-900/50 hover:border-blue-500/30 transition-colors">
            <div className="size-10 rounded-xl bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
              <Calendar className="size-5" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Scheduled Posts</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">View and manage your upcoming social media posts.</p>
         </div>
         
         {/* Feature Card 3 */}
         <div className="border border-slate-200 dark:border-white/10 rounded-2xl p-6 bg-white dark:bg-slate-900/50 hover:border-pink-500/30 transition-colors">
            <div className="size-10 rounded-xl bg-pink-100 dark:bg-pink-500/10 flex items-center justify-center text-pink-600 dark:text-pink-400 mb-4">
              <UserIcon className="size-5" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Social Accounts</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Connect your YouTube, TikTok, and Instagram accounts.</p>
         </div>
      </div>
    </div>
  )
}
