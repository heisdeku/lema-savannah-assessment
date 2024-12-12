export interface Address {
  id: string;
  user_id: string;
  street: string;
  city: string;
  state: string;
  zipcode: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  address: Address | null;
}
