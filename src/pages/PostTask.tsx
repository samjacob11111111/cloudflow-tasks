import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { Sparkles, Upload, DollarSign, Clock, Users } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const PostTask = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
    workers: ""
  });

  useEffect(() => {
    // Check if user is logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("You must be logged in to post tasks");
      navigate("/auth");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from('tasks')
        .insert({
          user_id: user.id,
          title: taskData.title,
          description: taskData.description,
          budget: parseFloat(taskData.budget),
          workers_needed: parseInt(taskData.workers),
          deadline: taskData.deadline ? new Date(taskData.deadline).toISOString() : null,
          status: 'active',
          difficulty: 'Medium',
          category: 'Data Processing',
          time_estimate: '15 min',
          tasks_available: parseInt(taskData.workers)
        });

      if (error) throw error;

      toast.success("Task posted successfully!", {
        icon: <Sparkles className="h-4 w-4" />
      });

      // Reset form
      setTaskData({
        title: "",
        description: "",
        budget: "",
        deadline: "",
        workers: ""
      });

      // Navigate to my tasks
      navigate("/my-tasks");
    } catch (error: any) {
      toast.error(error.message || "Failed to post task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-hero text-primary-foreground">
              <Upload className="h-8 w-8" />
            </div>
            <h1 className="mb-3 text-4xl font-bold">Post a Task</h1>
            <p className="text-xl text-muted-foreground">
              Our AI will break it down and distribute it to workers worldwide
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card className="border-border/50 bg-gradient-card p-8 shadow-medium">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="title" className="text-base font-semibold">
                      Task Title
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g., Categorize 10,000 product images"
                      value={taskData.title}
                      onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
                      className="mt-2"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-base font-semibold">
                      Task Description
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what needs to be done, quality requirements, and any specific guidelines..."
                      value={taskData.description}
                      onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
                      className="mt-2 min-h-32"
                      required
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="budget" className="text-base font-semibold">
                        Total Budget ($)
                      </Label>
                      <Input
                        id="budget"
                        type="number"
                        placeholder="1000"
                        value={taskData.budget}
                        onChange={(e) => setTaskData({ ...taskData, budget: e.target.value })}
                        className="mt-2"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="workers" className="text-base font-semibold">
                        Workers Needed
                      </Label>
                      <Input
                        id="workers"
                        type="number"
                        placeholder="50"
                        value={taskData.workers}
                        onChange={(e) => setTaskData({ ...taskData, workers: e.target.value })}
                        className="mt-2"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="deadline" className="text-base font-semibold">
                      Deadline
                    </Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={taskData.deadline}
                      onChange={(e) => setTaskData({ ...taskData, deadline: e.target.value })}
                      className="mt-2"
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-accent text-lg shadow-medium transition-all hover:shadow-strong hover:scale-105"
                    size="lg"
                    disabled={loading}
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    {loading ? "Posting Task..." : "Submit Task for AI Processing"}
                  </Button>
                </form>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-primary/20 bg-gradient-hero p-6 text-primary-foreground shadow-medium">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold">AI-Powered Processing</h3>
                <p className="text-sm opacity-90">
                  Our AI automatically breaks your task into optimal micro-tasks, estimates completion time, and sets quality benchmarks.
                </p>
              </Card>

              <Card className="border-border/50 bg-gradient-card p-6 shadow-soft">
                <h3 className="mb-4 font-semibold">What Happens Next?</h3>
                <div className="space-y-4">
                  {[
                    { icon: Sparkles, text: "AI analyzes and breaks down your task" },
                    { icon: Users, text: "Workers are matched to micro-tasks" },
                    { icon: Clock, text: "Tasks completed in parallel" },
                    { icon: DollarSign, text: "You only pay for approved work" }
                  ].map((step, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <step.icon className="h-4 w-4" />
                      </div>
                      <p className="text-sm text-muted-foreground">{step.text}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostTask;
