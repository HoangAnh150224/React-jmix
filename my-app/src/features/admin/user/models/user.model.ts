// File: src/features/admin/user/models/user.model.ts
export interface User {
    id: string; // UUID
    username: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    active?: boolean;
    timeZoneId?: string;
    version?: number;
    password?: string; // Chỉ dùng khi tạo mới hoặc đổi mật khẩu
}