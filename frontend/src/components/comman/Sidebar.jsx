import React from 'react';
// import { Building2, FlaskConical, LayoutDashboard, School, Settings, Calendar, BookOpen } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard',   path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'Departments',  path: '/departments' },
        { name: 'Faculties',  path: '/faculties' },
        { name: 'Labs',  path: '/labs' },
        { name: 'TimeTables',path: '/timetables' },
        { name: 'Settings',  path: '/settings' },
    ];

    return (
        <div className="w-64 h-screen bg-gray-800 text-white flex flex-col">
            <div className="p-4 text-2xl font-bold border-b border-gray-700">
                TimeTable Maker
            </div>
            <nav className="flex-1 p-4">
                {menuItems.map((item) => (
                    <NavLink

                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center p-2 mb-2 rounded hover:bg-gray-700 transition-colors ${
                                isActive ? 'bg-gray-700' : ''
                            }`  
                        }
                    >
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.name} 
                    </NavLink>
                ))}
            </nav>
        </div>
    );
}
export default Sidebar;
