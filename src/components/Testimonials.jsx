const testimonials = [
  { name: "Aisha Khan", text: "The speaking practice sessions boosted my confidence. I scored Band 7.5!" },
  { name: "Rahul Sharma", text: "The mock tests felt just like the real exam. Highly recommended." },
  { name: "Emily Chen", text: "The AI feedback was so accurate. Helped me focus on weak areas." },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-8 md:px-20 bg-gradient-to-r from-blue-50 to-blue-100">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What Our Students Say</h2>
      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <p className="text-gray-600 italic">“{t.text}”</p>
            <h4 className="mt-4 font-semibold text-gray-800">— {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  )
}