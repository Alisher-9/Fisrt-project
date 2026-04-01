import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Download, FileText, Plus, Trash2, Save } from 'lucide-react';
import { cvData as initialCVData } from '../data/mockData';
import { toast } from 'sonner';

export function CVManagerPage() {
  const [cvData, setCvData] = useState(initialCVData);
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setCvData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setCvData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const handleSave = () => {
    toast.success('CV updated successfully!');
  };

  const handleDownloadPDF = () => {
    toast.success('PDF download started!');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">CV Manager</h1>
          <p className="text-muted-foreground">Create and manage your professional CV</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleDownloadPDF} className="gap-2">
            <Download size={18} />
            Download PDF
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Save size={18} />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor */}
        <div className="space-y-6">
          {/* Personal Info */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={cvData.fullName}
                  onChange={(e) => setCvData({ ...cvData, fullName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Professional Title</Label>
                <Input
                  id="title"
                  value={cvData.title}
                  onChange={(e) => setCvData({ ...cvData, title: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={cvData.email}
                    onChange={(e) => setCvData({ ...cvData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={cvData.phone}
                    onChange={(e) => setCvData({ ...cvData, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={cvData.location}
                  onChange={(e) => setCvData({ ...cvData, location: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={cvData.about}
                onChange={(e) => setCvData({ ...cvData, about: e.target.value })}
                className="min-h-32"
                placeholder="Write a brief introduction about yourself..."
              />
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Add a skill..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                />
                <Button onClick={handleAddSkill} size="icon">
                  <Plus size={18} />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {cvData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-2 pr-2">
                    {skill}
                    <button
                      onClick={() => handleRemoveSkill(skill)}
                      className="hover:text-destructive"
                    >
                      <Trash2 size={12} />
                    </button>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Experience</CardTitle>
                <Button variant="outline" size="sm" className="gap-2">
                  <Plus size={14} />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {cvData.experience.map((exp) => (
                <div key={exp.id} className="p-4 rounded-lg border border-border space-y-2">
                  <Input
                    value={exp.position}
                    className="font-semibold"
                    placeholder="Position"
                  />
                  <Input
                    value={exp.company}
                    placeholder="Company"
                  />
                  <Input
                    value={exp.period}
                    placeholder="Period"
                  />
                  <Textarea
                    value={exp.description}
                    placeholder="Description"
                    className="min-h-20"
                  />
                  <Button variant="ghost" size="sm" className="text-destructive">
                    <Trash2 size={14} />
                    <span className="ml-2">Remove</span>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-24 h-fit">
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText size={20} />
                  Live Preview
                </CardTitle>
                <Badge>A4 Format</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* CV Preview */}
              <div className="bg-white dark:bg-slate-900 p-12 min-h-[1000px] text-gray-900 dark:text-gray-100">
                {/* Header */}
                <div className="border-b-2 border-gray-900 dark:border-gray-100 pb-6 mb-6">
                  <h1 className="text-4xl font-bold mb-2">{cvData.fullName}</h1>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">{cvData.title}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>{cvData.email}</span>
                    <span>•</span>
                    <span>{cvData.phone}</span>
                    <span>•</span>
                    <span>{cvData.location}</span>
                  </div>
                </div>

                {/* About */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-3 uppercase tracking-wide">About</h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {cvData.about}
                  </p>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-3 uppercase tracking-wide">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {cvData.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-4 uppercase tracking-wide">Experience</h2>
                  <div className="space-y-4">
                    {cvData.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold">{exp.position}</h3>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{exp.period}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">{exp.company}</p>
                        <p className="text-gray-700 dark:text-gray-300 text-sm">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h2 className="text-xl font-bold mb-4 uppercase tracking-wide">Education</h2>
                  {cvData.education.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold">{edu.degree}</h3>
                          <p className="text-gray-600 dark:text-gray-400">{edu.school}</p>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
