import EquipmentList from '../components/EquipmentList';
import Navbar from '../components/Navbar';
import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Total Equipment</h3>
            <p className="text-3xl font-bold text-blue-600">24</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Available</h3>
            <p className="text-3xl font-bold text-green-600">18</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Checked Out</h3>
            <p className="text-3xl font-bold text-red-600">6</p>
          </div>
        </div>
        <EquipmentList />
      </div>
    </Layout>
  );
}