import React from "react";
import Sidebar from "../../components/comman/Sidebar";

const BuildingPage = () => {

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 p-6 bg-gray-100 min-h-screen">
                <h1 className="text-2xl font-bold mb-4">Building Management</h1>
                <p>Manage your buildings here.</p>
                {/* Add building management functionalities here */}
            </div>
        </div>
    );
}
export default BuildingPage;