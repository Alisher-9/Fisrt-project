import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Save, Info } from 'lucide-react';
import { siteSettings as initialSettings } from '../data/mockData';
import { toast } from 'sonner';

export function SiteSettingsPage() {
  const [settings, setSettings] = useState(initialSettings);

  const handleSave = () => {
    toast.success('Settings saved successfully!', {
      description: 'Your changes have been applied to the live site.'
    });
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Site Settings</h1>
          <p className="text-muted-foreground">Manage your portfolio website content</p>
        </div>
        <Button onClick={handleSave} className="gap-2">
          <Save size={18} />
          Save Changes
        </Button>
      </div>

      {/* Hero Section */}
      <Card>
        <CardHeader>
          <CardTitle>Hero Section</CardTitle>
          <p className="text-sm text-muted-foreground">
            This content appears on your homepage header
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="heroTitle">Hero Title</Label>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Info size={12} />
                <span>Home → Hero section</span>
              </div>
            </div>
            <Input
              id="heroTitle"
              value={settings.heroTitle}
              onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
              placeholder="Your main headline"
              className="text-lg"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Info size={12} />
                <span>Home → Hero section</span>
              </div>
            </div>
            <Input
              id="heroSubtitle"
              value={settings.heroSubtitle}
              onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
              placeholder="Supporting text"
            />
          </div>
        </CardContent>
      </Card>

      {/* About Section */}
      <Card>
        <CardHeader>
          <CardTitle>About Section</CardTitle>
          <p className="text-sm text-muted-foreground">
            Tell visitors about yourself
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="aboutText">About Text</Label>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Info size={12} />
                <span>Home → About section</span>
              </div>
            </div>
            <Textarea
              id="aboutText"
              value={settings.aboutText}
              onChange={(e) => setSettings({ ...settings, aboutText: e.target.value })}
              placeholder="Write about yourself..."
              className="min-h-32"
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
          <p className="text-sm text-muted-foreground">
            How visitors can reach you
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email Address</Label>
              <Input
                id="contactEmail"
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                placeholder="your.email@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Phone Number</Label>
              <Input
                id="contactPhone"
                value={settings.contactPhone}
                onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card>
        <CardHeader>
          <CardTitle>Social Media Links</CardTitle>
          <p className="text-sm text-muted-foreground">
            Connect your social profiles
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="github">GitHub</Label>
            <Input
              id="github"
              type="url"
              value={settings.socialLinks.github}
              onChange={(e) => setSettings({ 
                ...settings, 
                socialLinks: { ...settings.socialLinks, github: e.target.value }
              })}
              placeholder="https://github.com/username"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input
              id="linkedin"
              type="url"
              value={settings.socialLinks.linkedin}
              onChange={(e) => setSettings({ 
                ...settings, 
                socialLinks: { ...settings.socialLinks, linkedin: e.target.value }
              })}
              placeholder="https://linkedin.com/in/username"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="twitter">Twitter</Label>
            <Input
              id="twitter"
              type="url"
              value={settings.socialLinks.twitter}
              onChange={(e) => setSettings({ 
                ...settings, 
                socialLinks: { ...settings.socialLinks, twitter: e.target.value }
              })}
              placeholder="https://twitter.com/username"
            />
          </div>
        </CardContent>
      </Card>

      {/* SEO Settings */}
      <Card>
        <CardHeader>
          <CardTitle>SEO & Meta</CardTitle>
          <p className="text-sm text-muted-foreground">
            Optimize your site for search engines
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input
              id="metaTitle"
              placeholder="Your Portfolio | Full-Stack Developer"
            />
            <p className="text-xs text-muted-foreground">
              Appears in search results and browser tabs (50-60 characters recommended)
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="metaDescription">Meta Description</Label>
            <Textarea
              id="metaDescription"
              placeholder="Professional portfolio showcasing web development projects..."
              className="min-h-20"
            />
            <p className="text-xs text-muted-foreground">
              Brief description for search results (150-160 characters recommended)
            </p>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg" className="gap-2">
          <Save size={18} />
          Save All Changes
        </Button>
      </div>
    </div>
  );
}
