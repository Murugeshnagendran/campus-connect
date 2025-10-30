'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BookUser,
  GraduationCap,
  LogIn,
  School,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // For demonstration, we'll check the email to decide the redirect.
    // In a real app, you'd verify credentials and user role from a backend.
    const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
    if (email.includes('teacher')) {
      router.push('/dashboard');
    } else {
      router.push('/student-portal');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
        <div className="lg:w-1/2 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
            <School className="w-5 h-5" />
            CampusConnect
          </div>
          <h1 className="text-4xl lg:text-5xl font-headline font-bold tracking-tighter">
            Connecting Education,
            <br />
            Empowering Futures.
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto lg:mx-0">
            The all-in-one platform for tracking student performance, managing
            academics, and gaining valuable insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" asChild className="group">
              <Link href="/dashboard">
                Teacher Portal <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="group">
              <Link href="/student-portal">
                Student Portal <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="lg:w-1/2 flex justify-center">
          <Card className="w-full max-w-md shadow-2xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Secure Login
              </CardTitle>
              <CardDescription>
                Enter your credentials to access your portal.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="e.g., a.teacher@school.edu"
                    required
                    defaultValue="a.teacher@school.edu"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    required
                    defaultValue="password123"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Hint: Use an email with 'teacher' for the teacher portal or any other email for the student portal.
                </p>
                <Button type="submit" className="w-full" size="lg">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
