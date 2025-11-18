import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, Link } from "react-router-dom";
import { Loader2, Plus, Calendar, DollarSign, Users } from "lucide-react";
import { toast } from "sonner";

interface Task {
  id: string;
  title: string;
  description: string;
  budget: number;
  workers_needed: number;
  deadline: string | null;
  status: string;
  difficulty: string;
  category: string;
  time_estimate: string;
  tasks_available: number;
  created_at: string;
}

const MyTasks = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check if user is logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
        fetchTasks(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
        fetchTasks(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchTasks = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setTasks(data || []);
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
    active: "bg-green-500/20 text-green-500 border-green-500/30",
    completed: "bg-blue-500/20 text-blue-500 border-blue-500/30",
    cancelled: "bg-red-500/20 text-red-500 border-red-500/30"
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="mb-3 text-4xl font-bold bg-gradient-to-r from-neon-purple via-primary to-neon-cyan bg-clip-text text-transparent">
              My Work Orders
            </h1>
            <p className="text-xl text-muted-foreground">
              Manage and track your posted tasks
            </p>
          </div>
          <Button 
            asChild
            className="bg-gradient-hero hover:opacity-90 transition-opacity shadow-neon"
          >
            <Link to="/post-task">
              <Plus className="mr-2 h-4 w-4" />
              Post New Task
            </Link>
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : tasks.length === 0 ? (
          <Card className="border-border/50 bg-gradient-card p-12 text-center shadow-medium">
            <div className="mx-auto max-w-md">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-hero text-primary-foreground">
                <Plus className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-2xl font-bold">No tasks yet</h3>
              <p className="mb-6 text-muted-foreground">
                Start by posting your first task and let our AI break it down into micro-tasks
              </p>
              <Button 
                asChild
                className="bg-gradient-hero hover:opacity-90 transition-opacity shadow-neon"
              >
                <Link to="/post-task">Post Your First Task</Link>
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <Card 
                key={task.id} 
                className="border-border/50 bg-gradient-card p-6 shadow-medium hover:shadow-neon transition-all duration-300"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="border-primary/50 text-primary">
                      {task.category}
                    </Badge>
                    <Badge variant="outline" className={statusColors[task.status]}>
                      {task.status}
                    </Badge>
                  </div>
                </div>

                <h3 className="mb-2 text-xl font-bold">{task.title}</h3>
                <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                  {task.description}
                </p>

                <div className="space-y-3 border-t border-border/50 pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="h-4 w-4" />
                      Budget
                    </span>
                    <span className="font-semibold text-green-500">${task.budget.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      Workers
                    </span>
                    <span className="font-semibold">{task.workers_needed}</span>
                  </div>

                  {task.deadline && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        Deadline
                      </span>
                      <span className="font-semibold">
                        {new Date(task.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Posted</span>
                    <span className="font-semibold">
                      {new Date(task.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <Button 
                  asChild
                  variant="outline" 
                  className="mt-4 w-full border-primary/30 hover:bg-primary/10"
                >
                  <Link to={`/task/${task.id}`}>View Details</Link>
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTasks;
