import type {
  User,
  CreateUserDto,
  UpdateUserDto,
  GetUsersParams,
  GetUsersResponse,
} from './users.types';

let mockUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: '2024-01-01' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: '2024-01-02' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', createdAt: '2024-01-03' },
  { id: '4', name: 'Alice Williams', email: 'alice@example.com', createdAt: '2024-01-04' },
  { id: '5', name: 'Charlie Brown', email: 'charlie@example.com', createdAt: '2024-01-05' },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const usersApiMock = {
  getUsers: async (params?: GetUsersParams): Promise<GetUsersResponse> => {
    await delay(500);

    let filteredUsers = [...mockUsers];

    if (params?.search) {
      const searchLower = params.search.toLowerCase();
      filteredUsers = filteredUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(searchLower) ||
          user.email?.toLowerCase().includes(searchLower)
      );
    }

    if (params?.sortBy) {
      filteredUsers.sort((a, b) => {
        const aValue = a[params.sortBy as keyof User] || '';
        const bValue = b[params.sortBy as keyof User] || '';
        const comparison = String(aValue).localeCompare(String(bValue));
        return params.sortOrder === 'desc' ? -comparison : comparison;
      });
    }

    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredUsers.length / limit);

    return {
      data: paginatedUsers,
      total: filteredUsers.length,
      page,
      limit,
      totalPages,
    };
  },

  getUserById: async (id: string): Promise<User> => {
    await delay(300);

    const user = mockUsers.find((u) => u.id === id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }
    return user;
  },

  createUser: async (data: CreateUserDto): Promise<User> => {
    await delay(400);

    const newUser: User = {
      id: String(mockUsers.length + 1),
      name: data.name,
      email: data.email,
      createdAt: new Date().toISOString(),
    };

    mockUsers.push(newUser);
    return newUser;
  },

  updateUser: async (id: string, data: UpdateUserDto): Promise<User> => {
    await delay(400);

    const userIndex = mockUsers.findIndex((u) => u.id === id);
    if (userIndex === -1) {
      throw new Error(`User with id ${id} not found`);
    }

    const updatedUser: User = {
      ...mockUsers[userIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    mockUsers[userIndex] = updatedUser;
    return updatedUser;
  },

  deleteUser: async (id: string): Promise<void> => {
    await delay(300);

    const userIndex = mockUsers.findIndex((u) => u.id === id);
    if (userIndex === -1) {
      throw new Error(`User with id ${id} not found`);
    }

    mockUsers.splice(userIndex, 1);
  },
};
