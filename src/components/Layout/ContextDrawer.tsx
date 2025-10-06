import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { BookOpen, FileText, Users, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContextDrawerProps {
  onClose: () => void;
}

const ContextDrawer = ({ onClose }: ContextDrawerProps) => {
  const [activeTab, setActiveTab] = useState("laws");

  const lawsSources = [
    {
      title: "Wisconsin Small Business Statute 183.0401",
      description: "Formation requirements for limited liability companies",
      link: "#",
    },
    {
      title: "Federal Tax Code Section 11",
      description: "Corporate taxation and deductions",
      link: "#",
    },
    {
      title: "Business Registration Requirements",
      description: "State-specific registration procedures",
      link: "#",
    },
  ];

  const documents = [
    { title: "LLC Operating Agreement Template", type: "Template" },
    { title: "Business Plan Worksheet", type: "Worksheet" },
    { title: "Tax Filing Checklist", type: "Checklist" },
  ];

  return (
    <div className="h-full glass-panel border-l border-border/50 p-4 overflow-auto">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="laws">
            <BookOpen className="w-4 h-4 mr-2" />
            Laws
          </TabsTrigger>
          <TabsTrigger value="docs">
            <FileText className="w-4 h-4 mr-2" />
            Docs
          </TabsTrigger>
          <TabsTrigger value="community">
            <Users className="w-4 h-4 mr-2" />
            Q&A
          </TabsTrigger>
        </TabsList>

        <TabsContent value="laws" className="space-y-4">
          {lawsSources.map((law, index) => (
            <Card key={index} className="p-4 glass-panel hover-glow cursor-pointer">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm mb-1">{law.title}</h4>
                  <p className="text-xs text-muted-foreground">{law.description}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-primary flex-shrink-0" />
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="docs" className="space-y-4">
          {documents.map((doc, index) => (
            <Card key={index} className="p-4 glass-panel hover-glow cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-sm mb-1">{doc.title}</h4>
                  <span className="text-xs text-primary">{doc.type}</span>
                </div>
                <Button size="sm" variant="ghost">
                  View
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="community" className="space-y-4">
          <Card className="p-4 glass-panel">
            <p className="text-sm text-muted-foreground text-center py-8">
              Community Q&A coming soon. Connect with other users and legal professionals.
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ContextDrawer;
