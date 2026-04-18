import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white px-4">

      {/* 🔵 Bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="bubble w-20 h-20 left-10 animation-delay-0"></div>
        <div className="bubble w-32 h-32 left-1/4 animation-delay-2000"></div>
        <div className="bubble w-16 h-16 left-1/2 animation-delay-4000"></div>
        <div className="bubble w-24 h-24 left-3/4 animation-delay-1000"></div>
        <div className="bubble w-40 h-40 left-[85%] animation-delay-3000"></div>
      </div>

      {/* 🔥 Content */}
      <div className="relative text-center z-10">
        <h1 className="text-[120px] font-extrabold drop-shadow-lg animate-bounce">
          404
        </h1>

        <h2 className="text-3xl font-semibold mb-4">
          Oops! Page Not Found
        </h2>

        <p className="text-lg opacity-90 mb-8">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        <Link
          to="/home"
          className="inline-block px-8 py-3 bg-white text-purple-600 font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;