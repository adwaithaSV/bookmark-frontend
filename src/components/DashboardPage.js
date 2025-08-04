import React, { useState, useEffect } from 'react';
import * as api from '../services/api';
import Pagination from '../components/Pagination'; 

function DashboardPage() {
    const [pageData, setPageData] = useState({ content: [], totalPages: 0 });
    const [newBookmark, setNewBookmark] = useState({ title: '', url: '' });
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState('');

    const fetchBookmarks = async (page = 0) => {
        try {
            const response = await api.getBookmarks(page, 3, 'addedTime,desc', searchTerm);
            setPageData(response.data);
        } catch (err) {
            console.error("Failed to fetch bookmarks:", err);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchBookmarks();
        }, 300); // Debounce search input
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.addBookmark(newBookmark);
            setNewBookmark({ title: '', url: '' });
            fetchBookmarks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add bookmark.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this bookmark?')) {
            await api.deleteBookmark(id);
            fetchBookmarks();
        }
    };

    return (
        <div>
            <h2>My Bookmarks</h2>
            <div className="form-card">
                <h3>Add a New Bookmark</h3>
                {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleAddSubmit}>
                    <input type="text" placeholder="Title" value={newBookmark.title} onChange={e => setNewBookmark({...newBookmark, title: e.target.value})} required />
                    <input type="url" placeholder="URL (e.g., https://google.com)" value={newBookmark.url} onChange={e => setNewBookmark({...newBookmark, url: e.target.value})} required />
                    <button type="submit">Add Bookmark</button>
                </form>
            </div>

            <div className="list-card">
                <h3>Your Saved Links</h3>
                <input type="text" placeholder="Search by title or URL..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{marginBottom: '1rem'}}/>
                <table>
                  <thead>
                    <tr><th>Title</th><th>URL</th><th>Added</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {pageData.content.map(bookmark => (
                        <tr key={bookmark.id}>
                            <td>{bookmark.title}</td>
                            <td><a href={bookmark.url} target="_blank" rel="noopener noreferrer">{bookmark.url}</a></td>
                            <td>{new Date(bookmark.addedTime).toLocaleDateString()}</td>
                            <td>
                                <button onClick={() => handleDelete(bookmark.id)} style={{backgroundColor: 'var(--danger-color)'}}>Delete</button>
                            </td>
                        </tr>
                    ))}
                  </tbody>
                </table>
                <Pagination
                    currentPage={pageData.number}
                    totalPages={pageData.totalPages}
                    onPageChange={fetchBookmarks}
                />
            </div>
        </div>
    );
}

export default DashboardPage;