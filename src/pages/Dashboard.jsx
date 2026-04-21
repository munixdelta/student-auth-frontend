import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Dashboard = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [newCourse, setNewCourse] = useState('');
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (!storedUser) {
            navigate('/');
        } else {
            const user = JSON.parse(storedUser);
            setUserInfo(user);
            setNewCourse(user.course);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/');
    };

    const handleUpdateCourse = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        
        try {
            const { data } = await API.put('/update-course', { course: newCourse });
            
            // Update local storage
            const updatedUser = { ...userInfo, course: data.course };
            localStorage.setItem('userInfo', JSON.stringify(updatedUser));
            setUserInfo(updatedUser);
            
            setMessage('Course updated successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Error updating course');
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        
        try {
            await API.put('/update-password', { oldPassword, newPassword });
            setMessage('Password updated successfully!');
            setOldPassword('');
            setNewPassword('');
        } catch (err) {
            setError(err.response?.data?.message || 'Error updating password');
        }
    };

    if (!userInfo) return <div>Loading...</div>;

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Welcome, {userInfo.name}!</h2>
                <button onClick={handleLogout} className="btn btn-danger">Logout</button>
            </header>

            {message && <div className="alert success">{message}</div>}
            {error && <div className="alert error">{error}</div>}

            <div className="dashboard-cards">
                <div className="card">
                    <h3>Student Info</h3>
                    <p><strong>Name:</strong> {userInfo.name}</p>
                    <p><strong>Email:</strong> {userInfo.email}</p>
                    <p><strong>Current Course:</strong> {userInfo.course}</p>
                </div>

                <div className="card">
                    <h3>Change Course</h3>
                    <form onSubmit={handleUpdateCourse}>
                        <div className="form-group">
                            <label>New Course</label>
                            <input 
                                type="text" 
                                value={newCourse} 
                                onChange={(e) => setNewCourse(e.target.value)} 
                                required 
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Update Course</button>
                    </form>
                </div>

                <div className="card">
                    <h3>Update Password</h3>
                    <form onSubmit={handleUpdatePassword}>
                        <div className="form-group">
                            <label>Old Password</label>
                            <input 
                                type="password" 
                                value={oldPassword} 
                                onChange={(e) => setOldPassword(e.target.value)} 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <label>New Password</label>
                            <input 
                                type="password" 
                                value={newPassword} 
                                onChange={(e) => setNewPassword(e.target.value)} 
                                required 
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Update Password</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
