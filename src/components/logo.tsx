import { School } from 'lucide-react';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2">
      <School className="h-8 w-8 text-primary" />
      <span className="text-xl font-headline font-bold">CampusConnect</span>
    </div>
  );
}
