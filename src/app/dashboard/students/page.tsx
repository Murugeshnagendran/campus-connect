import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { students } from '@/lib/data';
import { columns } from './columns';
import { DataTable } from './data-table';

export default function StudentsPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle className="font-headline">Students</CardTitle>
                <CardDescription>
                Manage student profiles, view performance, and track progress.
                </CardDescription>
            </div>
            <Button size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" />
                Add Student
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <DataTable columns={columns} data={students} />
      </CardContent>
    </Card>
  );
}
