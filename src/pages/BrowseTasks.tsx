import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, DollarSign, Star, TrendingUp } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

const mockTasks = [
  {
    id: 1,
    title: "Label product images",
    description: "Identify and label products in e-commerce images with correct categories",
    reward: 2.50,
    timeEstimate: "5 min",
    difficulty: "Easy",
    category: "Data Labeling",
    tasksAvailable: 450
  },
  {
    id: 2,
    title: "Verify business addresses",
    description: "Confirm the accuracy of business addresses through online research",
    reward: 3.00,
    timeEstimate: "8 min",
    difficulty: "Easy",
    category: "Data Verification",
    tasksAvailable: 280
  },
  {
    id: 3,
    title: "Transcribe audio clips",
    description: "Accurately transcribe short audio clips (30-60 seconds) into text",
    reward: 4.50,
    timeEstimate: "10 min",
    difficulty: "Medium",
    category: "Transcription",
    tasksAvailable: 620
  },
  {
    id: 4,
    title: "Moderate content",
    description: "Review and flag inappropriate content based on community guidelines",
    reward: 5.00,
    timeEstimate: "3 min",
    difficulty: "Medium",
    category: "Content Moderation",
    tasksAvailable: 890
  },
  {
    id: 5,
    title: "Translate short phrases",
    description: "Translate common phrases from English to Spanish with cultural context",
    reward: 6.00,
    timeEstimate: "12 min",
    difficulty: "Hard",
    category: "Translation",
    tasksAvailable: 125
  },
  {
    id: 6,
    title: "Categorize customer feedback",
    description: "Analyze customer reviews and categorize them by sentiment and topic",
    reward: 3.50,
    timeEstimate: "7 min",
    difficulty: "Medium",
    category: "Data Analysis",
    tasksAvailable: 340
  }
];

const difficultyColors = {
  Easy: "bg-green-500/10 text-green-600 border-green-500/20",
  Medium: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  Hard: "bg-red-500/10 text-red-600 border-red-500/20"
};

const BrowseTasks = () => {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="mb-3 text-4xl font-bold">Available Micro-Tasks</h1>
          <p className="text-xl text-muted-foreground">
            Pick tasks, complete them, and earn money instantly
          </p>
        </div>

        {/* Stats Bar */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Card className="border-border/50 bg-gradient-card p-4 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">2,705</div>
                <div className="text-sm text-muted-foreground">Tasks Available</div>
              </div>
            </div>
          </Card>
          <Card className="border-border/50 bg-gradient-card p-4 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <DollarSign className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-2xl font-bold">$24.50</div>
                <div className="text-sm text-muted-foreground">Avg. Hourly Rate</div>
              </div>
            </div>
          </Card>
          <Card className="border-border/50 bg-gradient-card p-4 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light/10">
                <Clock className="h-5 w-5 text-primary-light" />
              </div>
              <div>
                <div className="text-2xl font-bold">7 min</div>
                <div className="text-sm text-muted-foreground">Avg. Task Time</div>
              </div>
            </div>
          </Card>
          <Card className="border-border/50 bg-gradient-card p-4 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/10">
                <Star className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">4.8</div>
                <div className="text-sm text-muted-foreground">Worker Rating</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Task Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockTasks.map((task) => (
            <Card 
              key={task.id} 
              className="group overflow-hidden border-border/50 bg-gradient-card shadow-soft transition-all hover:shadow-medium hover:border-primary/30"
            >
              <div className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {task.category}
                  </Badge>
                  <Badge className={difficultyColors[task.difficulty as keyof typeof difficultyColors]}>
                    {task.difficulty}
                  </Badge>
                </div>
                
                <h3 className="mb-2 text-xl font-bold group-hover:text-primary transition-colors">
                  {task.title}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {task.description}
                </p>
                
                <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {task.timeEstimate}
                  </div>
                  <div className="flex items-center gap-1 font-semibold text-accent">
                    <DollarSign className="h-4 w-4" />
                    {task.reward.toFixed(2)}
                  </div>
                </div>
                
                <div className="mb-4 text-sm text-muted-foreground">
                  {task.tasksAvailable} tasks available
                </div>
                
                <Link to={`/task/${task.id}`}>
                  <Button className="w-full bg-gradient-accent transition-all hover:scale-105">
                    Start Task
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrowseTasks;
