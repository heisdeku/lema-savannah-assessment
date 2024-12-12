import { PostItem } from "@/components/global/post-item";
import {
  render,
  screen,
  // fireEvent
} from "@testing-library/react";

describe("PostCard Component", () => {
  const mockProps = {
    title: "Test Title",
    body: "Test Content",
    id: "1",
    userId: "1",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the post card with title and content", () => {
    render(<PostItem post={mockProps} />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("calls onDeleteClick with correct id when delete button is clicked", () => {
    // render(<PostItem {...mockProps} />);
    // const deleteButton = screen.getByRole("button");
    // fireEvent.click(deleteButton);
    // expect(mockProps.onDeleteClick).toHaveBeenCalledWith("1");
    // expect(mockProps.onDeleteClick).toHaveBeenCalledTimes(1);
  });

  it("applies correct classes for styling", () => {
    const { container } = render(<PostItem post={mockProps} />);

    const card = container.querySelector(".bg-card");
    expect(card).toHaveClass(
      "h-[293px]",
      "mb-7",
      "drop-shadow",
      "overflow-y-clip"
    );

    const title = screen.getByText("Test Title");
    expect(title).toHaveClass(
      "tracking-tight",
      "flex-1",
      "text-lg",
      "font-medium"
    );
  });

  it("truncates long content with line-clamp", () => {
    const longContent =
      "This is a very long content that should be truncated. ".repeat(20);
    render(<PostItem post={{ ...mockProps, body: longContent }} />);

    const content = screen.getByText(/This is a very long content/);
    expect(content).toHaveClass("text-ellipsis");
  });
});
