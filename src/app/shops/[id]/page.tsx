import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default async function ShopDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id: shopId } = await params

  const { data: shop } = await supabase
    .from('shops')
    .select('*')
    .eq('id', shopId)
    .single()

  const { data: employees } = await supabase
    .from('employees')
    .select('*')
    .eq('shop_id', shopId)
    .eq('is_active', true)

  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('shop_id', shopId)
    .eq('is_active', true)

  if (!shop) {
    return (
      <main className="min-h-screen bg-[#F7F7F7] flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#111111] mb-4">المحل غير موجود</h1>
          <Link href="/" className="text-[#C69A50] hover:underline">← العودة للرئيسية</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F7F7F7] text-[#222222]" dir="rtl">
      <nav className="bg-[#111111] text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-50">
        <Link href="/" className="text-[#C69A50] hover:underline font-bold">
          ← Retour
        </Link>
        <h1 className="text-xl font-bold text-[#C69A50]">BARBER BOOKING</h1>
      </nav>

      <section className="bg-[#111111] text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="text-6xl mb-4">💈</div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#C69A50] mb-4">
            {shop.name}
          </h1>
          <p className="text-gray-300 text-lg mb-2">📍 {shop.address}, {shop.city}</p>
          <div className="flex items-center justify-center gap-2">
            <span className="bg-[#C69A50] text-[#111111] px-3 py-1 rounded-md font-bold">
              ⭐ {shop.rating}
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#111111] text-center mb-8">Nos Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services?.map((service: any) => (
              <div key={service.id} className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#111111]">{service.name_fr}</h3>
                    <p className="text-sm text-gray-500">{service.name_ar}</p>
                  </div>
                  <span className="bg-[#C69A50] text-[#111111] font-bold px-3 py-1 rounded-md">
                    {service.price} DH
                  </span>
                </div>
                <p className="text-sm text-gray-600">⏱️ {service.duration_minutes} دقيقة</p>
              </div>
            ))}
          </div>
          {(!services || services.length === 0) && (
            <p className="text-center text-gray-500 py-8">لا توجد خدمات متاحة حالياً</p>
          )}
        </div>
      </section>

      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#111111] text-center mb-8">Notre Équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {employees?.map((emp: any) => (
              <div key={emp.id} className="bg-[#F7F7F7] rounded-xl p-6 text-center border border-gray-200">
                <div className="w-20 h-20 bg-[#111111] rounded-full mx-auto mb-4 flex items-center justify-center text-3xl text-[#C69A50]">
                  👤
                </div>
                <h3 className="font-bold text-[#111111]">{emp.full_name}</h3>
                <p className="text-sm text-gray-500">حلاق محترف</p>
              </div>
            ))}
          </div>
          {(!employees || employees.length === 0) && (
            <p className="text-center text-gray-500 py-8">لا يوجد حلاقون متاحون حالياً</p>
          )}
        </div>
      </section>

      <section className="py-12 px-4 bg-[#111111] text-center">
        <Link
          href={`/shops/${shopId}/booking`}
          className="inline-block bg-[#C69A50] text-[#111111] font-bold text-xl px-12 py-4 rounded-lg hover:bg-yellow-500 transition shadow-lg"
        >
          Réserver maintenant
        </Link>
      </section>

      <footer className="bg-[#111111] text-gray-400 py-6 px-4 text-center border-t border-[#C69A50]/20">
        <p className="font-bold text-[#C69A50]">BARBER BOOKING</p>
        <p className="text-sm mt-2">© 2026 Barber Booking – Errachidia, Maroc</p>
      </footer>
    </main>
  )
}