import { DataTablePagination } from "@/components/global/data-table-pagination";
import { Loader } from "@/components/global/loader";
import {
    Table as TableRoot,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { IUser } from "@/entities/interface";
import { ColumnDef, flexRender, Table } from "@tanstack/react-table";
import { useNavigate } from "react-router";


interface UserDataTableProps {
  table: Table<IUser>;
  columns: ColumnDef<IUser>[];
  isLoading: boolean;
}

export const UserDataTable = ({
  table,
  columns,
  isLoading,
}: UserDataTableProps) => {
  const navigate = useNavigate();

  const handleNavigation = (userId: string) => {
    navigate(`/users/${userId}/posts`);
  };

  return (
    <div className="space-y-6">
      <TableRoot className="border rounded-[8px]">
        <TableHeader className="uppercase text-caption-1 text-neutral-900 sticky top-0 left-0 z-50 bg-background">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="py-20 text-body-2 text-neutral-900">
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center">
                <Loader />
              </TableCell>
            </TableRow>
          ) : null}
          {!isLoading &&
            table.getRowModel().rows?.length > 0 &&
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                onClick={() => handleNavigation(row.original.user_id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </TableRoot>
      {!isLoading && <DataTablePagination table={table} />}
    </div>
  );
};
