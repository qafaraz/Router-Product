function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full bg-white shadow-md rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center">Bizimlə Əlaqə</h1>
        <p className="text-gray-600 text-center mt-2">
          Sualın və ya təklifin varsa, bizə yaz 🤝
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="text-gray-700 font-medium">Ad Soyad</label>
            <input
              type="text"
              placeholder="Adınızı daxil edin..."
              className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium">Email</label>
            <input
              type="email"
              placeholder="Email daxil edin..."
              className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>
          <div>
            <label className="text-gray-700 font-medium">Mesaj</label>
            <textarea
              rows="4"
              placeholder="Mesajınızı yazın..."
              className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
          >
            Göndər ✉️
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
