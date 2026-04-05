import Link from 'next/link';
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Tv,
  Droplets,
  Zap,
  ShoppingBag,
  Layers,
  Package,
  Star,
  Award,
  Users,
  ThumbsUp,
} from 'lucide-react';

/* ─── Product catalogue ─────────────────────────────────── */
const products = [
  {
    icon: Package,
    name: 'Fridge Stands',
    description:
      'Heavy-duty stands built to safely support all refrigerator sizes. Rust-resistant finish, adjustable feet for level placement, with extra shelf space underneath.',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-700',
    tag: 'Best Seller',
  },
  {
    icon: Tv,
    name: 'TV Stands',
    description:
      'Sleek and sturdy TV stands available in multiple sizes. Accommodates all screen sizes with cable management slots and additional shelf storage.',
    bg: 'bg-indigo-50',
    iconColor: 'text-indigo-700',
    tag: 'Popular',
  },
  {
    icon: Layers,
    name: 'Washing Machine Stands',
    description:
      'Vibration-dampening stands for front-load and top-load washing machines. Elevate your machine for easy access and improved airflow.',
    bg: 'bg-sky-50',
    iconColor: 'text-sky-700',
    tag: null,
  },
  {
    icon: Droplets,
    name: 'Matka Stands',
    description:
      'Traditional yet elegant matka stands crafted for stability. Available in a variety of finishes to complement your home décor.',
    bg: 'bg-amber-50',
    iconColor: 'text-amber-700',
    tag: null,
  },
  {
    icon: Star,
    name: 'Bath Stools',
    description:
      'Non-slip, waterproof bath stools ideal for elderly care, kids, or just a comfortable bathing experience. Easy to clean and maintain.',
    bg: 'bg-teal-50',
    iconColor: 'text-teal-700',
    tag: null,
  },
  {
    icon: Zap,
    name: 'Juicers',
    description:
      'Powerful and easy-to-use juicers for daily fresh juice needs. Multiple speed settings, easy assembly, and dishwasher-safe parts.',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-700',
    tag: 'New',
  },
  {
    icon: ShoppingBag,
    name: 'Kitchenware Items',
    description:
      'A wide collection of premium kitchenware — cookware, storage containers, utensils, and more. Everything you need for a well-equipped kitchen.',
    bg: 'bg-rose-50',
    iconColor: 'text-rose-700',
    tag: 'Wide Range',
  },
];

/* ─── Contacts ──────────────────────────────────────────── */
const contacts = [
  { name: 'Jignesh Jasani', phone: '9426914798' },
  { name: 'Chirag Jasani', phone: '9428233917' },
  { name: 'Hiren Jasani', phone: '9428233918' },
];

/* ─── Why choose us ─────────────────────────────────────── */
const strengths = [
  { icon: Award, label: 'Quality Assured', desc: 'Every product meets strict quality standards before it reaches you.' },
  { icon: ThumbsUp, label: 'Trusted Since Years', desc: 'Thousands of happy customers across Gujarat and beyond.' },
  { icon: Users, label: 'Family Business', desc: 'A close-knit team that treats every customer like family.' },
  { icon: CheckCircle, label: 'Wide Range', desc: 'From kitchen essentials to home utility — all under one roof.' },
];

