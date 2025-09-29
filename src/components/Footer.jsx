export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-8 md:px-20">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">IELTSPro</h3>
          <p>Helping students achieve their dream IELTS score with modern training methods.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Courses</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <p>Email: info@ieltspro.com</p>
          <p>Phone: +91 9453432619</p>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-10">© 2025 IELTSPro. All rights reserved.</div>
    </footer>
  )
}