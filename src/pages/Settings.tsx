import Layout from "@/components/Layout";
import { Settings as SettingsIcon, User, Bell, Shield, Globe, Palette, Database, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

const Settings = () => {
  const settingsSections = [
    {
      title: "Account Settings",
      description: "Manage your personal information and preferences",
      icon: User,
      color: "primary"
    },
    {
      title: "Notifications",
      description: "Control how and when you receive updates",
      icon: Bell,
      color: "secondary"
    },
    {
      title: "Privacy & Security",
      description: "Manage your privacy settings and account security",
      icon: Shield,
      color: "accent"
    },
    {
      title: "Language & Region",
      description: "Set your language and regional preferences",
      icon: Globe,
      color: "primary"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <SettingsIcon className="h-8 w-8" />
                <span className="text-lg font-semibold">Settings</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Customize Your Experience</h1>
              <p className="text-xl text-primary-lighter leading-relaxed">
                Manage your account settings, preferences, and how you interact with our platform. 
                Personalize your experience to stay connected with the causes you care about.
              </p>
            </div>
          </div>
        </section>

        {/* Settings Overview */}
        <section className="py-20">
          <div className="container px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {settingsSections.map((section, index) => (
                <Card key={index} className="text-center hover:shadow-soft transition-all duration-300 cursor-pointer group">
                  <CardHeader>
                    <div className={`
                      w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform
                      ${section.color === 'primary' ? 'bg-gradient-hero' : 
                        section.color === 'secondary' ? 'bg-gradient-hope' : 
                        'bg-gradient-warm'}
                    `}>
                      <section.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {section.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {section.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Settings Panel */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto space-y-8">
              
              {/* Account Settings */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>Account Settings</CardTitle>
                      <CardDescription>Manage your personal information and account preferences</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Display Name</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="How should we address you?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="first">First Name Only</SelectItem>
                          <SelectItem value="full">Full Name</SelectItem>
                          <SelectItem value="username">Username</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Contact Preference</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Preferred contact method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="phone">Phone</SelectItem>
                          <SelectItem value="both">Email and Phone</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Show my support publicly</Label>
                        <p className="text-sm text-muted-foreground">Allow others to see your donations and volunteer activities</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Include me in volunteer directory</Label>
                        <p className="text-sm text-muted-foreground">Let coordinators find you for relevant volunteer opportunities</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notification Settings */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-hope rounded-lg flex items-center justify-center">
                      <Bell className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>Notification Preferences</CardTitle>
                      <CardDescription>Control how and when you receive updates from us</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Program Updates</Label>
                        <p className="text-sm text-muted-foreground">News about programs you support or volunteer for</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Emergency Alerts</Label>
                        <p className="text-sm text-muted-foreground">Urgent notifications about disaster response and emergency needs</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Impact Reports</Label>
                        <p className="text-sm text-muted-foreground">Monthly reports showing how your support is making a difference</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Volunteer Opportunities</Label>
                        <p className="text-sm text-muted-foreground">Notifications about new volunteer opportunities matching your interests</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Fundraising Campaigns</Label>
                        <p className="text-sm text-muted-foreground">Updates about special fundraising campaigns and matching opportunities</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label>Notification Frequency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="How often should we send updates?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="daily">Daily Digest</SelectItem>
                        <SelectItem value="weekly">Weekly Summary</SelectItem>
                        <SelectItem value="monthly">Monthly Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Privacy & Security */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-warm rounded-lg flex items-center justify-center">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>Privacy & Security</CardTitle>
                      <CardDescription>Manage your privacy settings and account security</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Data Analytics</Label>
                        <p className="text-sm text-muted-foreground">Help us improve by sharing anonymous usage data</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Marketing Communications</Label>
                        <p className="text-sm text-muted-foreground">Receive promotional emails about events and campaigns</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Third-party Sharing</Label>
                        <p className="text-sm text-muted-foreground">Allow sharing your contact info with partner organizations</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <Button variant="outline" className="w-full justify-start">
                      <Shield className="mr-2 h-4 w-4" />
                      Change Password
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="mr-2 h-4 w-4" />
                      Download My Data
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Language & Region */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                      <Globe className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>Language & Region</CardTitle>
                      <CardDescription>Set your language and regional preferences</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Language</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="fr">Français</SelectItem>
                          <SelectItem value="de">Deutsch</SelectItem>
                          <SelectItem value="pt">Português</SelectItem>
                          <SelectItem value="ar">العربية</SelectItem>
                          <SelectItem value="zh">中文</SelectItem>
                          <SelectItem value="hi">हिन्दी</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Time Zone</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your time zone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                          <SelectItem value="mst">Mountain Time (MST)</SelectItem>
                          <SelectItem value="cst">Central Time (CST)</SelectItem>
                          <SelectItem value="est">Eastern Time (EST)</SelectItem>
                          <SelectItem value="utc">UTC</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Regional Focus</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Which regions interest you most?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="local">My Local Community</SelectItem>
                        <SelectItem value="national">National Programs</SelectItem>
                        <SelectItem value="international">International Aid</SelectItem>
                        <SelectItem value="all">All Regions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Save Settings */}
              <div className="flex justify-end space-x-4">
                <Button variant="outline">Cancel Changes</Button>
                <Button className="bg-gradient-hero">Save Settings</Button>
              </div>

            </div>
          </div>
        </section>

        {/* Account Management */}
        <section className="py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto">
              <Card className="border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-destructive">Account Management</CardTitle>
                  <CardDescription>
                    Manage your account status or request account deletion
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                      Deactivate Account
                    </Button>
                    <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                      Request Account Deletion
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Account deactivation is reversible, but deletion is permanent. 
                    Contact support if you need help with your account.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Settings;