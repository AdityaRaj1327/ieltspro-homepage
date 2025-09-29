const features = [
  { title: "Speaking Practice", desc: "Improve fluency with daily speaking sessions.", icon: "🗣️" },
  { title: "Mock Tests", desc: "Experience real exam simulations for better preparation.", icon: "📘" },
  { title: "AI Band Score", desc: "Get instant feedback and predicted band score.", icon: "🤖" },
  { title: "Expert Trainers", desc: "Learn from certified IELTS experts.", icon: "🎓" },
]

export default function Features() {
  return (
    <section className="py-20 px-8 md:px-20 bg-white">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Us?</h2>
      <div className="grid gap-8 md:grid-cols-4">
        {features.map((f, i) => (
          <div key={i} className="bg-blue-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800">{f.title}</h3>
            <p className="text-gray-600 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}