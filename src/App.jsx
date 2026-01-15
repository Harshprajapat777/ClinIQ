function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold text-indigo-600 mb-4">
        ClinIQ
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Your Intelligent Clinical Assistant
      </p>

      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Welcome
        </h2>
        <p className="text-gray-600 mb-6">
          Get started with your clinical workflow management.
        </p>
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200">
          Get Started
        </button>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        Powered by React + Tailwind CSS
      </p>
    </div>
  )
}

export default App
