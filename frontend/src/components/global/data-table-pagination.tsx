import { Button } from "@/components/ui/button";
import { type Table } from "@tanstack/react-table";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
}

export function DataTablePagination<TData>({
  table,
}: DataTablePaginationProps<TData>) {
  const currentPage = table.getState().pagination.pageIndex + 1;
  const pageCount = table.getPageCount();

  // const renderPageButtons = () => {
  //   const buttons = [];
  //   const lastThreePages = [pageCount - 2, pageCount - 1, pageCount].filter(
  //     (p) => p > 0
  //   );
  //   const twoBefore = [currentPage - 2, currentPage - 1].filter((p) => p > 0);
  //   const pagesToShow = new Set([...twoBefore, currentPage, ...lastThreePages]);

  //   let addedEllipsis = false;

  //   for (let i = 1; i <= pageCount; i++) {
  //     if (pagesToShow.has(i)) {
  //       if (addedEllipsis) {
  //         buttons.push(
  //           <Button
  //             key={`ellipsis-${i}`}
  //             variant="ghost"
  //             className="px-2"
  //             onClick={() =>
  //               table.setPageIndex(Math.floor((i + currentPage) / 2) - 1)
  //             }
  //           >
  //             ...
  //           </Button>
  //         );
  //         addedEllipsis = false;
  //       }
  //       buttons.push(
  //         <Button
  //           key={i}
  //           variant={currentPage === i ? "default" : "ghost"}
  //           size="icon"
  //           className={`h-8 w-8 ${
  //             currentPage === i ? "bg-primary text-primary-foreground" : ""
  //           }`}
  //           onClick={() => table.setPageIndex(i - 1)}
  //         >
  //           {i}
  //         </Button>
  //       );
  //     } else if (!addedEllipsis) {
  //       addedEllipsis = true;
  //     }
  //   }

  //   return buttons;
  // };

  const renderPageButton = (pageNumber: number) => (
    <Button
      key={pageNumber}
      variant={currentPage === pageNumber ? "default" : "ghost"}
      size="icon"
      className={`h-8 w-8 ${
        currentPage === pageNumber ? "bg-primary text-primary-foreground" : ""
      }`}
      onClick={() => table.setPageIndex(pageNumber - 1)}
    >
      {pageNumber}
    </Button>
  );

  const renderEllipsis = (pageToJump: number) => (
    <Button
      key={`ellipsis-${pageToJump}`}
      variant="ghost"
      className="px-2"
      onClick={() => table.setPageIndex(pageToJump - 1)}
    >
      ...
    </Button>
  );

  const renderPageButtons = () => {
    const buttons = [];
    const visiblePages = 7;

    if (pageCount <= visiblePages) {
      for (let i = 1; i <= pageCount; i++) {
        buttons.push(renderPageButton(i));
      }
    } else {
      buttons.push(renderPageButton(1));

      for (
        let i = currentPage;
        i <= Math.min(currentPage + 2, pageCount - 3);
        i++
      ) {
        if (i > 1) buttons.push(renderPageButton(i));
      }

      if (currentPage + 2 < pageCount - 3) {
        buttons.push(
          renderEllipsis(Math.floor((currentPage + 2 + pageCount - 2) / 2))
        );
      }

      for (
        let i = Math.max(pageCount - 2, currentPage + 3);
        i <= pageCount;
        i++
      ) {
        buttons.push(renderPageButton(i));
      }
    }

    return buttons;
  };

  return (
    <div className="flex items-center justify-end gap-x-10">
      <Button
        variant="ghost"
        className="p-0"
        onClick={() => table.previousPage()}
        disabled={!table.getCanPreviousPage()}
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Previous</span>
      </Button>

      <div className="flex items-center">{renderPageButtons()}</div>

      <Button
        variant="ghost"
        className="p-0"
        onClick={() => table.nextPage()}
        disabled={!table.getCanNextPage()}
      >
        <span>Next</span>
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