/* ═══════════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <div id="home" className="flex flex-col">

      {/* ── 1. HERO ──────────────────────────────────────────── */}
      <section className="relative bg-[#1a365d] text-white overflow-hidden">
        {/* decorative blobs */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#c5a059]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/5 blur-2xl pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-8 py-24 sm:py-32 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            {/* text */}
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block bg-[#c5a059]/20 border border-[#c5a059]/40 text-[#e8c97a] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                Home & Kitchen Utility Products
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-['Playfair_Display'] leading-tight mb-6">
                Quality Products for<br />
                <span className="text-[#c5a059]">Every Home</span>
              </h1>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl mb-10 mx-auto md:mx-0">
                Giriraj Marketing brings you durable, affordable, and stylish home utility items —
                from fridge stands to kitchenware — trusted by families across Gujarat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="#products"
                  className="btn-gold inline-flex items-center justify-center gap-2 bg-[#c5a059] text-white font-bold px-8 py-3.5 rounded-lg text-base"
                >
                  Explore Products <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#contact"
                  className="btn-outline inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-bold px-8 py-3.5 rounded-lg text-base hover:border-white transition-colors"
                >
                  <Phone className="w-5 h-5" /> Contact Us
                </a>
              </div>
            </div>

            {/* stats card */}
            <div className="flex-shrink-0 w-full max-w-sm">
              <div className="bg-white/8 backdrop-blur border border-white/15 rounded-2xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {[
                    { value: '7+', label: 'Product Categories' },
                    { value: '500+', label: 'Happy Customers' },
                    { value: '10+', label: 'Years in Business' },
                    { value: '100%', label: 'Quality Assured' },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="text-3xl font-extrabold font-['Playfair_Display'] text-[#c5a059]">{s.value}</p>
                      <p className="text-xs text-gray-400 mt-1 leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-6 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['JJ', 'CJ', 'HJ'].map((init) => (
                      <div key={init} className="w-8 h-8 rounded-full bg-[#c5a059] flex items-center justify-center text-[#1a365d] text-xs font-bold border-2 border-[#1a365d]">
                        {init}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-300">Trusted by families since years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ABOUT ──────────────────────────────────────────── */}
      <section id="about" className="py-20 bg-[#faf8f5]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* left: visual card stack */}
            <div className="lg:w-5/12 w-full flex-shrink-0">
              <div className="relative">
                {/* background card */}
                <div className="absolute inset-0 bg-[#1a365d]/8 rounded-3xl transform rotate-3 scale-95" />
                {/* main card */}
                <div className="relative bg-[#1a365d] rounded-3xl p-10 text-white shadow-2xl overflow-hidden">
                  <div className="absolute -bottom-12 -right-12 w-48 h-48 border-4 border-[#c5a059]/25 rounded-full" />
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#c5a059]/10 rounded-full blur-2xl" />
                  <Package className="w-12 h-12 text-[#c5a059] mb-6" />
                  <h3 className="text-2xl font-['Playfair_Display'] font-bold mb-4">Built on Trust</h3>
                  <p className="text-gray-300 leading-relaxed text-sm mb-8">
                    From our very first product to the thousands we've delivered since, the values of quality, fairness, and customer care have never changed.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { v: '10+', l: 'Years in Business' },
                      { v: '7+', l: 'Product Lines' },
                    ].map((s) => (
                      <div key={s.l} className="bg-white/8 rounded-xl p-4">
                        <p className="text-2xl font-bold font-['Playfair_Display'] text-[#c5a059]">{s.v}</p>
                        <p className="text-xs text-gray-400 mt-1">{s.l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* right: text */}
            <div className="lg:w-7/12">
              <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-2">Who We Are</span>
              <h2 className="text-3xl md:text-5xl font-['Playfair_Display'] font-extrabold text-[#1a365d] leading-tight mb-6">
                Your Trusted Partner for<br />Home Utility Products
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                <strong className="text-gray-800">Giriraj Marketing</strong> is a family-run business based in Gujarat, dedicated to supplying premium home and kitchen utility products to retailers and households across the region.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We believe every home deserves quality products at fair prices. Whether you're looking for a sturdy fridge stand, a well-designed TV stand, or everyday kitchenware, we have the right product for you — backed by personal service and honest dealings.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {strengths.map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="mt-0.5 bg-[#1a365d]/8 p-2 rounded-lg flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#1a365d]" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{label}</p>
                      <p className="text-gray-500 text-xs leading-relaxed mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. PRODUCTS ───────────────────────────────────────── */}
      <section id="products" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">

          {/* section header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-2">What We Offer</span>
            <h2 className="text-3xl md:text-5xl font-['Playfair_Display'] font-extrabold text-[#1a365d] mb-4">
              Our Product Range
            </h2>
            <span className="accent-line mx-auto mb-5" />
            <p className="text-gray-500 text-lg leading-relaxed">
              From utility stands to kitchenware essentials — browse our carefully curated selection of home products.
            </p>
          </div>

          {/* grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(({ icon: Icon, name, description, bg, iconColor, tag }) => (
              <div
                key={name}
                className={`product-card relative bg-white rounded-2xl border border-gray-100 p-6 shadow-sm overflow-hidden`}
              >
                {tag && (
                  <span className="absolute top-4 right-4 bg-[#c5a059] text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                )}
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg font-['Playfair_Display'] mb-2">{name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 mt-4 text-[#1a365d] text-sm font-semibold hover:text-[#c5a059] transition-colors group"
                >
                  Enquire <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            ))}

            {/* CTA card — last slot */}
            <div className="product-card bg-[#1a365d] rounded-2xl p-6 flex flex-col justify-between shadow-sm border border-[#1a365d]">
              <div>
                <ShoppingBag className="w-10 h-10 text-[#c5a059] mb-4" />
                <h3 className="text-white font-bold text-lg font-['Playfair_Display'] mb-2">Need Something Else?</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We stock a wide variety of home & kitchen items. Reach out to us directly for bulk orders or custom requirements.
                </p>
              </div>
              <a
                href="#contact"
                className="btn-gold mt-6 inline-flex items-center justify-center gap-2 bg-[#c5a059] text-white font-bold px-5 py-2.5 rounded-lg text-sm"
              >
                Get in Touch <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CONTACT ────────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-[#faf8f5]">
        <div className="container mx-auto px-4 lg:px-8">

          {/* section header */}
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[#c5a059] text-xs font-bold uppercase tracking-widest block mb-2">Get In Touch</span>
            <h2 className="text-3xl md:text-5xl font-['Playfair_Display'] font-extrabold text-[#1a365d] mb-4">
              Contact Us
            </h2>
            <span className="accent-line mx-auto mb-5" />
            <p className="text-gray-500 text-lg leading-relaxed">
              We're always happy to help with product enquiries, bulk orders, or any questions you may have.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

              {/* top banner */}
              <div className="bg-[#1a365d] px-8 py-6 flex items-center gap-4">
                <div className="bg-[#c5a059]/20 p-3 rounded-xl">
                  <Package className="w-7 h-7 text-[#c5a059]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl font-['Playfair_Display']">Giriraj Marketing</h3>
                  <p className="text-gray-300 text-sm flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#c5a059]" /> Gujarat, India
                  </p>
                </div>
              </div>

              {/* contact grid */}
              <div className="p-8">
                <div className="grid sm:grid-cols-2 gap-5 mb-6">
                  {contacts.map(({ name, phone }) => (
                    <a
                      key={name}
                      href={`tel:${phone}`}
                      className="group flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-[#1a365d] hover:border-[#1a365d] transition-all duration-250"
                    >
                      <div className="w-11 h-11 bg-[#1a365d] group-hover:bg-[#c5a059] rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                        <Phone className="w-5 h-5 text-white group-hover:text-[#1a365d]" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 group-hover:text-white text-sm transition-colors">{name}</p>
                        <p className="text-[#1a365d] group-hover:text-[#c5a059] font-semibold text-base transition-colors">
                          +91 {phone}
                        </p>
                      </div>
                    </a>
                  ))}

                  {/* Email — spans full width on sm+ */}
                  <a
                    href="mailto:girirajmkt2250@gmail.com"
                    className="group sm:col-span-2 flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-[#1a365d] hover:border-[#1a365d] transition-all duration-250"
                  >
                    <div className="w-11 h-11 bg-[#c5a059] group-hover:bg-[#c5a059]/80 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 group-hover:text-white text-sm transition-colors">Email Us</p>
                      <p className="text-[#1a365d] group-hover:text-[#c5a059] font-semibold text-base transition-colors break-all">
                        girirajmkt2250@gmail.com
                      </p>
                    </div>
                  </a>
                </div>

                {/* business hours note */}
                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
                  <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-amber-800 text-sm leading-relaxed">
                    <strong>Business Hours:</strong> Monday – Saturday, 9:00 AM – 7:00 PM. We typically respond to emails within the same business day.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
