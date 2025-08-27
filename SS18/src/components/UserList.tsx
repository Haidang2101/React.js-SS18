import { useMemo } from 'react'

interface User {
    id: number;
    name: string;
    age: number;
}

export default function UserList() {
    const users: User[] = [
        {
            id:1,
            name:"Nguyễn Hải Đăng",
            age:21
        },
        {
            id:2,
            name:"Đoàn Văn Long",
            age:20
        },
        {
            id:3,
            name:"Lê Duy Thịnh",
            age:19
        },
    ]
    const filteredUsers = useMemo (() => {
        return users.filter((user) => user.age > 18);
    }, [users]);
  return (
    <div>
        <h2>Danh Sach Nguoi Dung Tren 18</h2>
        <ul>
            {filteredUsers.map((user) => (
                <li key = {user.id}>
                    {user.name} - {user.age} tuoi
                </li>
            ))}
        </ul>
    </div>
  )
}