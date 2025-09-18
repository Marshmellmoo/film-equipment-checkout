// components/EquipmentList.js
'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function EquipmentList() {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'equipment'));
        const equipmentList = [];
        querySnapshot.forEach((doc) => {
          equipmentList.push({
            id: doc.id,
            ...doc.data()
          });
        });
        setEquipment(equipmentList);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching equipment:', error);
        setLoading(false);
      }
    };

    fetchEquipment();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl text-black font-bold mb-6">Film Equipment</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipment.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-2 text-black">{item.name}</h3>
            <p className="text-gray-600 mb-2">{item.type}</p>
            <p className="text-sm text-gray-500 mb-4">{item.description}</p>
            <div className="flex justify-between items-center">
              <span 
                className={`px-2 py-1 rounded text-sm ${
                  item.isAvailable 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {item.isAvailable ? 'Available' : 'Checked Out'}
              </span>
              <button 
                className={`px-4 py-2 rounded text-white ${
                  item.isAvailable 
                    ? 'bg-blue-500 hover:bg-blue-600' 
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
                disabled={!item.isAvailable}
              >
                {item.isAvailable ? 'Check Out' : 'Unavailable'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}