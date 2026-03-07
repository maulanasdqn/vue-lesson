export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

export interface CreateUserDto {
  name: string;
  username: string;
  email: string;
}

export interface UpdateUserDto {
  name?: string;
  username?: string;
  email?: string;
}
