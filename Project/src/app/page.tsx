import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/icons';
import { Shield, BarChart, AlertTriangle, Blocks } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: 'Hybrid Intrusion Detection',
      description: 'Our system combines signature-based rules with advanced machine learning models to accurately classify network traffic and identify both known and unknown threats with unparalleled precision.',
    },
    {
      icon: <AlertTriangle className="h-6 w-6 text-primary" />,
      title: 'Real-time Alerting & Response',
      description: 'Instantly get notified of malicious activity. CloudGuardian generates immediate, actionable alerts and can automatically execute blocking rules to mitigate threats before they escalate.',
    },
    {
      icon: <BarChart className="h-6 w-6 text-primary" />,
      title: 'Advanced Analytics',
      description: 'Utilize comprehensive dashboards for deep monitoring and forensic analysis. Visualize traffic patterns, track threat histories, and gain insights into your security posture.',
    },
    {
      icon: <Blocks className="h-6 w-6 text-primary" />,
      title: 'Virtualized Environment',
      description: 'CloudGuardian simulates a real-world cloud infrastructure, providing distinct, role-based environments for administrators and users to manage and monitor security effectively.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
       <div className="absolute inset-0 -z-20 h-full w-full bg-background">
         <img
            src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWw5aTl5bzg3MzA2dmNlc3Zjb2s2d21nNDN0bjZnaHJ4ZHd6cXJ5eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/NPXkCN2FutVO1Nt4P9/giphy.gif"
            alt="Cybersecurity background"
            className="w-full h-full object-cover opacity-10"
          />
       </div>
       <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-b from-background/50 via-background to-background"></div>


      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">CloudGuardian</span>
          </Link>
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 md:py-32">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-b from-foreground to-foreground/70 text-transparent bg-clip-text">
            Advanced Intrusion Detection, Powered by AI
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            CloudGuardian proactively monitors, detects, and neutralizes threats using a sophisticated hybrid machine learning approach.
          </p>
          <div className="flex justify-center items-center gap-4">
            <Button size="lg" asChild>
              <Link href="/login">View Dashboard</Link>
            </Button>
             <Button size="lg" variant="outline" asChild>
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </section>

        <section id="features" className="py-20 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Core Features</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                A powerful suite of tools for modern cybersecurity, designed for clarity and control.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card 
                  key={index}
                  className="bg-card/50 border-border/50 group relative overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary/20 animate-fade-in-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-4">
                      {feature.icon}
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                    <p className="text-muted-foreground text-sm flex-grow">
                      {feature.description}
                    </p>
                  </CardContent>
                  <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-primary/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out -z-10" />
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-border/50">
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CloudGuardian. An Academic Project.
        </div>
      </footer>
    </div>
  );
}
