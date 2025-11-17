import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, Users } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-hero">
            <Briefcase className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
            TaskFlow AI
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/browse-tasks">
            <Button variant="ghost" className="gap-2">
              <Users className="h-4 w-4" />
              Browse Tasks
            </Button>
          </Link>
          <Link to="/post-task">
            <Button className="gap-2 bg-gradient-accent">
              Post a Task
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};
