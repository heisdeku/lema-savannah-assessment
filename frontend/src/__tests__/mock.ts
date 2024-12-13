export const mockUsers = [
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

export const mockUser = mockUsers[Math.floor(Math.random() * mockUsers.length)]

export const mockPosts = [
  {
    title: "Test Title",
    body: "Test Content",
    id: "1",
    userId: "1",
    createdAt: new Date().toISOString(),
  },
  {
    title: "Test Title 2",
    body: "Test Content 2",
    id: "2",
    userId: "2",
    createdAt: new Date().toISOString(),
  },
  {
    title: "Test Title 3",
    body: "Test Content 3",
    id: "3",
    userId: "3",
    createdAt: new Date().toISOString(),
  },
];

export const mockPost = mockPosts[Math.floor(Math.random() * mockPosts.length)]