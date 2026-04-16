import Header from '../components/shared/Header';
import MpesaCheckout from '../components/shared/MpesaCheckout';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800 font-sans selection:bg-perfectorGold selection:text-white">
      <Header />

      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[90vh] py-20 flex items-center justify-center overflow-hidden bg-gray-50 border-b border-gray-200">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-white/30 z-10" />
        <div className="absolute inset-0 flex items-center justify-center z-0 opacity-10">
          <div className="w-full h-full bg-perfectorNavy"></div>
        </div>

        <div className="relative z-20 text-center px-5 max-w-6xl mx-auto mt-10">
          <span className="inline-block py-1.5 px-4 bg-perfectorNavy text-perfectorGold text-xs md:text-sm font-bold tracking-widest uppercase rounded-full mb-6 shadow-lg">
            Welcome to the Hub
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-perfectorNavy uppercase tracking-tighter leading-[0.9] md:leading-[0.85] mb-6 md:mb-8">
            We Are <br/> <span className="text-perfectorGold italic font-serif tracking-normal">Perfectors</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-700 font-medium max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed">
            From Passion to Action. A unified digital platform driving high-end creativity, seamless cyber business, and real community impact across Kenya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
            <button className="px-8 md:px-10 py-4 md:py-5 bg-perfectorGold text-perfectorNavy font-black uppercase tracking-widest hover:bg-perfectorNavy hover:text-white transition-all w-full sm:w-auto rounded shadow-xl text-base md:text-lg">
              Explore Platform
            </button>
            <button className="px-8 md:px-10 py-4 md:py-5 border-4 border-perfectorNavy text-perfectorNavy font-black uppercase tracking-widest hover:bg-perfectorNavy hover:text-white transition-all w-full sm:w-auto rounded shadow-xl text-base md:text-lg">
              Live Events
            </button>
          </div>
        </div>
      </section>

      {/* 2. MISSION / ABOUT BLOCK */}
      <section className="bg-perfectorNavy py-16 md:py-24 text-center px-5 relative overflow-hidden shadow-inner">
        <div className="absolute left-0 top-0 w-64 h-64 bg-perfectorGold/20 blur-[100px] rounded-full" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase mb-6 leading-tight">
            Bridging the gap between <br className="hidden md:block"/> <span className="text-perfectorGold">Youth Talent</span> and <span className="text-perfectorGold">Industry Success.</span>
          </h2>
          <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
            Perfectors Creative Hub is more than an agency. We provide the infrastructure for artists to thrive, businesses to scale with modern branding and cyber solutions, and communities to benefit from dedicated CSR outreach.
          </p>
        </div>
      </section>

      {/* 3. PARTNERS & TRUST */}
      <section className="py-12 md:py-16 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <p className="text-xs md:text-sm text-gray-400 uppercase tracking-[0.2em] md:tracking-[0.3em] mb-8 md:mb-10 font-black">Trusted by Innovative Brands</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-24 grayscale opacity-70">
            <span className="text-xl md:text-2xl font-black tracking-widest text-perfectorNavy uppercase">Majengo Brand</span>
            <span className="text-xl md:text-2xl font-black tracking-widest text-perfectorNavy uppercase">DITA Tech</span>
            <span className="text-xl md:text-2xl font-black tracking-widest text-perfectorNavy uppercase">Nairobi Arts</span>
            <span className="text-xl md:text-2xl font-black tracking-widest text-perfectorNavy uppercase">Safaricom</span>
          </div>
        </div>
      </section>

      {/* 4. CREATIVE SHOWCASE */}
      <section className="py-16 md:py-32 px-5 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        <div className="w-full md:w-1/2 relative">
          <div className="absolute -inset-4 bg-perfectorGold/20 blur-2xl z-0" />
          <div className="aspect-[4/5] bg-gray-100 relative z-10 flex items-center justify-center border-2 border-perfectorNavy rounded-xl overflow-hidden shadow-2xl">
             <span className="text-perfectorNavy/40 font-black tracking-widest text-xl md:text-2xl uppercase text-center px-4">[ Theatre Image ]</span>
          </div>
        </div>
        <div className="w-full md:w-1/2 text-center md:text-left mt-6 md:mt-0">
          <div className="inline-block px-4 py-1 bg-perfectorGold/20 text-perfectorNavy font-bold uppercase tracking-widest text-xs rounded mb-4">Pillar 01</div>
          <h2 className="text-4xl md:text-7xl font-black uppercase text-perfectorNavy mb-6 leading-none">Stage &amp; <br className="hidden md:block"/><span className="text-perfectorGold italic font-serif normal-case">Screen</span></h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 font-medium leading-relaxed">
            Showcasing world-class productions, short films, and stage plays. We handle everything from casting and talent development to high-end digital ticketing.
          </p>
          <ul className="space-y-4 mb-10 text-base md:text-lg text-perfectorNavy font-semibold text-left mx-auto max-w-sm md:max-w-none md:mx-0">
            <li className="flex items-center gap-3"><span className="text-perfectorGold text-2xl">✓</span> Live Stage Play Ticketing</li>
            <li className="flex items-center gap-3"><span className="text-perfectorGold text-2xl">✓</span> Actor &amp; Talent Auditions</li>
            <li className="flex items-center gap-3"><span className="text-perfectorGold text-2xl">✓</span> Short Film Premieres</li>
          </ul>
          <button className="w-full md:w-auto px-8 py-4 bg-perfectorNavy text-white font-bold uppercase tracking-widest hover:bg-perfectorGold transition-all rounded shadow-lg">
            View Upcoming Shows
          </button>
        </div>
      </section>

      {/* 5. CYBER & BRANDING MENU */}
      <section className="bg-gray-50 py-16 md:py-32 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-block px-4 py-1 bg-perfectorNavy text-white font-bold uppercase tracking-widest text-xs rounded mb-4">Pillar 02</div>
            <h2 className="text-4xl md:text-6xl font-black text-perfectorNavy uppercase">Cyber &amp; Design</h2>
            <p className="text-lg md:text-xl text-gray-600 mt-4 md:mt-6 max-w-3xl mx-auto">Professional digital services tailored for students, creatives, and businesses. Order online and pay instantly via M-Pesa.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { id: "01", title: "Logo Design", desc: "Professional vector logo design with full brand guidelines.", price: "KES 2,500", dark: false },
              { id: "02", title: "Online Apps", desc: "E-Citizen, KRA PIN, HELB, and passport application processing.", price: "From KES 200", dark: false },
              { id: "03", title: "Printing", desc: "High-quality document printing, scanning, and binding services.", price: "KES 10 / Pg", dark: false },
              { id: "04", title: "Merch Branding", desc: "Custom t-shirts, hoodies, and posters for your next big event.", price: "Custom Quote", dark: true }
            ].map((service) => (
              <div key={service.id} className={`p-6 md:p-8 rounded-xl shadow-lg border transition-all ${service.dark ? 'bg-gradient-to-br from-perfectorNavy to-gray-900 text-white border-transparent' : 'bg-white border-gray-100 hover:border-perfectorGold'}`}>
                <div className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-lg mb-6 text-xl md:text-2xl font-black ${service.dark ? 'bg-perfectorGold text-perfectorNavy' : 'bg-perfectorNavy text-perfectorGold'}`}>{service.id}</div>
                <h3 className={`text-xl md:text-2xl font-black mb-3 ${service.dark ? 'text-white' : 'text-perfectorNavy'}`}>{service.title}</h3>
                <p className={`text-sm md:text-base mb-6 min-h-[50px] md:min-h-[60px] ${service.dark ? 'text-gray-300' : 'text-gray-500'}`}>{service.desc}</p>
                <div className="text-xl md:text-2xl font-black text-perfectorGold mb-6">{service.price}</div>
                <button className={`w-full py-3 font-bold uppercase rounded transition-colors text-sm md:text-base ${service.dark ? 'bg-perfectorGold text-perfectorNavy hover:bg-white' : 'border-2 border-perfectorNavy text-perfectorNavy hover:bg-perfectorNavy hover:text-white'}`}>
                  Order Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. E-COMMERCE STORE */}
      <section className="py-16 md:py-32 max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 border-b-4 border-perfectorNavy pb-6 text-center md:text-left">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-perfectorNavy uppercase">The Tech Shop</h2>
            <p className="text-lg md:text-xl text-gray-600 mt-2 md:mt-4 font-medium">Premium phone accessories with pay-on-delivery.</p>
          </div>
          <button className="mt-6 md:mt-0 text-perfectorNavy font-black uppercase tracking-widest hover:text-perfectorGold transition-all text-sm md:text-lg">
            View Products →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[
            { name: "Privacy Screen Protector", price: "KES 800", cat: "Protection" },
            { name: "Matte Silicone Case", price: "KES 1,200", cat: "Cases" },
            { name: "Fast Charging Cable", price: "KES 650", cat: "Power" },
            { name: "Wireless Earbuds Pro", price: "KES 2,500", cat: "Audio" }
          ].map((item, idx) => (
            <div key={idx} className="group cursor-pointer bg-white border-2 border-gray-100 rounded-xl overflow-hidden hover:border-perfectorGold hover:shadow-2xl transition-all duration-300">
              <div className="aspect-square bg-gray-100 flex items-center justify-center relative">
                <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">[ Product ]</span>
                <div className="absolute inset-0 bg-perfectorNavy/5 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-5 md:p-6">
                <p className="text-[10px] md:text-xs text-perfectorGold font-bold uppercase tracking-wider mb-1 md:mb-2">{item.cat}</p>
                <h4 className="text-perfectorNavy font-black uppercase text-base md:text-lg mb-2 line-clamp-1">{item.name}</h4>
                <div className="flex justify-between items-center mt-4 md:mt-6">
                  <span className="text-xl md:text-2xl font-black text-perfectorNavy">{item.price}</span>
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-perfectorNavy text-white flex items-center justify-center rounded-full group-hover:bg-perfectorGold transition-colors text-lg md:text-xl font-bold">+</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. LIVE VOTING / TALENT LEADERBOARD */}
      <section className="bg-perfectorNavy py-16 md:py-32 border-y border-gray-200 relative overflow-hidden shadow-2xl">
        <div className="absolute right-0 bottom-0 w-64 h-64 md:w-96 md:h-96 bg-perfectorGold/10 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <div className="text-center mb-12 md:mb-20">
            <span className="px-3 md:px-4 py-1 md:py-1.5 bg-red-500 text-white font-black uppercase tracking-widest text-xs md:text-sm rounded-full animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]">
              Live Auditions
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase mt-6 md:mt-8 mb-3 md:mb-4">Community Spotlight</h2>
            <p className="text-lg md:text-xl text-gray-300">Support your favorite local creators. Cast your vote securely.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[
              { rank: "1st", name: "The Perfectors Hub Crew", votes: "5,420" },
              { rank: "2nd", name: "Urban Arts Theatre", votes: "4,890" },
              { rank: "3rd", name: "Daystar Drama Club", votes: "3,150" }
            ].map((competitor, idx) => (
              <div key={idx} className="bg-[#0A1120] border-2 border-white/10 rounded-2xl p-6 md:p-8 flex flex-col items-center text-center hover:border-perfectorGold transition-all shadow-xl">
                <div className="absolute -mt-10 md:-mt-12 bg-perfectorGold text-perfectorNavy font-black text-lg md:text-xl w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-4 border-perfectorNavy shadow-lg">
                  {competitor.rank}
                </div>
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/5 border-4 border-white/10 mb-4 md:mb-6 flex items-center justify-center mt-4">
                  <span className="text-[10px] md:text-xs text-gray-500 uppercase font-bold">[ Photo ]</span>
                </div>
                <h4 className="text-xl md:text-2xl text-white font-black mb-1 md:mb-2 uppercase">{competitor.name}</h4>
                <p className="text-xs md:text-sm text-perfectorGold font-bold tracking-widest uppercase mb-6 md:mb-8">Short Film</p>
                <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#11233F] p-4 rounded-xl border border-white/5">
                  <span className="text-xl md:text-2xl font-black text-white">{competitor.votes} <span className="text-xs md:text-sm text-gray-400 font-medium">Votes</span></span>
                  <button className="w-full sm:w-auto px-6 py-3 bg-white text-perfectorNavy text-xs md:text-sm font-black uppercase rounded hover:bg-perfectorGold transition-all">
                    VOTE NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MEET THE TEAM */}
      <section className="py-16 md:py-32 bg-white border-b border-gray-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <div className="inline-block px-4 py-1 bg-perfectorNavy/10 text-perfectorNavy font-bold uppercase tracking-widest text-xs rounded mb-6 md:mb-8">The Visionaries</div>
          <h2 className="text-4xl md:text-6xl font-black text-perfectorNavy uppercase mb-12 md:mb-16 leading-none">Meet The <br/> <span className="text-perfectorGold italic font-serif normal-case">Perfectors</span></h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-center sm:text-left">
            {[
              { title: "Founder & CEO" },
              { title: "Technical Director" },
              { title: "Creative Director" },
              { title: "Head of Impact" }
            ].map((member, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-gray-100 rounded-xl mb-4 md:mb-6 overflow-hidden relative border border-gray-200 group-hover:border-perfectorGold transition-all duration-300 mx-auto max-w-xs sm:max-w-none">
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-200 group-hover:scale-105 transition-transform duration-500">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-xs md:text-sm">[ Photo ]</span>
                  </div>
                </div>
                <h4 className="text-xl md:text-2xl font-black text-perfectorNavy uppercase mb-1">[ Name ]</h4>
                <p className="text-perfectorGold font-bold uppercase tracking-widest text-[10px] md:text-xs mb-3">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST NEWS */}
      <section className="py-16 md:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 text-center md:text-left">
            <div>
              <p className="text-perfectorGold font-bold uppercase tracking-widest mb-2 text-sm md:text-base">Updates</p>
              <h2 className="text-4xl md:text-5xl font-black text-perfectorNavy uppercase">Latest News</h2>
            </div>
            <button className="mt-4 md:mt-0 text-perfectorNavy font-bold uppercase tracking-widest border-b-2 border-perfectorNavy pb-1 hover:text-perfectorGold hover:border-perfectorGold transition-all text-xs md:text-sm">View All</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Daystar University Drama Club Partnership Announced", date: "April 15, 2026" },
              { title: "How Cyber Services Are Empowering Local Businesses", date: "April 10, 2026" },
              { title: "Perfectors Creative Hub Hosts Annual Youth Auditions", date: "April 02, 2026" }
            ].map((news, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="h-40 md:h-48 bg-gray-200 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-perfectorNavy/10 group-hover:bg-transparent transition-colors" />
                   <span className="text-gray-400 font-bold uppercase text-xs md:text-sm">[ Article Image ]</span>
                </div>
                <div className="p-5 md:p-6">
                  <p className="text-[10px] md:text-xs text-perfectorGold font-bold tracking-widest uppercase mb-2 md:mb-3">{news.date}</p>
                  <h4 className="text-lg md:text-xl font-black text-perfectorNavy mb-4 group-hover:text-perfectorGold transition-colors">{news.title}</h4>
                  <p className="text-perfectorNavy font-bold text-xs md:text-sm uppercase tracking-widest">Read More →</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SOCIAL MEDIA FEED */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-perfectorGold font-bold uppercase tracking-widest mb-2 text-sm md:text-base">Join The Conversation</p>
            <h2 className="text-4xl md:text-5xl font-black text-perfectorNavy uppercase mb-6">Follow Our Feed</h2>
            <div className="flex justify-center gap-4">
              <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-perfectorGold hover:text-white transition-colors flex items-center justify-center font-bold text-perfectorNavy">IG</button>
              <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-perfectorGold hover:text-white transition-colors flex items-center justify-center font-bold text-perfectorNavy">TK</button>
              <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-perfectorGold hover:text-white transition-colors flex items-center justify-center font-bold text-perfectorNavy">X</button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4].map((post) => (
              <div key={post} className="relative aspect-[4/5] bg-gray-100 rounded-xl overflow-hidden group cursor-pointer border border-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px] md:text-xs">[ Social Video ]</span>
                </div>
                {/* Hover Overlay with Likes/Comments */}
                <div className="absolute inset-0 bg-perfectorNavy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-bold">
                  <div className="flex items-center gap-2">
                    <span className="text-perfectorGold">♥</span> 1.2k
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-perfectorGold">💬</span> 84
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
             <button className="px-8 py-3 border-2 border-perfectorNavy text-perfectorNavy font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-perfectorNavy hover:text-white transition-all rounded">
              Load More Posts
            </button>
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS */}
      <section className="py-16 md:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h2 className="text-4xl font-black text-perfectorNavy uppercase mb-12 md:mb-16">What The Community Says</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((t) => (
              <div key={t} className="p-6 md:p-8 bg-white border border-gray-200 rounded-xl text-left relative shadow-sm">
                <span className="text-6xl text-perfectorGold absolute top-4 left-4 opacity-20 font-serif">&quot;</span>
                <p className="text-gray-700 font-medium leading-relaxed relative z-10 mb-8 italic">
                  &quot;The Perfectors Hub completely transformed our event ticketing. The M-Pesa integration was flawless, and the dashboard tracking saved us hours of accounting.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-perfectorNavy rounded-full flex items-center justify-center text-white font-bold">C{t}</div>
                  <div>
                    <p className="font-black text-perfectorNavy uppercase text-sm md:text-base">Client Name</p>
                    <p className="text-[10px] md:text-xs text-perfectorGold font-bold uppercase">Event Organizer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. SEAMLESS CHECKOUT EXPERIENCE */}
      <section className="py-16 md:py-32 max-w-7xl mx-auto px-5 flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-16">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <div className="inline-block px-4 py-1 bg-perfectorNavy/10 text-perfectorNavy font-bold uppercase tracking-widest text-[10px] md:text-xs rounded mb-4 md:mb-6">Financial Technology</div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-perfectorNavy uppercase mb-4 md:mb-6 leading-none">Instant <br className="hidden md:block"/> Checkout.</h2>
          <p className="text-base md:text-xl text-gray-600 font-medium leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
            Powered by Safaricom Daraja API. Whether you are buying an event ticket, paying for cyber services, or ordering a phone accessory, our M-Pesa STK Push integration ensures a frictionless, secure transaction in seconds.
          </p>
        </div>
        
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
           <MpesaCheckout />
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-perfectorNavy pt-16 md:pt-20 pb-8 md:pb-10">
        <div className="max-w-7xl mx-auto px-5 flex flex-col items-center text-center">
          <div className="mb-6 md:mb-8 bg-white px-5 py-2 md:px-6 md:py-3 rounded inline-block shadow-lg">
             <span className="text-xl md:text-3xl font-black text-perfectorNavy tracking-widest uppercase">PERFECTORS</span>
             <p className="text-[10px] md:text-xs text-perfectorGold font-bold tracking-[0.2em] mt-1">CREATIVE HUB</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 lg:gap-12 text-[10px] md:text-sm font-bold tracking-widest uppercase text-white/70 mb-8 md:mb-12 px-4">
            <a href="#" className="hover:text-perfectorGold transition-colors">Creativity</a>
            <a href="#" className="hover:text-perfectorGold transition-colors">Business</a>
            <a href="#" className="hover:text-perfectorGold transition-colors">Impact</a>
            <a href="#" className="hover:text-perfectorGold transition-colors">Events</a>
            <a href="#" className="hover:text-perfectorGold transition-colors">Shop</a>
            <a href="#" className="hover:text-perfectorGold transition-colors text-perfectorGold">Admin</a>
          </div>
          <div className="w-full h-px bg-white/10 mb-6 md:mb-8" />
          <p className="text-[10px] md:text-xs text-white/40 tracking-widest font-medium uppercase px-4">
            © 2026 PERFECTORS CREATIVE HUB. FROM PASSION TO ACTION. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>

    </main>
  );
}