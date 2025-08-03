import React, { useState } from 'react';
import { FaTools, FaMobileAlt, FaLaptop, FaSnowflake, FaPlug, FaShower, FaExclamationCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';
import RaiseRequestSheet from '../component/RaiseRequestSheet';

const services = [
    { name: 'Mobile Repair', icon: <FaMobileAlt /> },
    { name: 'Laptop Repair', icon: <FaLaptop /> },
    { name: 'AC Service', icon: <FaSnowflake /> },
    { name: 'Electrician', icon: <FaPlug /> },
    { name: 'Plumbing', icon: <FaShower /> },
];

const nearbyTechnicians = [
    { name: 'Ravi Sharma', distance: '1.2 km', rating: 4.5 },
    { name: 'Amit Verma', distance: '2.1 km', rating: 4.2 },
    { name: 'Suresh Kumar', distance: '3.5 km', rating: 4.7 },
];

const Dashboard = () => {
    const [open, setOpen] = useState(false);
    return (
        <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-white p-4 pb-24">

            {/* Header */}
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-indigo-700">FixFinder</h1>
                <p className="text-gray-600 mt-1 text-sm">Hi Dhruv 👋</p>
            </div>

            {/* Service Categories */}
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Select Service</h2>
            <div className="flex overflow-x-auto gap-3 pb-2">
                {services.map((service, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="min-w-[120px] bg-white shadow-md rounded-xl p-3 text-center flex-shrink-0"
                    >
                        <div className="text-indigo-600 text-2xl mb-1">{service.icon}</div>
                        <p className="text-sm">{service.name}</p>
                    </motion.div>
                ))}
            </div>

            {/* Nearby Technicians */}
            <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-3">Nearby Technicians</h2>
            <div className="grid gap-3">
                {nearbyTechnicians.map((tech, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white shadow rounded-xl p-4 flex items-center justify-between"
                    >
                        <div>
                            <h3 className="font-semibold">{tech.name}</h3>
                            <p className="text-sm text-gray-500">{tech.distance} away</p>
                            <p className="text-sm text-yellow-600">⭐ {tech.rating}</p>
                        </div>
                        <button className="bg-indigo-600 text-white text-sm px-4 py-1 rounded-md hover:bg-indigo-700 transition">
                            Request
                        </button>
                    </motion.div>
                ))}
            </div>

            <div className="p-4">
                <RaiseRequestSheet open={open} setOpen={setOpen} />
            </div>
        </div>
    );
};

export default Dashboard;
