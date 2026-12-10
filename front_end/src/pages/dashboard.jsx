import { useLocation } from "react-router-dom"

function Dashboard(){
    const location = useLocation();
    const userdata = location.state?.ldata ?? {};

   return (
        <>
            <div className="min-h-screen bg-[#0a0a0a] text-white px-6 py-10">

                {/* Header */}
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-3xl font-bold">
                        <span className="text-green-400">L</span>aptop
                        <span className="text-red-500">X</span>
                    </h1>

                    <button className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg font-semibold transition">
                        Logout
                    </button>
                </div>

                {/* Welcome Section */}
                <div className="bg-[#151515] border border-gray-800 rounded-2xl p-8 mb-10">
                    <h2 className="text-4xl font-bold mb-3">
                        Welcome Back,
                        <span className="text-green-400"> {userdata.name}</span>
                    </h2>

                    <p className="text-gray-400 text-lg">
                        Manage your account and explore your dashboard.
                    </p>
                </div>

                {/* User Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-[#151515] border border-gray-800 rounded-xl p-6 hover:border-green-400 transition">
                        <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-3">
                            Username
                        </h3>

                        <p className="text-2xl font-semibold text-green-400">
                            {userdata.name}
                        </p>
                    </div>

                    <div className="bg-[#151515] border border-gray-800 rounded-xl p-6 hover:border-red-500 transition">
                        <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-3">
                            Email Address
                        </h3>

                        <p className="text-2xl font-semibold text-red-400 break-words">
                            {userdata.email}
                        </p>
                    </div>

                </div>

                {/* Footer */}
                <div className="mt-16 text-center text-gray-600">
                    <p>© 2026 LaptopX. All rights reserved.</p>
                </div>

            </div>
        </>
    );
}
export default Dashboard;
