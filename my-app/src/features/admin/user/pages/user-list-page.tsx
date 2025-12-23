// File: src/features/admin/user/pages/user-list-page.tsx
import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { User } from '../models/user.model';
import { userService } from '../services/user.service';
export default function UserListPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const loadData = async () => {
        setLoading(true);
        try {
            const data = await userService.search();
            setUsers(data);
        } catch (error) {
            console.error("Lỗi tải dữ liệu", error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        loadData();
    }, []);
    // Custom hiển thị Họ tên đầy đủ
    const fullNameTemplate = (rowData: User) => {
        return `${rowData.firstName || ''} ${rowData.lastName || ''}`.trim();
    }
    // Custom hiển thị cột Active (Boolean)
    const statusBodyTemplate = (rowData: User) => {
        return (
            <Tag
                value={rowData.active ? 'Hoạt động' : 'Đã khóa'}
                severity={rowData.active ? 'success' : 'danger'}
            />
        );
    };
    const actionBodyTemplate = (rowData: User) => {
        return (
            <div className="flex gap-2">
                <Button icon="pi pi-pencil" rounded text severity="info" aria-label="Edit" />
                <Button
                    icon="pi pi-trash"
                    rounded
                    text
                    severity="danger"
                    aria-label="Delete"
                    onClick={async () => {
                        if(confirm('Bạn có chắc muốn xóa?')) {
                            await userService.delete(rowData.id);
                            loadData();
                        }
                    }}
                />
            </div>
        );
    };
    return (
        <div className="card bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold">Danh sách Người dùng</h1>
                <Button label="Thêm mới" icon="pi pi-plus" />
            </div>
            <DataTable value={users} loading={loading} tableStyle={{ minWidth: '50rem' }}>
                <Column field="username" header="Tài khoản"></Column>
                <Column header="Họ tên" body={fullNameTemplate}></Column>
                <Column field="email" header="Email"></Column>
                <Column field="active" header="Trạng thái" body={statusBodyTemplate}></Column>
                <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '8rem' }}></Column>
            </DataTable>
        </div>
    );
}