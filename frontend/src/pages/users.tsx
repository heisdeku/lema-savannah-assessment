import { getColumns } from "@/components/users/user-data-column";
import { UserDataTable } from "@/components/users/user-data-table";
import { useDataTable } from "@/hooks/use-table";
import { useUserCountQuery, useUsersQuery } from "@/services/user/query";
import { keepPreviousData } from "@tanstack/react-query";
import { useMemo } from "react";
import { useSearchParams } from "react-router";

export const UsersPage = () => {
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

  const isDataFetching = isUserCountLoading && isUsersLoading;

  return (
    <div className="space-y-6">
      <h1 className="text-6xl font-semibold -tracking-[1%]">Users</h1>
      <UserDataTable
        isLoading={isDataFetching}
        table={table}
        columns={columns}
      />
    </div>
  );
};
