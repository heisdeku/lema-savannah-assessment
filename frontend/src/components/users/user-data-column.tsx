import { IAddress, IUser } from "@/entities/interface";
import { ColumnDef } from "@tanstack/react-table";


export function getColumns(): ColumnDef<IUser>[] {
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