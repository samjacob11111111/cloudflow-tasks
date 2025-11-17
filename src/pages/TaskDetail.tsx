import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, DollarSign, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = {
    id: 1,
    title: "Label product images",
    description: "Identify and label products in e-commerce images with correct categories",
    fullDescription: "You will be shown a series of product images from an e-commerce store. Your job is to identify the main product in each image and select the most appropriate category from a list of options. Pay attention to details and ensure accuracy.",
    reward: 2.50,
    timeEstimate: "5 min",
    difficulty: "Easy",
    category: "Data Labeling",
    tasksAvailable: 450,
    instructions: [
      "View the product image carefully",
      "Select the most accurate category from the dropdown",
      "Add any relevant tags or attributes",
      "Submit your categorization",
      "Move to the next image"
    ],
    requirements: [
      "Good attention to detail",
      "Basic understanding of product categories",
      "No specialized training required"
    ],
    qualityScore: 95
  };

  const handleStartTask = () => {
    toast.success("Task started! Complete the work to earn your reward.", {
      icon: <Sparkles className="h-4 w-4" />
    });
    // In a real app, this would navigate to the actual task interface
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/browse-tasks")}
              className="mb-4"
            >
              ← Back to Tasks
            </Button>
            
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {task.category}
                  </Badge>
                  <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                    {task.difficulty}
                  </Badge>
                </div>
                <h1 className="mb-2 text-4xl font-bold">{task.title}</h1>
                <p className="text-xl text-muted-foreground">{task.description}</p>
              </div>
              
              <Card className="border-accent/20 bg-gradient-accent p-6 text-accent-foreground shadow-medium">
                <div className="text-center">
                  <div className="mb-1 text-sm font-medium">Earn</div>
                  <div className="flex items-center justify-center text-3xl font-bold">
                    <DollarSign className="h-6 w-6" />
                    {task.reward.toFixed(2)}
                  </div>
                  <div className="mt-1 text-sm opacity-90">per task</div>
                </div>
              </Card>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-border/50 bg-gradient-card p-8 shadow-medium">
                <h2 className="mb-4 text-2xl font-bold">Task Details</h2>
                <p className="mb-6 text-muted-foreground">{task.fullDescription}</p>
                
                <div className="mb-6">
                  <h3 className="mb-3 font-semibold">Instructions</h3>
                  <ol className="space-y-2">
                    {task.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {index + 1}
                        </span>
                        <span className="pt-0.5 text-muted-foreground">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="mb-3 font-semibold">Requirements</h3>
                  <ul className="space-y-2">
                    {task.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />
                        <span className="text-muted-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>

              <Button 
                onClick={handleStartTask}
                className="w-full bg-gradient-accent text-lg shadow-medium transition-all hover:shadow-strong hover:scale-105"
                size="lg"
              >
                Start Working on This Task
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <Card className="border-border/50 bg-gradient-card p-6 shadow-soft">
                <h3 className="mb-4 font-semibold">Task Stats</h3>
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Time Estimate</span>
                      <div className="flex items-center gap-1 font-semibold">
                        <Clock className="h-4 w-4" />
                        {task.timeEstimate}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Available Tasks</span>
                      <span className="font-semibold">{task.tasksAvailable}</span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Quality Score Required</span>
                      <span className="font-semibold">{task.qualityScore}%</span>
                    </div>
                    <Progress value={task.qualityScore} className="h-2" />
                  </div>
                </div>
              </Card>

              <Card className="border-primary/20 bg-primary/5 p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">AI Quality Check</h3>
                <p className="text-sm text-muted-foreground">
                  All completed tasks are automatically reviewed by our AI to ensure quality standards are met before payment.
                </p>
              </Card>

              <Card className="border-border/50 bg-gradient-card p-6 shadow-soft">
                <h3 className="mb-3 font-semibold">Estimated Earnings</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>10 tasks/hour</span>
                    <span className="font-semibold text-foreground">${(task.reward * 10).toFixed(2)}/hr</span>
                  </div>
                  <div className="flex justify-between">
                    <span>20 tasks/hour</span>
                    <span className="font-semibold text-foreground">${(task.reward * 20).toFixed(2)}/hr</span>
                  </div>
                  <div className="flex justify-between">
                    <span>30 tasks/hour</span>
                    <span className="font-semibold text-accent">${(task.reward * 30).toFixed(2)}/hr</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
