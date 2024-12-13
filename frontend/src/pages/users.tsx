import { DataTablePagination } from "@/components/global/data-table-pagination";
import { Loader } from "@/components/global/loader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDataTable } from "@/hooks/use-table";
import { useUserCountQuery, useUsersQuery } from "@/services/user/query";
import { keepPreviousData } from "@tanstack/react-query";
import { ColumnDef, flexRender } from "@tanstack/react-table";
import { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { IAddress, IUser } from "../entities/interface";

function getColumns(): ColumnDef<IUser>[] {
  return [
    {
      accessorKey: "name",
      header: () => <h4>Full name</h4>,
      cell: ({ row }) => <span>{row.getValue("name")}</span>,
      enableSorting: false,
      enableHiding: true,
    },
    {
      accessorKey: "email",
      header: () => <h4>Email address</h4>,
      cell: ({ row }) => <span>{row.getValue("email")}</span>,
      enableSorting: false,
      enableHiding: true,
    },
    {
      accessorKey: "address",
      header: () => <h4>Address</h4>,
      cell: ({ row }) => {
        const address: IAddress = row.original.address;
        const userAddress = `${address.street}, ${address.state}, ${address.city}, ${address.zipcode}`;
        return <span>{userAddress}</span>;
      },
      enableSorting: false,
      enableHiding: true,
      size: 392,
    },
  ];
}

export const UsersPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pageLimit = Number(searchParams.get("limit")) || 4;
  const page = Number(searchParams.get("page")) || 1;

  const { data, isLoading: isUserCountLoading } = useUserCountQuery();
  const { data: users, isLoading: isUsersLoading } = useUsersQuery(
    {
      limit: pageLimit,
      page,
    },
    {
      placeholderData: keepPreviousData,
    }
  );
  const columns = useMemo(() => getColumns(), []);

  const { table } = useDataTable({
    data: users ?? [],
    columns,
    pageCount: Math.floor(data?.count / pageLimit),
    getRowId: (originalRow, index) => `${originalRow.id}-${index}`,
  });

  const handleNavigation = (userId: string) => {
    navigate(`/users/${userId}/posts`);
  };

  const isDataFetching = isUserCountLoading && isUsersLoading;

  return (
    <div className="space-y-6">
      <h1 className="text-6xl font-semibold -tracking-[1%]">Users</h1>

      <Table className="border rounded-[8px]">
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
          {isDataFetching ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center">
                <Loader />
              </TableCell>
            </TableRow>
          ) : null}
          {!isDataFetching &&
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
      </Table>
      {!isDataFetching && <DataTablePagination table={table} />}
    </div>
  );
};
