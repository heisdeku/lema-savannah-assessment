// import { UsersPage } from "@/pages/users";
import { useUserCountQuery, useUsersQuery } from "@/services/user/query";
// import { render, screen } from "@testing-library/react";
import { useNavigate, useSearchParams } from "react-router";
import { mockUsers } from "../mock";

const mockNavigate = jest.fn();
(useNavigate as jest.Mock).mockImplementation(mockNavigate);

const mockSearchParams = new URLSearchParams();
(useSearchParams as jest.Mock).mockReturnValue([mockSearchParams]);

mockSearchParams.set("page", "1");
mockSearchParams.set("limit", "4");

const userQueryResonse = (pages = 1) => ({
  users: mockUsers,
  pagination: { pages },
});

const mockUseUsersQuery = useUsersQuery as unknown as jest.Mock;

mockUseUsersQuery.mockImplementation(() => ({
  data: userQueryResonse(),
  isLoadng: false,
  error: null,
}));

describe("UsersPage Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useUserCountQuery as jest.Mock).mockReturnValue({
      data: { count: mockUsers.length * 2 },
      isLoading: false,
    });

    (useUsersQuery as jest.Mock).mockReturnValue({
      data: { data: mockUsers },
      isLoading: false,
    });
  });
  // const renderComponent = () => render(<UsersPage />);

  // it("renders users table with correct data", () => {
  //   renderComponent();

  //   const headerGroups = screen.getAllByRole("row", { name: "" });
  //   const expectedHeaders = ["Full name", "Email address", "Address"];

  //   expectedHeaders.forEach((headerText) => {
  //     const headerElement = screen.getByText(headerText, {
  //       selector: "th h4",
  //     });
  //     expect(headerElement).toBeInTheDocument();
  //   });

  //   // mockUsers.forEach((user) => {
  //   //   expect(screen.getByText(user.name)).toBeInTheDocument();
  //   //   expect(screen.getByText(user.email)).toBeInTheDocument();
  //   //   expect(
  //   //     screen.getByText(
  //   //       `${user.address.street}, ${user.address.state}, ${user.address.city}, ${user.address.zipcode}`
  //   //     )
  //   //   ).toBeInTheDocument();
  //   // });
  // });

  // it("navigates to user posts page and sets selected user when row is clicked", () => {
  //   renderComponent();

  //   const firstUserRow = screen.getByText("John Doe").closest("tr");
  //   fireEvent.click(firstUserRow!);

  //   expect(mockUserStore.setSelectedUser).toHaveBeenCalledWith(mockUsers[0]);
  //   expect(mockNavigate).toHaveBeenCalledWith("/users/1/posts");
  // });

  // it("handles `go next` pagination correctly", async () => {
  //   mockUseUsersQuery.mockImplementationOnce(() => ({
  //     data: userQueryResonse(2),
  //   }));

  //   renderComponent();

  //   const previousNextButton = screen.getByLabelText("Go to next page");
  //   fireEvent.click(previousNextButton);

  //   expect(mockUserStore.setCurrentPage).toHaveBeenCalledWith(2);
  // });

  // it("handles `go previous` pagination correctly", async () => {
  //   mockUseUsersQuery.mockImplementationOnce(() => ({
  //     data: userQueryResonse(2),
  //   }));

  //   renderComponent();

  //   const previousPageButton = screen.getByLabelText("Go to previous page");
  //   fireEvent.click(previousPageButton);

  //   expect(mockUserStore.setCurrentPage).toHaveBeenCalledWith(1);
  // });

  // it("shows loading state", () => {
  //   mockUseUsersQuery.mockImplementationOnce(() => ({ isLoading: true }));
  //   renderComponent();

  //   expect(screen.getByText("Loading...")).toBeInTheDocument();
  // });

  // it("shows error state", () => {
  //   mockUseUsersQuery.mockImplementationOnce(() => ({
  //     error: { message: "Failed to fetch users" },
  //   }));
  //   renderComponent();

  //   expect(screen.getByText(/Failed to fetch users/)).toBeInTheDocument();
  // });
});
