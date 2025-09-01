import { createClient } from "@/lib/supabase/server"
import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Linkedin, Users } from "lucide-react"
import Link from "next/link"

export default async function TeamPage() {
  const supabase = await createClient()

  const { data: teamMembers, error } = await supabase
    .from("team_members")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching team members:", error)
  }

  const breadcrumbs = [{ label: "Our Team" }]

  return (
    <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
      <PageHeader
        title="Meet Our Team"
        description="The experts behind NEP Group's success. Our team combines decades of broadcast industry experience with cutting-edge technical expertise."
        backgroundImage="/team-collaboration-background.png"
      />

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {teamMembers && teamMembers.length > 0 ? (
            <>
              {/* Featured Team Members */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-foreground text-center mb-12">Leadership Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {teamMembers
                    .filter((member) => member.featured)
                    .map((member) => (
                      <Card key={member.id} className="group hover:shadow-lg transition-all duration-300">
                        <CardHeader className="text-center pb-4">
                          <div className="mx-auto w-32 h-32 bg-muted rounded-full flex items-center justify-center mb-4 overflow-hidden">
                            {member.image_url ? (
                              <img
                                src={member.image_url || "/placeholder.svg"}
                                alt={member.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Users className="h-16 w-16 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex items-center justify-center gap-2 mb-2">
                            <CardTitle className="text-xl font-semibold">{member.name}</CardTitle>
                            <Badge variant="secondary" className="bg-accent/10 text-accent">
                              Leadership
                            </Badge>
                          </div>
                          <CardDescription className="text-accent font-medium">{member.position}</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                          <p className="text-muted-foreground mb-6 text-pretty">{member.bio}</p>
                          <div className="flex justify-center space-x-4">
                            {member.email && (
                              <Link href={`mailto:${member.email}`}>
                                <Button variant="ghost" size="sm" className="text-accent hover:bg-accent/10">
                                  <Mail className="h-4 w-4" />
                                </Button>
                              </Link>
                            )}
                            {member.linkedin_url && (
                              <Link href={member.linkedin_url} target="_blank" rel="noopener noreferrer">
                                <Button variant="ghost" size="sm" className="text-accent hover:bg-accent/10">
                                  <Linkedin className="h-4 w-4" />
                                </Button>
                              </Link>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>

              {/* Other Team Members */}
              {teamMembers.filter((member) => !member.featured).length > 0 && (
                <div>
                  <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Team</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {teamMembers
                      .filter((member) => !member.featured)
                      .map((member) => (
                        <Card key={member.id} className="group hover:shadow-lg transition-all duration-300">
                          <CardHeader className="text-center pb-4">
                            <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4 overflow-hidden">
                              {member.image_url ? (
                                <img
                                  src={member.image_url || "/placeholder.svg"}
                                  alt={member.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Users className="h-12 w-12 text-muted-foreground" />
                              )}
                            </div>
                            <CardTitle className="text-lg font-semibold">{member.name}</CardTitle>
                            <CardDescription className="text-accent font-medium">{member.position}</CardDescription>
                          </CardHeader>
                          <CardContent className="text-center">
                            {member.bio && (
                              <p className="text-sm text-muted-foreground mb-4 text-pretty">{member.bio}</p>
                            )}
                            <div className="flex justify-center space-x-2">
                              {member.email && (
                                <Link href={`mailto:${member.email}`}>
                                  <Button variant="ghost" size="sm" className="text-accent hover:bg-accent/10">
                                    <Mail className="h-4 w-4" />
                                  </Button>
                                </Link>
                              )}
                              {member.linkedin_url && (
                                <Link href={member.linkedin_url} target="_blank" rel="noopener noreferrer">
                                  <Button variant="ghost" size="sm" className="text-accent hover:bg-accent/10">
                                    <Linkedin className="h-4 w-4" />
                                  </Button>
                                </Link>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Team information will be available soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Join Our Team</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for broadcast excellence and innovation.
          </p>
          <Link href="/careers">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              View Open Positions
            </Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
