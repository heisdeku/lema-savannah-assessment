import { UsersPage } from "@/pages/users";
import { useUsersQuery } from "@/services/user/query";
import { fireEvent, render, screen } from "@testing-library/react";
import { useNavigate } from "react-router";

const mockNavigate = jest.fn();
(useNavigate as jest.Mock).mockImplementation(() => mockNavigate);

const mockUserStore = {
  setSelectedUser: jest.fn(),
  currentPage: 1,
  setCurrentPage: jest.fn(),
};

const mockUsers = [
  {
    user_id: "53c83c6c2fc94bd4808a17dee7200a01",
    name: "Dr. Bertrand Stoltenberg",
    email: "QblsGMd@xaZoMXX.info",
    address: {
      id: "388c2affe598452bbdf38ca35ceeeb04",
      user_id: "53c83c6c2fc94bd4808a17dee7200a01",
      street: "119 Oakland Street",
      city: "Manchester",
      state: "CT",
      zipcode: "06042",
    },
  },
  {
    user_id: "25a48f68084a43faacca3da46e33b4e5",
    name: "Dr. Bradley Mosciski",
    email: "DrLQAqE@yhYEJCG.info",
    address: {
      id: "93a4c76fb9a54607a0bd2dffc7bdc9b9",
      user_id: "25a48f68084a43faacca3da46e33b4e5",
      street: "7772 West Palmaire Avenue",
      city: "Glendale",
      state: "AZ",
      zipcode: "85303",
    },
  },
  {
    user_id: "c5d87379cbe04e8f8f901308655354ce",
    name: "Dr. Damien Satterfield",
    email: "uTOOCIc@ROTCDlR.net",
    address: {
      id: "f2be32d1c53f410d8aa93dfe3d1842b0",
      user_id: "c5d87379cbe04e8f8f901308655354ce",
      street: "1208 Lindenwood Drive",
      city: "Panama City",
      state: "FL",
      zipcode: "32405",
    },
  },
  {
    user_id: "9a7848eef30046edbbb6680d5fca2ec1",
    name: "Dr. Damon Mann",
    email: "afDIRQi@NplmlZP.org",
    address: {
      id: "fb121e89c5ba4fc58bdd7ca26c4c821a",
      user_id: "9a7848eef30046edbbb6680d5fca2ec1",
      street: "210 Lacross Lane",
      city: "Westmore",
      state: "VT",
      zipcode: "05860",
    },
  },
];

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
  const renderComponent = () => render(<UsersPage />);

  it("renders users table with correct data", () => {
    renderComponent();

    expect(screen.getByText("Full Name")).toBeInTheDocument();
    expect(screen.getByText("Email Address")).toBeInTheDocument();
    expect(screen.getByText("Address")).toBeInTheDocument();

    mockUsers.forEach((user) => {
      expect(screen.getByText(user.name)).toBeInTheDocument();
      expect(screen.getByText(user.email)).toBeInTheDocument();
      expect(
        screen.getByText(
          `${user.address.street}, ${user.address.state}, ${user.address.city}, ${user.address.zipcode}`
        )
      ).toBeInTheDocument();
    });
  });

  it("navigates to user posts page and sets selected user when row is clicked", () => {
    renderComponent();

    const firstUserRow = screen.getByText("John Doe").closest("tr");
    fireEvent.click(firstUserRow!);

    expect(mockUserStore.setSelectedUser).toHaveBeenCalledWith(mockUsers[0]);
    expect(mockNavigate).toHaveBeenCalledWith("/users/1/posts");
  });

  it("handles `go next` pagination correctly", async () => {
    mockUseUsersQuery.mockImplementationOnce(() => ({
      data: userQueryResonse(2),
    }));

    renderComponent();

    const previousNextButton = screen.getByLabelText("Go to next page");
    fireEvent.click(previousNextButton);

    expect(mockUserStore.setCurrentPage).toHaveBeenCalledWith(2);
  });

  it("handles `go previous` pagination correctly", async () => {
    mockUseUsersQuery.mockImplementationOnce(() => ({
      data: userQueryResonse(2),
    }));

    renderComponent();

    const previousPageButton = screen.getByLabelText("Go to previous page");
    fireEvent.click(previousPageButton);

    expect(mockUserStore.setCurrentPage).toHaveBeenCalledWith(1);
  });

  // Test loading state
  it("shows loading state", () => {
    mockUseUsersQuery.mockImplementationOnce(() => ({ isLoading: true }));
    renderComponent();

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  // Test error state
  it("shows error state", () => {
    mockUseUsersQuery.mockImplementationOnce(() => ({
      error: { message: "Failed to fetch users" },
    }));
    renderComponent();

    expect(screen.getByText(/Failed to fetch users/)).toBeInTheDocument();
  });
});
