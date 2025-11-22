import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, LogIn, UserPlus, Shield, LogOut } from "lucide-react";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const Navigation = () => {
  const { isAdmin } = useAdminCheck();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };
  
  return (
    <nav className="sticky top-0 z-50 border-b border-primary/20 bg-background/95 backdrop-blur-xl shadow-neon">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="group flex items-center gap-2 text-xl font-bold transition-all hover:scale-105">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-hero shadow-neon transition-all group-hover:shadow-strong">
            <Briefcase className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="bg-gradient-to-r from-neon-purple via-primary to-neon-cyan bg-clip-text text-transparent">
            TaskFlow AI
          </span>
        </Link>
        
        <div className="flex items-center gap-3">
          <Link to="/browse-tasks">
            <Button variant="ghost" className="gap-2 hover:bg-primary/10 hover:text-primary transition-all">
              <Users className="h-4 w-4" />
              Browse Tasks
            </Button>
          </Link>
          <Link to="/my-tasks">
            <Button variant="ghost" className="gap-2 hover:bg-primary/10 hover:text-primary transition-all">
              <Briefcase className="h-4 w-4" />
              My Tasks
            </Button>
          </Link>
          <Link to="/post-task">
            <Button className="gap-2 bg-gradient-accent shadow-medium hover:shadow-neon transition-all">
              Post a Task
            </Button>
          </Link>
          {isAdmin && (
            <Link to="/admin">
              <Button variant="ghost" className="gap-2 hover:bg-primary/10 hover:text-primary transition-all">
                <Shield className="h-4 w-4" />
                Admin
              </Button>
            </Link>
          )}
          <div className="h-6 w-px bg-border/50 mx-1" />
          {user ? (
            <Button 
              onClick={handleLogout}
              variant="outline" 
              className="gap-2 border-primary/30 hover:bg-primary/10 hover:border-primary transition-all"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          ) : (
            <>
              <Link to="/auth">
                <Button variant="outline" className="gap-2 border-primary/30 hover:bg-primary/10 hover:border-primary transition-all">
                  <LogIn className="h-4 w-4" />
                  Login
                </Button>
              </Link>
              <Link to="/auth?mode=signup">
                <Button className="gap-2 bg-gradient-hero shadow-medium hover:shadow-neon transition-all">
                  <UserPlus className="h-4 w-4" />
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
