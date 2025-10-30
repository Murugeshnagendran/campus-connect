import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { BrainCircuit } from 'lucide-react';
import { AIInsightsClient } from './client';
  
  export default function AIInsightsPage() {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <BrainCircuit className="w-8 h-8 text-primary"/>
            <div>
                <CardTitle className="font-headline">AI Performance Insights</CardTitle>
                <CardDescription>
                    Identify at-risk students based on their academic performance and attendance.
                </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <AIInsightsClient />
        </CardContent>
      </Card>
    );
  }
  