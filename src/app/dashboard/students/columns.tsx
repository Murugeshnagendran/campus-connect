
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, ArrowUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Student } from "@/lib/types"
import Link from "next/link"

type GetColumnsOptions = {
  onEdit: (student: Student) => void;
  onDelete: (studentId: string) => void;
}

export const columns = ({ onEdit, onDelete }: GetColumnsOptions): ColumnDef<Student>[] => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const student = row.original
      return (
        <div className="flex items-center gap-3">
            <Avatar>
                <AvatarImage src={student.avatar} alt={student.name}/>
                <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium">{student.name}</span>
        </div>
      )
    }
  },
  {
    accessorKey: "rollNo",
    header: "Roll No.",
  },
  {
    accessorKey: "department",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Department
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "year",
    header: "Year",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const student = row.original
 
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/students/${student.id}`}>View Details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit(student)}>Edit Student</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="text-destructive"
              onClick={() => onDelete(student.id)}
            >
              Delete Student
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
