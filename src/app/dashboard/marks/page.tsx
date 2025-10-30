import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { ClipboardEdit } from 'lucide-react';
import { MarksEntryClient } from './client';
  
  export default function MarksEntryPage() {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <ClipboardEdit className="w-8 h-8 text-primary"/>
            <div>
                <CardTitle className="font-headline">Marks Entry</CardTitle>
                <CardDescription>
                    Select a subject and year to enter or update student marks.
                </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <MarksEntryClient />
        </CardContent>
      </Card>
    );
  }
  