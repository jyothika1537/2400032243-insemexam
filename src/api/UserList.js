import React, { useEffect, useState } from 'react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated delay like an API call
    setTimeout(() => {
      const indianUsers = [
        { id: 1, name: 'Aarav Sharma', email: 'aarav.sharma@example.in', phone: '+91 9876543210' },
        { id: 2, name: 'Priya Patel', email: 'priya.patel@example.in', phone: '+91 9123456789' },
        { id: 3, name: 'Rohan Mehta', email: 'rohan.mehta@example.in', phone: '+91 9988776655' },
        { id: 4, name: 'Ananya Reddy', email: 'ananya.reddy@example.in', phone: '+91 9786543210' },
        { id: 5, name: 'Karthik Iyer', email: 'karthik.iyer@example.in', phone: '+91 9012345678' },
        { id: 6, name: 'Sneha Nair', email: 'sneha.nair@example.in', phone: '+91 9345678901' },
        { id: 7, name: 'Vikram Deshmukh', email: 'vikram.deshmukh@example.in', phone: '+91 9456123789' },
        { id: 8, name: 'Meera Das', email: 'meera.das@example.in', phone: '+91 9567890123' },
        { id: 9, name: 'Arjun Singh', email: 'arjun.singh@example.in', phone: '+91 9678901234' },
        { id: 10, name: 'Diya Joshi', email: 'diya.joshi@example.in', phone: '+91 9789012345' }
      ];
      setUsers(indianUsers);
      setLoading(false);
    }, 1000); // 1 second delay for realism
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>🇮🇳 Indian User List</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {users.map((user) => (
          <li
            key={user.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              marginBottom: '10px',
              padding: '10px',
              background: '#f9f9f9'
            }}
          >
            <strong>{user.name}</strong> <br />
            📧 {user.email} <br />
            📞 {user.phone}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
