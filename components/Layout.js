import Navbar from './Navbar';

export default function Layout({children}) {
    return (
        <div className = "flex min-h-screen bg-gray-100">
            <Navbar />
            <main className = "flex-1 ml-64">
                <div className = "p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}