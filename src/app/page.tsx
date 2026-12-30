import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default async function Home() {
  const { data: shops, error } = await supabase
    .from('shops')
    .select('id, name, city, rating, status')
    .eq('status', 'approved')

  if (error) {
    console.error('Failed to fetch shops:', error.message)
  }

  return (
    <main className="min-h-screen bg-[#F7F7F7] text-[#222222]" dir="rtl">
      <nav className="bg-[#111111] text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-[#C69A50] tracking-wider">BARBER BOOKING</h1>
        <div className="flex gap-4 items-center">
          <Link href="/dashboard" className="text-white hover:text-[#C69A50] transition font-medium">لوحة التحكم</Link>
          <Link href="/login" className="text-white hover:text-[#C69A50] transition font-medium">تسجيل الدخول</Link>
          <button className="bg-[#C69A50] text-[#111111] px-5 py-2 rounded-md font-bold hover:bg-yellow-500 transition shadow-lg">Ajouter mon salon</button>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center text-center py-16 px-4">
        <h2 className="text-4xl md:text-6xl font-bold text-[#111111] mb-4">Trouvez votre barbier idéal</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl leading-relaxed">
          احجز موعدك في أفضل محلات الحلاقة في الرشيدية والمغرب بكل سهولة وأمان.
          <br />BOOK YOUR STYLE. YOUR TIME.
        </p>
        <div className="bg-white p-4 rounded-xl shadow-xl flex flex-col md:flex-row gap-4 w-full max-w-3xl border border-gray-200">
          <input type="text" placeholder="ابحث عن اسم المحل أو الحي..." className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C69A50]" />
          <select className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#C69A50] bg-white">
            <option>الرشيدية</option>
            <option>جميع المدن</option>
          </select>
          <button className="bg-[#111111] text-[#C69A50] font-bold px-8 py-3 rounded-lg hover:bg-gray-800 transition shadow-md">بحث</button>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-[#111111] text-center mb-2">محلات حلاقة مميزة</h3>
          <p className="text-gray-500 text-center mb-10">Salons populaires à Errachidia</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shops?.map((shop: any) => (
              <div key={shop.id} className="bg-[#F7F7F7] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition border border-gray-200 hover:-translate-y-1 duration-300">
                <div className="bg-[#111111] h-40 flex items-center justify-center text-6xl">💈</div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold text-[#111111]">{shop.name}</h4>
                    <span className="bg-[#C69A50] text-[#111111] text-sm font-bold px-2 py-1 rounded-md">⭐ {shop.rating}</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-3">📍 {shop.city} – Maroc</p>
                  <div className="flex justify-between items-center border-t border-gray-200 pt-3">
                    <span className="text-sm text-gray-600">ابتداءً من <strong className="text-[#111111]">25 DH</strong></span>
                    <Link href={`/shops/${shop.id}`} className="bg-[#111111] text-[#C69A50] text-sm font-bold px-4 py-2 rounded-lg hover:bg-gray-800 transition">احجز الآن</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#111111] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-[#C69A50] mb-10">Comment réserver ?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "اختر المحل", desc: "تصفّح محلات الحلاقة القريبة منك وقارن الخدمات والأسعار" },
              { num: "2", title: "اختر الموعد", desc: "حدد الخدمة والحلاق واليوم والساعة التي تناسبك" },
              { num: "3", title: "تأكيد فوري", desc: "احصل على رقم حجزك فوراً بدون انتظار موافقة" },
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center">
                <div className="w-14 h-14 bg-[#C69A50] text-[#111111] rounded-full flex items-center justify-center text-2xl font-bold mb-4">{step.num}</div>
                <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#111111] text-gray-400 py-8 px-4 border-t border-[#C69A50]/20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-bold text-[#C69A50] text-lg">BARBER BOOKING</p>
          <p className="text-sm">© 2026 Barber Booking – Errachidia, Maroc</p>
        </div>
      </footer>
    </main>
  )
}