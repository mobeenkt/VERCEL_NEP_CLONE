import { createClient } from "@/lib/supabase/server"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Building, Calendar, MessageSquare } from "lucide-react"

export default async function ContactSubmissionsPage() {
  const supabase = await createClient()

  const { data: submissions, error } = await supabase
    .from("contact_submissions")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching contact submissions:", error)
  }

  const getSubjectBadgeColor = (subject: string) => {
    switch (subject) {
      case "quote":
        return "bg-green-100 text-green-800"
      case "support":
        return "bg-red-100 text-red-800"
      case "partnership":
        return "bg-blue-100 text-blue-800"
      case "careers":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatSubject = (subject: string) => {
    switch (subject) {
      case "quote":
        return "Request Quote"
      case "support":
        return "Technical Support"
      case "partnership":
        return "Partnership"
      case "careers":
        return "Career Inquiry"
      default:
        return "General Inquiry"
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Contact Submissions</h1>
          <p className="text-muted-foreground">Review and manage customer inquiries</p>
        </div>

        {submissions && submissions.length > 0 ? (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <Card key={submission.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{submission.name}</CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1">
                          <Mail className="h-4 w-4" />
                          {submission.email}
                        </span>
                        {submission.phone && (
                          <span className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            {submission.phone}
                          </span>
                        )}
                        {submission.company && (
                          <span className="flex items-center gap-1">
                            <Building className="h-4 w-4" />
                            {submission.company}
                          </span>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getSubjectBadgeColor(submission.subject)}>
                        {formatSubject(submission.subject)}
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(submission.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Message
                      </h4>
                      <p className="text-muted-foreground bg-muted/50 p-3 rounded-md">{submission.message}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-accent hover:bg-accent/90">
                        <Mail className="h-4 w-4 mr-2" />
                        Reply
                      </Button>
                      <Button size="sm" variant="outline">
                        Mark as Read
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">No contact submissions yet</p>
              <p className="text-muted-foreground">Contact submissions will appear here when received.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
