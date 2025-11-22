import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import { Briefcase, Users, FileCheck, Shield, Trash2, UserPlus, TrendingUp, CheckCircle, Clock, Award } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAdmin, isLoading: adminLoading } = useAdminCheck();
  
  const [stats, setStats] = useState({ tasks: 0, users: 0, submissions: 0 });
  const [tasks, setTasks] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState<"admin" | "moderator" | "user">("user");
  const [analytics, setAnalytics] = useState({
    completionRate: 0,
    avgCompletionTime: 0,
    approvalRate: 0,
    topWorkers: [] as any[],
    tasksByStatus: { active: 0, completed: 0, pending: 0 },
    submissionsByStatus: { pending: 0, approved: 0, rejected: 0 }
  });

  useEffect(() => {
    if (!adminLoading && !isAdmin) {
      toast({
        title: "Access Denied",
        description: "You must be an admin to access this page",
        variant: "destructive",
      });
      navigate("/");
    }
  }, [isAdmin, adminLoading, navigate, toast]);

  useEffect(() => {
    if (isAdmin) {
      fetchStats();
      fetchTasks();
      fetchUsers();
      fetchAnalytics();
    }
  }, [isAdmin]);

  const fetchStats = async () => {
    const [tasksRes, profilesRes, submissionsRes] = await Promise.all([
      supabase.from('tasks').select('id', { count: 'exact', head: true }),
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('work_submissions').select('id', { count: 'exact', head: true }),
    ]);

    setStats({
      tasks: tasksRes.count || 0,
      users: profilesRes.count || 0,
      submissions: submissionsRes.count || 0,
    });
  };

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*, profiles!tasks_user_id_fkey(full_name, email)')
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) {
      toast({
        title: "Error fetching tasks",
        description: error.message,
        variant: "destructive",
      });
    } else {
      setTasks(data || []);
    }
  };

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*, user_roles(role)')
      .order('created_at', { ascending: false });

    if (error) {
      toast({
        title: "Error fetching users",
        description: error.message,
        variant: "destructive",
      });
    } else {
      setUsers(data || []);
    }
  };

  const handleAddRole = async (userId: string, role: "admin" | "moderator" | "user") => {
    const { error } = await supabase
      .from('user_roles')
      .insert({ user_id: userId, role });

    if (error) {
      toast({
        title: "Error adding role",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Role added successfully",
      });
      fetchUsers();
    }
  };

  const handleRemoveRole = async (userId: string, role: "admin" | "moderator" | "user") => {
    const { error } = await supabase
      .from('user_roles')
      .delete()
      .eq('user_id', userId)
      .eq('role', role);

    if (error) {
      toast({
        title: "Error removing role",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Role removed successfully",
      });
      fetchUsers();
    }
  };

  const fetchAnalytics = async () => {
    // Fetch all tasks with their submissions
    const { data: tasksData } = await supabase
      .from('tasks')
      .select('*, work_submissions(*)');

    // Fetch all submissions
    const { data: submissionsData } = await supabase
      .from('work_submissions')
      .select('*');

    // Fetch all profiles
    const { data: profilesData } = await supabase
      .from('profiles')
      .select('*');

    if (tasksData) {
      // Calculate task status breakdown
      const tasksByStatus = {
        active: tasksData.filter(t => t.status === 'active').length,
        completed: tasksData.filter(t => t.status === 'completed').length,
        pending: tasksData.filter(t => t.status === 'pending').length,
      };

      // Calculate completion rate
      const totalTasks = tasksData.length;
      const completedTasks = tasksByStatus.completed;
      const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

      setAnalytics(prev => ({
        ...prev,
        completionRate: Math.round(completionRate),
        tasksByStatus
      }));
    }

    if (submissionsData && profilesData) {
      // Calculate submission status breakdown
      const submissionsByStatus = {
        pending: submissionsData.filter(s => s.status === 'pending').length,
        approved: submissionsData.filter(s => s.status === 'approved').length,
        rejected: submissionsData.filter(s => s.status === 'rejected').length,
      };

      // Calculate approval rate
      const totalReviewed = submissionsByStatus.approved + submissionsByStatus.rejected;
      const approvalRate = totalReviewed > 0 
        ? (submissionsByStatus.approved / totalReviewed) * 100 
        : 0;

      // Create a map of profiles for quick lookup
      const profileMap = profilesData.reduce((acc: any, profile) => {
        acc[profile.user_id] = profile;
        return acc;
      }, {});

      // Calculate top workers by approved submissions
      const workerStats = submissionsData.reduce((acc: any, sub) => {
        if (sub.status === 'approved') {
          const workerId = sub.worker_id;
          if (!acc[workerId]) {
            const profile = profileMap[workerId];
            acc[workerId] = {
              worker_id: workerId,
              name: profile?.full_name || profile?.email || 'Unknown',
              approvedCount: 0,
              totalEarnings: 0
            };
          }
          acc[workerId].approvedCount += 1;
        }
        return acc;
      }, {});

      const topWorkers = Object.values(workerStats)
        .sort((a: any, b: any) => b.approvedCount - a.approvedCount)
        .slice(0, 5);

      setAnalytics(prev => ({
        ...prev,
        approvalRate: Math.round(approvalRate),
        submissionsByStatus,
        topWorkers
      }));
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId);

    if (error) {
      toast({
        title: "Error deleting task",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Task deleted successfully",
      });
      fetchTasks();
      fetchStats();
      fetchAnalytics();
    }
  };

  if (adminLoading) {
    return (
      <div className="min-h-screen bg-gradient-radial from-background via-background to-primary/5">
        <Navigation />
        <div className="container mx-auto py-8 px-4">
          <p className="text-center text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-radial from-background via-background to-primary/5">
      <Navigation />
      
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-neon-purple via-primary to-neon-cyan bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-accent border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Total Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{stats.tasks}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-accent border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Total Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{stats.users}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-accent border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="h-5 w-5" />
                Total Submissions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{stats.submissions}</p>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Dashboard */}
        <Tabs defaultValue="analytics" className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="tasks">Recent Tasks</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    Completion Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">{analytics.completionRate}%</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {analytics.tasksByStatus.completed} of {Object.values(analytics.tasksByStatus).reduce((a, b) => a + b, 0)} tasks
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Approval Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-green-500">{analytics.approvalRate}%</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {analytics.submissionsByStatus.approved} approved submissions
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    Pending Review
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-yellow-500">{analytics.submissionsByStatus.pending}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Submissions awaiting review
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-blue-500" />
                    Active Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-blue-500">{analytics.tasksByStatus.active}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Currently available
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Task Status Breakdown */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Task Status Overview</CardTitle>
                <CardDescription>Distribution of tasks across different statuses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-green-500" />
                      <span className="text-sm font-medium">Completed</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold">{analytics.tasksByStatus.completed}</span>
                      <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 transition-all"
                          style={{ 
                            width: `${Object.values(analytics.tasksByStatus).reduce((a, b) => a + b, 0) > 0 
                              ? (analytics.tasksByStatus.completed / Object.values(analytics.tasksByStatus).reduce((a, b) => a + b, 0)) * 100 
                              : 0}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-blue-500" />
                      <span className="text-sm font-medium">Active</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold">{analytics.tasksByStatus.active}</span>
                      <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 transition-all"
                          style={{ 
                            width: `${Object.values(analytics.tasksByStatus).reduce((a, b) => a + b, 0) > 0 
                              ? (analytics.tasksByStatus.active / Object.values(analytics.tasksByStatus).reduce((a, b) => a + b, 0)) * 100 
                              : 0}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-yellow-500" />
                      <span className="text-sm font-medium">Pending</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold">{analytics.tasksByStatus.pending}</span>
                      <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-yellow-500 transition-all"
                          style={{ 
                            width: `${Object.values(analytics.tasksByStatus).reduce((a, b) => a + b, 0) > 0 
                              ? (analytics.tasksByStatus.pending / Object.values(analytics.tasksByStatus).reduce((a, b) => a + b, 0)) * 100 
                              : 0}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Workers */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  Top Performing Workers
                </CardTitle>
                <CardDescription>Workers with the most approved submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topWorkers.length > 0 ? (
                    analytics.topWorkers.map((worker: any, index: number) => (
                      <div key={worker.worker_id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border/50">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            index === 0 ? 'bg-yellow-500/20 text-yellow-500' :
                            index === 1 ? 'bg-gray-400/20 text-gray-400' :
                            index === 2 ? 'bg-orange-500/20 text-orange-500' :
                            'bg-primary/10 text-primary'
                          }`}>
                            #{index + 1}
                          </div>
                          <div>
                            <p className="font-semibold">{worker.name}</p>
                            <p className="text-sm text-muted-foreground">{worker.approvedCount} approved submissions</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="gap-1">
                          <CheckCircle className="h-3 w-3" />
                          {worker.approvedCount}
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-4">No worker data available yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recent Tasks Tab */}
          <TabsContent value="tasks">
            <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Recent Tasks</CardTitle>
            <CardDescription>Last 10 tasks posted on the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="flex-1">
                    <h3 className="font-semibold">{task.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      Posted by: {task.profiles?.full_name || task.profiles?.email || 'Unknown'}
                    </p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant={task.status === 'active' ? 'default' : 'secondary'}>
                        {task.status}
                      </Badge>
                      <Badge variant="outline">${task.budget}</Badge>
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteTask(task.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
            </Card>
          </TabsContent>

          {/* User Management Tab */}
          <TabsContent value="users">
            <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>User Role Management</CardTitle>
            <CardDescription>Manage user roles and permissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="flex-1">
                    <h3 className="font-semibold">{user.full_name || 'No name'}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <div className="flex gap-2 mt-2">
                      {user.user_roles?.map((roleData: any, idx: number) => (
                        <Badge key={idx} variant="default" className="gap-1">
                          {roleData.role}
                          <button
                            onClick={() => handleRemoveRole(user.user_id, roleData.role)}
                            className="ml-1 hover:text-destructive"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                      {(!user.user_roles || user.user_roles.length === 0) && (
                        <Badge variant="secondary">No roles</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Select onValueChange={(value: any) => handleAddRole(user.user_id, value)}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Add role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="moderator">Moderator</SelectItem>
                        <SelectItem value="user">User</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
