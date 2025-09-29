export default function Hero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-r from-blue-50 to-blue-100 flex flex-col md:flex-row items-center justify-between px-8 md:px-20">
      <div className="max-w-lg space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Achieve Your Dream IELTS Score</h1>
        <p className="text-lg text-gray-600">Join our expert-led institute and practice with modern tools to boost your IELTS preparation.</p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700 transition">Get Started</button>
      </div>
     <img 
  src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238" 
  alt="IELTS Study" 
  className="w-full md:w-1/2 mt-10 md:mt-0 rounded-2xl shadow-lg" 
/> </section>
  )
}