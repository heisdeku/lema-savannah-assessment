import { PostItem } from "@/components/post/post-item";
import { useDeletePost } from "@/services/post/mutation";
import { fireEvent, render, screen } from "@testing-library/react";
import { mockPost } from "../mock";

const deletePostMock = jest.fn();
(useDeletePost as jest.Mock).mockReturnValue({ mutate: deletePostMock });

describe("PostCard Component", () => {
  const mockProps = mockPost

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the post card with title and content", () => {
    render(<PostItem post={mockProps} />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies correct classes for styling", () => {
    const { container } = render(<PostItem post={mockProps} />);

    const card = container.querySelector(".bg-card");
    expect(card).toHaveClass(
      "flex",
      "h-[293px]",
      "shadow-md",
      "overflow-hidden"
    );

    const title = screen.getByText("Test Title");
    expect(title).toHaveClass("text-lg", "font-medium", "leading-5");
  });

  it("truncates long content with line-clamp", () => {
    const longContent =
      "This is a very long content that should be truncated. ".repeat(20);
    render(<PostItem post={{ ...mockProps, body: longContent }} />);

    const content = screen.getByText(/This is a very long content/);
    expect(content).toHaveClass("text-ellipsis");
  });

  it("calls useDeletePost mutation when delete button icon is clicked", () => {
    render(<PostItem post={mockProps} />);

    const deleteButton = screen.getByRole("button");
    fireEvent.click(deleteButton);
    expect(deletePostMock).toHaveBeenCalledWith(mockProps);
    expect(deletePostMock).toHaveBeenCalledTimes(1);
  });
});
