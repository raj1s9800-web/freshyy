/*
Freshyy - Single-file React + Tailwind app
Instructions:
1) Create a new React app (Vite or CRA). Example with Vite:
   npm create vite@latest freshyy -- --template react
   cd freshyy
   npm install
2) Install Tailwind CSS (follow Tailwind docs). Quick setup:
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   // in tailwind.config.js set content to ['./index.html','./src/**/*.{js,jsx,ts,tsx}']
   // in src/index.css add Tailwind base/utilities (see Tailwind docs)
3) Replace src/App.jsx with the component below and src/index.css with Tailwind imports.
4) Run: npm run dev (Vite) or npm start (CRA).
5) Replace PHONE_NUMBER_WHATSAPP in the code with your WhatsApp number in international format without + (e.g. 919876543210).

This single-file component contains:
- Responsive navbar
- Home (Hero) with logo
- Products grid with sample vegetables and prices
- Gallery
- About
- Contact form (submits to mailto:) and WhatsApp "Order Now" button
- Inline SVG logo (green & white)

-- Code starts here --
*/

import React, { useState } from 'react';

const PHONE_NUMBER_WHATSAPP = 'PHONE_NUMBER_WHATSAPP'; // replace with e.g. 919876543210

const logoSVG = (
  <svg width="140" height="40" viewBox="0 0 400 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="120" rx="18" fill="transparent" />
    <g transform="translate(6,12)">
      <path d="M40 20c-12 0-22 10-22 22 0 12 10 22 22 22s22-10 22-22c0-12-10-22-22-22z" fill="#2F855A"/>
      <path d="M34 10c-8 0-20 6-26 18 6-4 14-6 22-6 10 0 18 4 24 9 2-10-6-21-20-21z" fill="#68D391" opacity="0.95"/>
      <text x="90" y="40" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="44" fill="#1A4729">Freshyy</text>
    </g>
  </svg>
);

