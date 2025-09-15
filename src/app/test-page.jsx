'use client'

export default function TestPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Next.js Conversion Test
        </h1>
        <p className="text-lg text-gray-600">
          If you can see this, the basic Next.js setup is working!
        </p>
        <div className="mt-8">
          <a 
            href="/" 
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Go to Home
          </a>
        </div>
      </div>
    </div>
  )
}
