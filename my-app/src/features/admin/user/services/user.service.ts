// File: src/features/admin/user/services/user.service.ts
import { User } from '../models/user.model';
// Dữ liệu mẫu (Giống Backend Jmix)
let MOCK_USERS: User[] = [
    {
        id: '550e8400-e29b-41d4-a716-446655440000',
        username: 'admin',
        firstName: 'Quản trị',
        lastName: 'Hệ thống',
        email: 'admin@company.com',
        active: true,
        version: 1
    },
    {
        id: '550e8400-e29b-41d4-a716-446655440001',
        username: 'nhanvien',
        firstName: 'Nguyễn Văn',
        lastName: 'A',
        email: 'nhanviena@company.com',
        active: true,
        version: 1
    },
    {
        id: '550e8400-e29b-41d4-a716-446655440002',
        username: 'nghivec',
        firstName: 'Trần Thị',
        lastName: 'B',
        email: 'nghivec@company.com',
        active: false, // User này đã nghỉ việc
        version: 1
    },
];
export const userService = {
    // 1. Lấy danh sách (Giả lập search)
    search: async (): Promise<User[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([...MOCK_USERS]);
            }, 500);
        });
    },
    // ... (Các hàm getById, create, delete tương tự, chỉ thay đổi dữ liệu)
    // 2. Lấy chi tiết 1 user
    getById: async (id: string): Promise<User | undefined> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MOCK_USERS.find(u => u.id === id));
            }, 300);
        });
    },
    // 3. Tạo mới (Create)
    create: async (user: Omit<User, 'id'>): Promise<void> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Tạo ID giả kiểu UUID
                const newUser = { ...user, id: crypto.randomUUID() };
                MOCK_USERS.push(newUser as User);
                resolve();
            }, 500);
        });
    },
    // 4. Xóa (Delete)
    delete: async (id: string): Promise<void> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                MOCK_USERS = MOCK_USERS.filter(u => u.id !== id);
                resolve();
            }, 500);
        });
    }
};