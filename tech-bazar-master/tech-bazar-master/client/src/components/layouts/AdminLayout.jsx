import React, { useState } from 'react'
import Sidebar from '../admin/Sidebar'
import { Outlet } from 'react-router-dom'
import AdminNavbar from '../admin/AdminNavbar'
import AdminProtected from '../admin/AdminProtected'

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    return <AdminProtected>
        <div >
            <Sidebar setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
            <div className="lg:pl-72">
                <AdminNavbar setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
                <main >
                    <div className="px-4 sm:px-6 lg:px-8">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    </AdminProtected>
}

export default AdminLayout