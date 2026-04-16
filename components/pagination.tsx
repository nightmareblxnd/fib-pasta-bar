import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const prevPage = currentPage > 1 ? currentPage - 1 : 1;
  const nextPage = currentPage < totalPages ? currentPage + 1 : totalPages;

  return (
    <div className="flex items-center justify-center gap-2 mt-12">

      <Button
        variant="outline"
        size="icon"
        asChild
        disabled={currentPage === 1}
        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
      >
    
        <Link href={`/?page=${prevPage}`} scroll={false}>
          <ChevronLeft className="w-4 h-4" />
        </Link>
      </Button>

   
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Button
          key={page}
          variant={currentPage === page ? "default" : "outline"}
          asChild
          className={currentPage === page ? "bg-yellow-400 hover:bg-yellow-500 text-white border-none" : "hover:text-yellow-500"}
        >
  
          <Link href={`/?page=${page}`} scroll={false}>{page}</Link>
        </Button>
      ))}


      <Button
        variant="outline"
        size="icon"
        asChild
        disabled={currentPage === totalPages}
        className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
      >

        <Link href={`/?page=${nextPage}`} scroll={false}>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </Button>
    </div>
  );
}