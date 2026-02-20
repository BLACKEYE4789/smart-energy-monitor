import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ children }) {
    return (
        <div className="layout">
            <Sidebar />
            <div className="main-content">
                <Header />
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    );
}
