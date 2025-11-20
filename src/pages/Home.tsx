import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Zap, Shield, TrendingUp, Upload, Cpu, Users, CheckCircle2, Sparkles, Globe, Clock } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-cyber opacity-50" />
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="container relative mx-auto px-4 py-24 lg:py-40">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-6 py-3 text-base font-semibold text-primary shadow-soft backdrop-blur-sm">
              <Sparkles className="h-5 w-5 animate-pulse" />
              AI-Powered Microtask Platform
            </div>
            
            <h1 className="mb-8 text-6xl font-extrabold leading-tight tracking-tight lg:text-8xl">
              The Future of{" "}
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-gradient-hero blur-2xl opacity-50" />
                <span className="relative bg-gradient-hero bg-clip-text text-transparent">
                  Distributed Work is Here
                </span>
              </span>
            </h1>
            
            <p className="mb-12 text-2xl text-muted-foreground lg:text-3xl font-light">
              Upload tasks, let AI break them into micro-tasks, and tap into a global workforce. 
              <br className="hidden md:block" />
              <span className="font-semibold text-foreground">Faster, cheaper, and infinitely scalable.</span>
            </p>
            
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link to="/post-task">
                <Button size="lg" className="group gap-3 bg-gradient-accent px-8 py-7 text-xl font-semibold shadow-strong transition-all hover:shadow-neon hover:scale-105">
                  Post Your First Task
                  <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/browse-tasks">
                <Button size="lg" variant="outline" className="border-2 border-primary/50 bg-background/50 px-8 py-7 text-xl font-semibold backdrop-blur-sm transition-all hover:bg-primary/10 hover:border-primary hover:shadow-medium">
                  Browse Available Tasks
                </Button>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="mt-20 grid grid-cols-3 gap-8 border-t border-border/50 pt-12">
              {[
                { label: "Active Workers", value: "10,000+", icon: Users },
                { label: "Tasks Completed", value: "50,000+", icon: CheckCircle2 },
                { label: "Avg. Completion", value: "2 hours", icon: Clock }
              ].map((stat, index) => (
                <div key={index} className="group text-center">
                  <stat.icon className="mx-auto mb-3 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                  <div className="text-4xl font-bold text-foreground">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative border-t border-border/50 bg-gradient-to-b from-background to-secondary/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-20 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              Simple Process
            </div>
            <h2 className="mb-6 text-5xl font-bold">How It Works</h2>
            <p className="text-2xl text-muted-foreground">
              Four simple steps from task to completion
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Upload,
                title: "Upload Task",
                description: "Companies submit complex projects with requirements and deadlines",
                iconBg: "bg-primary/10",
                iconColor: "text-primary",
                step: "01"
              },
              {
                icon: Cpu,
                title: "AI Breakdown",
                description: "Our AI intelligently splits tasks into manageable micro-tasks",
                iconBg: "bg-accent/10",
                iconColor: "text-accent",
                step: "02"
              },
              {
                icon: Users,
                title: "Global Workers",
                description: "Skilled workers worldwide pick and complete micro-tasks instantly",
                iconBg: "bg-primary/10",
                iconColor: "text-primary",
                step: "03"
              },
              {
                icon: CheckCircle2,
                title: "AI Quality Check",
                description: "Automated quality assurance ensures perfect results every time",
                iconBg: "bg-accent/10",
                iconColor: "text-accent",
                step: "04"
              }
            ].map((step, index) => (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 bg-card p-8 shadow-soft transition-all hover:shadow-strong hover:scale-105 hover:border-primary/30"
              >
                {/* Background glow effect */}
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-hero opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
                
                {/* Step number */}
                <div className="absolute right-4 top-4 text-6xl font-bold text-muted-foreground/10">
                  {step.step}
                </div>
                
                <div className={`relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${step.iconBg} ${step.iconColor} transition-transform group-hover:scale-110 shadow-soft`}>
                  <step.icon className="h-8 w-8" />
                </div>
                
                <h3 className="relative mb-3 text-2xl font-bold">{step.title}</h3>
                <p className="relative text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-24">
        <div className="container mx-auto px-4">
          <div className="mb-20 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Globe className="h-4 w-4" />
              Why Choose Us
            </div>
            <h2 className="mb-6 text-5xl font-bold">Why TaskFlow AI?</h2>
            <p className="text-2xl text-muted-foreground">
              The next evolution of work marketplaces
            </p>
          </div>
          
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "10x Faster",
                description: "AI-powered task distribution eliminates bottlenecks and speeds up delivery by up to 10 times",
                gradient: "from-primary to-primary-light"
              },
              {
                icon: TrendingUp,
                title: "Infinitely Scalable",
                description: "Access a global workforce that grows with your needs, from 10 to 10,000 tasks",
                gradient: "from-accent to-accent-light"
              },
              {
                icon: Shield,
                title: "Quality Guaranteed",
                description: "AI quality checks ensure consistent, high-quality results on every single task",
                gradient: "from-primary to-accent"
              }
            ].map((benefit, index) => (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 bg-card p-10 text-center shadow-medium transition-all hover:shadow-strong hover:border-primary/50"
              >
                {/* Animated gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-5`} />
                
                <div className={`relative mx-auto mb-8 inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${benefit.gradient} shadow-strong transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                  <benefit.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                
                <h3 className="relative mb-4 text-3xl font-bold">{benefit.title}</h3>
                <p className="relative text-lg text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden border-t border-border/50 bg-gradient-hero py-24 text-primary-foreground">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-foreground/5 to-transparent" />
        <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary-foreground/10 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary-foreground/10 blur-3xl" />
        
        <div className="container relative mx-auto px-4 text-center">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-5xl font-bold lg:text-7xl">
              Ready to Transform Your Workflow?
            </h2>
            <p className="mb-12 text-2xl opacity-90 leading-relaxed">
              Join thousands of companies using AI to scale their operations faster than ever before
            </p>
            
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link to="/post-task">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="group gap-3 px-8 py-7 text-xl font-semibold shadow-strong transition-all hover:shadow-neon hover:scale-105"
                >
                  Get Started Now
                  <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              
              <Link to="/browse-tasks">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-primary-foreground/30 bg-primary-foreground/10 px-8 py-7 text-xl font-semibold text-primary-foreground backdrop-blur-sm transition-all hover:bg-primary-foreground/20 hover:border-primary-foreground/50"
                >
                  Explore Tasks
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
