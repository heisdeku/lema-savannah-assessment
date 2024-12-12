export interface Address {
  id: number;
  user_id: number;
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
