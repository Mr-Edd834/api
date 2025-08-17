import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Effect running');  // Debug log
    const fetchUsers = async () => {
      try {
        console.log('Fetching users...');  // Debug log
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        console.log('Response:', response);  // Debug log
        setListOfUser(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error:', err);  // Debug log
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  console.log('Rendering with state:', { listOfUser, loading, error });  // Debug log

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="user-list">
      <h1>User List</h1>
      <ul>
        {listOfUser.map(user => (
          <li key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;