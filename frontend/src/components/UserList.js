import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
    const [user, setUsers] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/api/users')
        .then(response => {
            console.log('Data dari API:', response.data);
            setUsers([response.data]);
        }) 
        .catch(error => console.error('Error fetching data:',error));
    }, []);

    return (
        <div>
            <h2>Daftar Pengguna</h2>
            <ul>
                {user.length > 0 ? (
                    user.map(user => (
                        <li key={user.id}>{user.nama} - {user.email}</li>
                    ))
                ) : (
                    <p>Data tidak tersedia</p>
                )}
            </ul>
        </div>
    );
}

export default UserList;