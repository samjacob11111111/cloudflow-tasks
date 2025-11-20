import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Zap, Shield, TrendingUp, Upload, Cpu, Users, CheckCircle2 } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              AI-Powered Microtask Platform
            </div>
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-7xl">
              The Future of{" "}
              <span className="bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
                Distributed Work is Here
              </span>
            </h1>
            <p className="mb-10 text-xl text-muted-foreground lg:text-2xl">
              Upload tasks, let AI break them into micro-tasks, and tap into a global workforce. 
              Faster, cheaper, and infinitely scalable.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/post-task">
                <Button size="lg" className="gap-2 bg-gradient-accent text-lg shadow-medium transition-all hover:shadow-strong hover:scale-105">
                  Post Your First Task
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/browse-tasks">
                <Button size="lg" variant="outline" className="text-lg">
                  Browse Available Tasks
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">How It Works</h2>
            <p className="text-xl text-muted-foreground">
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
                iconColor: "text-primary"
              },
              {
                icon: Cpu,
                title: "AI Breakdown",
                description: "Our AI intelligently splits tasks into manageable micro-tasks",
                iconBg: "bg-accent/10",
                iconColor: "text-accent"
              },
              {
                icon: Users,
                title: "Global Workers",
                description: "Skilled workers worldwide pick and complete micro-tasks instantly",
                iconBg: "bg-primary/10",
                iconColor: "text-primary"
              },
              {
                icon: CheckCircle2,
                title: "AI Quality Check",
                description: "Automated quality assurance ensures perfect results every time",
                iconBg: "bg-accent/10",
                iconColor: "text-accent"
              }
            ].map((step, index) => (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 shadow-soft transition-all hover:shadow-medium hover:scale-105"
              >
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-hero opacity-5 blur-2xl transition-opacity group-hover:opacity-10" />
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${step.iconBg} ${step.iconColor}`}>
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">Why TaskFlow AI?</h2>
            <p className="text-xl text-muted-foreground">
              The next evolution of work marketplaces
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "10x Faster",
                description: "AI-powered task distribution eliminates bottlenecks and speeds up delivery by up to 10 times"
              },
              {
                icon: TrendingUp,
                title: "Infinitely Scalable",
                description: "Access a global workforce that grows with your needs, from 10 to 10,000 tasks"
              },
              {
                icon: Shield,
                title: "Quality Guaranteed",
                description: "AI quality checks ensure consistent, high-quality results on every single task"
              }
            ].map((benefit, index) => (
              <Card 
                key={index} 
                className="group border-border/50 bg-card p-8 text-center shadow-soft transition-all hover:shadow-medium hover:border-primary/30"
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-hero text-primary-foreground transition-transform group-hover:scale-110">
                  <benefit.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-gradient-hero py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-4xl font-bold lg:text-5xl">
            Ready to Transform Your Workflow?
          </h2>
          <p className="mb-10 text-xl opacity-90">
            Join companies using AI to scale their operations faster than ever
          </p>
          <Link to="/post-task">
            <Button 
              size="lg" 
              variant="secondary" 
              className="gap-2 text-lg shadow-strong transition-all hover:shadow-medium hover:scale-105"
            >
              Get Started Now
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
