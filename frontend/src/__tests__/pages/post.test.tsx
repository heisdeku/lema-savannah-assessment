import { PostsPage } from "@/pages/posts";
import { useCreatePost } from "@/services/post/mutation";
import { usePostsQuery } from "@/services/post/query";
import { useUserQuery } from "@/services/user/query";
import { render, screen, fireEvent } from "@testing-library/react";
import { useNavigate } from "react-router";
import { mockUser, mockPosts } from "../mock";

const mockNavigate = jest.fn();
(useNavigate as jest.Mock).mockImplementation(() => mockNavigate);

const mockUseUserQuery = jest.fn();
(useUserQuery as jest.Mock).mockImplementation(mockUseUserQuery);

const createPostMock = jest.fn();
(useCreatePost as jest.Mock).mockReturnValue({
  mutate: createPostMock,
  isPending: false,
});

const mockUseUserPostsQuery = jest.fn();
(usePostsQuery as jest.Mock).mockImplementation(mockUseUserPostsQuery);

mockUseUserPostsQuery.mockImplementation(() => ({ isLoading: false }));

describe("PostsPage Component", () => {
  const renderComponent = () => render(<PostsPage />);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading state ---->", () => {
    mockUseUserPostsQuery.mockImplementationOnce(() => ({
      isLoading: true,
      error: null,
    }));

    mockUseUserQuery.mockImplementation(() => ({
      isLoading: true,
      data: {},
    }));

    createPostMock.mockImplementation(() => ({
      isPending: false,
    }));

    renderComponent();
    expect(screen.getByRole("loader")).toBeInTheDocument();
  });

  it("shows user information & user post counts ---->", () => {
    mockUseUserPostsQuery.mockImplementationOnce(() => ({
      isLoading: false,
      data: mockPosts,
    }));

    mockUseUserQuery.mockImplementationOnce(() => ({
      isLoading: false,
      data: mockUser,
    }));

    createPostMock.mockImplementationOnce(() => ({
      isPending: false,
    }));

    renderComponent();
    expect(screen.getByText(mockUser.name)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(mockUser.email))).toBeInTheDocument();
    expect(screen.getByText(/2 Posts/)).toBeInTheDocument();
  });

  it("shows all posts with correct information ---->", () => {
    mockUseUserPostsQuery.mockImplementationOnce(() => ({
      isLoading: false,
      data: mockPosts,
    }));

    mockUseUserQuery.mockImplementationOnce(() => ({
      isLoading: false,
      data: mockUser,
    }));

    createPostMock.mockImplementationOnce(() => ({
      isPending: false,
    }));

    renderComponent();

    mockPosts.forEach((post) => {
      expect(screen.getByText(post.title)).toBeInTheDocument();
      expect(screen.getByText(post.body)).toBeInTheDocument();
    });
  });

  it("navigates back when clicking back button ---->", () => {
    renderComponent();

    const backButton = screen.getByText("Back to Users");
    fireEvent.click(backButton);

    expect(mockNavigate).toHaveBeenCalledWith("/");
  });
});
