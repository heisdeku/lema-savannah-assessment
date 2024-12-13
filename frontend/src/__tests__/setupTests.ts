import "@testing-library/jest-dom";

jest.mock("react-router", () => ({
  // ...jest.requireActual("react-router"),
  useNavigate: jest.fn(),
  useParams: jest.fn(() => ({ userId: "1" })),
  useSearchParams: jest.fn(),
}));

jest.mock("@/services/post/query", () => ({
  usePostsQuery: jest.fn(),
}));

jest.mock("@/services/post/mutation", () => ({
  useCreatePost: jest.fn(),
  useDeletePost: jest.fn(),
}));

jest.mock("@/services/user/query", () => ({
  useUsersQuery: jest.fn(),
  useUserQuery: jest.fn(),
  useUserCountQuery: jest.fn(),
}));

jest.mock("@/lib/env", () => ({
  environmentVar: {
    BASE_URL: "https://mocked-api-url.com",
  },
}));

Object.defineProperty(global, "importMeta", {
  writable: true,
  value: {
    env: {
      VITE_API_BASE_URL: "https://mocked-api-url.com",
    },
  },
});
