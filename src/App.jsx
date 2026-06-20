import Description from "../components/Description"
import Image from "../components/Image"
import Name from "../components/Name"
import Price from "../components/Price"


export default function App() {


  const firstName = "Ahmed";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex flex-col items-center justify-center py-10 px-4">

      <div
        className="bg-white rounded-xl shadow-lg overflow-hidden w-80 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
      >

        <Image />

        <div className="p-5 space-y-2">
          <Name />
          <Price />
          <Description />
        </div>


      </div>
      <p className="mt-6 text-2xl font-semibold text-indigo-800">
        {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
      </p>

      {firstName && (
        <img
          src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200"
          alt="Greeting"
          className="mt-4 w-32 h-32 rounded-full object-cover border-4 border-indigo-300"
        />
      )}
    </div>
  )
}
