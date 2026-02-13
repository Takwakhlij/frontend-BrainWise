import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export const Header = () => {
    const { user, toggleRole } = useAppContext();

    return (
        <header className="top-header">
            <div className="header-search">
                {/* Search Input Placeholder */}
                <div className="input-group" style={{ marginBottom: 0 }}>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <Search size={18} style={{ position: 'absolute', left: '10px', color: 'var(--color-text-secondary)' }} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="input-field"
                            style={{ paddingLeft: '36px', height: '40px', width: '100%' }}
                        />
                    </div>
                </div>
            </div>

            <div className="header-actions">
                <button className="btn btn-ghost" style={{ padding: '0.5rem' }}>
                    <Bell size={20} />
                </button>

                <div className="user-profile" onClick={toggleRole} title="Click to toggle role (Demo)">
                    <img src={user.avatar} alt="User" className="user-avatar" />
                    <div className="user-info">
                        <span className="user-name">{user.name}</span>
                        <span className="user-role">{user.role}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};