const productsData = [
  { id: 1, name: 'Tomato', price: 40, unit: 'kg', img: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=600&q=60' },
  { id: 2, name: 'Potato', price: 25, unit: 'kg', img: 'https://images.unsplash.com/photo-1546069901-eacef0df6022?auto=format&fit=crop&w=600&q=60' },
  { id: 3, name: 'Carrot', price: 60, unit: 'kg', img: 'https://images.unsplash.com/photo-1582515073490-399813c2f9f6?auto=format&fit=crop&w=600&q=60' },
  { id: 4, name: 'Spinach', price: 30, unit: 'bunch', img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=60' },
  { id: 5, name: 'Capsicum', price: 90, unit: 'kg', img: 'https://images.unsplash.com/photo-1582515073490-399813c2f9f6?auto=format&fit=crop&w=600&q=60' },
  { id: 6, name: 'Onion', price: 45, unit: 'kg', img: 'https://images.unsplash.com/photo-1589923188900-1e9d4f7c9c45?auto=format&fit=crop&w=600&q=60' },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);

  const addToCart = (p) => {
    setCart(prev => [...prev, p]);
    const msg = `I would like to order ${p.name} - ${p.price} per ${p.unit}.`;
    const url = `https://wa.me/${PHONE_NUMBER_WHATSAPP}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const contactSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get('name');
    const email = form.get('email');
    const message = form.get('message');
    const mailto = `mailto:yourshop@example.com?subject=${encodeURIComponent('Contact from '+name)}&body=${encodeURIComponent(message + '\n\nContact: ' + email)}`;
    window.location.href = mailto;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-800">
      <header className="bg-white/60 backdrop-blur sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage('home')}>
            {logoSVG}
          </div>
          <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
            <button onClick={() => setPage('home')} className={`py-2 px-3 rounded hover:bg-green-100 ${page==='home'?'text-green-700':''}`}>Home</button>
            <button onClick={() => setPage('products')} className={`py-2 px-3 rounded hover:bg-green-100 ${page==='products'?'text-green-700':''}`}>Products</button>
            <button onClick={() => setPage('gallery')} className={`py-2 px-3 rounded hover:bg-green-100 ${page==='gallery'?'text-green-700':''}`}>Gallery</button>
            <button onClick={() => setPage('about')} className={`py-2 px-3 rounded hover:bg-green-100 ${page==='about'?'text-green-700':''}`}>About</button>
            <button onClick={() => setPage('contact')} className={`py-2 px-3 rounded hover:bg-green-100 ${page==='contact'?'text-green-700':''}`}>Contact</button>
          </nav>
          <div className="flex items-center gap-3">
            <a href={`https://wa.me/${PHONE_NUMBER_WHATSAPP}`} target="_blank" rel="noreferrer" className="hidden md:inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700">
              Order via WhatsApp
            </a>
            <button onClick={() => setPage('contact')} className="md:hidden p-2 bg-green-600 text-white rounded">Order</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {page === 'home' && (
          <section className="grid md:grid-cols-2 gap-8 items-center mt-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-green-800">Freshyy — Fresh from Farm to Your Home</h1>
              <p className="mt-4 text-lg text-gray-600">Daily fresh vegetables, locally sourced and carefully selected. Order now and get doorstep delivery.</p>
              <div className="mt-6 flex gap-4">
                <button onClick={() => setPage('products')} className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700">Shop Vegetables</button>
                <a href={`https://wa.me/${PHONE_NUMBER_WHATSAPP}?text=${encodeURIComponent('Hi! I want to place an order.')}`} className="px-6 py-3 border border-green-600 text-green-700 rounded-lg hover:bg-green-50">Order on WhatsApp</a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-gray-600">
                <div className="bg-white p-4 rounded-lg shadow-sm">🚚 Fast local delivery</div>
                <div className="bg-white p-4 rounded-lg shadow-sm">🌱 Fresh & seasonal produce</div>
                <div className="bg-white p-4 rounded-lg shadow-sm">💯 Quality guaranteed</div>
                <div className="bg-white p-4 rounded-lg shadow-sm">🧾 Easy reorders via WhatsApp</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-lg">
              <img src="https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=60" alt="fresh vegetables" className="w-full h-80 object-cover rounded-lg" />
            </div>
          </section>
        )}

        {page === 'products' && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-green-800">Our Vegetables</h2>
            <p className="text-gray-600 mt-2">Select fresh items and place order directly on WhatsApp.</p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
              {productsData.map(p => (
                <div key={p.id} className="bg-white rounded-xl shadow p-4 flex flex-col">
                  <img src={p.img} alt={p.name} className="w-full h-36 object-cover rounded-md" />
                  <div className="mt-3 flex-1">
                    <h3 className="font-semibold text-lg">{p.name}</h3>
                    <p className="text-gray-500 text-sm mt-1">Price: ₹{p.price}/{p.unit}</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => addToCart(p)} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Order</button>
                    <button onClick={() => alert('Added to cart (demo)')} className="px-4 py-2 border rounded-md">Add</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'gallery' && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-green-800">Gallery</h2>
            <p className="text-gray-600 mt-2">A few shots of our fresh produce and shop.</p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              {[1,2,3,4,5,6].map(i => (
                <img key={i} src={`https://images.unsplash.com/photo-15${i}00?auto=format&fit=crop&w=600&q=60`} alt={`gallery-${i}`} className="w-full h-44 object-cover rounded-md shadow-sm" />
              ))}
            </div>
          </section>
        )}

        {page === 'about' && (
          <section className="mt-10 bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-semibold text-green-800">About Freshyy</h2>
            <p className="text-gray-600 mt-3">Freshyy started with a simple idea — bring the farm closer to your kitchen. We partner with local farmers to bring seasonal, pesticide-free vegetables at fair prices. Our promise is fresh produce, transparent sourcing, and friendly service.</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div className="p-4 border rounded">
                <h4 className="font-semibold">Our Mission</h4>
                <p className="text-sm text-gray-600 mt-2">Healthy food for every home.</p>
              </div>
              <div className="p-4 border rounded">
                <h4 className="font-semibold">Why Choose Us</h4>
                <p className="text-sm text-gray-600 mt-2">Farm fresh, doorstep delivery, easy WhatsApp orders.</p>
              </div>
            </div>
          </section>
        )}

        {page === 'contact' && (
          <section className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-2xl font-semibold text-green-800">Contact Us</h2>
              <p className="text-gray-600 mt-2">Have a question or want to place a large order? Get in touch!</p>
              <form onSubmit={contactSubmit} className="mt-4 space-y-3">
                <input name="name" required placeholder="Your name" className="w-full border rounded px-3 py-2" />
                <input name="email" type="email" required placeholder="Your email" className="w-full border rounded px-3 py-2" />
                <textarea name="message" rows="4" required placeholder="Message" className="w-full border rounded px-3 py-2"></textarea>
                <div className="flex gap-3">
                  <button type="submit" className="px-5 py-2 bg-green-600 text-white rounded">Send Message</button>
                  <a href={`https://wa.me/${PHONE_NUMBER_WHATSAPP}?text=${encodeURIComponent('Hello Freshyy, I want to place an order.')}`} target="_blank" rel="noreferrer" className="px-5 py-2 border rounded">Order on WhatsApp</a>
                </div>
              </form>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-green-800">Visit / Call</h3>
              <p className="text-gray-600 mt-2">Address: Your Shop Street, Your City</p>
              <p className="text-gray-600 mt-1">Phone: +91 XXXXXXXXXX</p>
              <div className="mt-4">
                <iframe title="map" className="w-full h-64 rounded" src="https://www.google.com/maps/embed?pb=!1m18!2m12!1m3"></iframe>
              </div>
            </div>
          </section>
        )}

      </main>

      <footer className="mt-12 bg-green-900 text-white py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">{logoSVG}<div className="text-sm">© {new Date().getFullYear()} Freshyy</div></div>
          <div className="text-sm">Made with ❤️ • Local produce • Delivery across nearby areas</div>
        </div>
      </footer>
    </div>
  );
}
