import { createClient } from "@/lib/supabase/server"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Users, FileText, MessageSquare, TrendingUp, Eye } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch dashboard statistics
  const [solutionsCount, teamCount, resourcesCount, contactsCount] = await Promise.all([
    supabase.from("solutions").select("id", { count: "exact", head: true }),
    supabase.from("team_members").select("id", { count: "exact", head: true }),
    supabase.from("resources").select("id", { count: "exact", head: true }),
    supabase.from("contact_submissions").select("id", { count: "exact", head: true }),
  ])

  const stats = [
    {
      title: "Solutions",
      value: solutionsCount.count || 0,
      description: "Active solutions",
      icon: Settings,
      href: "/admin/solutions",
    },
    {
      title: "Team Members",
      value: teamCount.count || 0,
      description: "Team profiles",
      icon: Users,
      href: "/admin/team",
    },
    {
      title: "Resources",
      value: resourcesCount.count || 0,
      description: "Published articles",
      icon: FileText,
      href: "/admin/resources",
    },
    {
      title: "Contact Submissions",
      value: contactsCount.count || 0,
      description: "New inquiries",
      icon: MessageSquare,
      href: "/admin/contacts",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to the NEP Group admin panel</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Recent Activity
              </CardTitle>
              <CardDescription>Latest updates across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <p className="text-sm">New contact submission received</p>
                  <span className="text-xs text-muted-foreground ml-auto">2 hours ago</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <p className="text-sm">Team member profile updated</p>
                  <span className="text-xs text-muted-foreground ml-auto">1 day ago</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <p className="text-sm">New solution added</p>
                  <span className="text-xs text-muted-foreground ml-auto">3 days ago</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Quick Links
              </CardTitle>
              <CardDescription>Frequently accessed admin functions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <a href="/admin/solutions" className="block p-3 rounded-md hover:bg-muted transition-colors">
                  <p className="font-medium">Manage Solutions</p>
                  <p className="text-sm text-muted-foreground">Add, edit, or remove service offerings</p>
                </a>
                <a href="/admin/team" className="block p-3 rounded-md hover:bg-muted transition-colors">
                  <p className="font-medium">Team Management</p>
                  <p className="text-sm text-muted-foreground">Update team member profiles</p>
                </a>
                <a href="/admin/contacts" className="block p-3 rounded-md hover:bg-muted transition-colors">
                  <p className="font-medium">Contact Inquiries</p>
                  <p className="text-sm text-muted-foreground">Review and respond to submissions</p>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
