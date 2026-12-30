import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { redirect } from 'next/navigation'

async function createBooking(formData: FormData) {
  'use server'

  const shopId = formData.get('shopId') as string
  const serviceId = formData.get('serviceId') as string
  const employeeId = formData.get('employeeId') as string
  const date = formData.get('date') as string
  const time = formData.get('time') as string
  const name = formData.get('name') as string
  const phone = formData.get('phone') as string

  const startAt = new Date(`${date}T${time}:00`)
  const endAt = new Date(startAt.getTime() + 30 * 60000)
  const bookingCode = 'BB-' + Math.random().toString(36).substring(2, 8).toUpperCase()

  const { error } = await supabase.from('bookings').insert({
    booking_code: bookingCode,
    shop_id: shopId,
    service_id: serviceId || null,
    employee_id: employeeId || null,
    customer_name: name,
    customer_phone: phone,
    start_at: startAt.toISOString(),
    end_at: endAt.toISOString(),
    status: 'confirmed',
  })

  if (!error) {
    redirect(`/booking-success?code=${bookingCode}`)
  }
}

export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: shopId } = await params

  const { data: shop } = await supabase
    .from('shops').select('*').eq('id', shopId).single()

  const { data: services } = await supabase
    .from('services').select('*').eq('shop_id', shopId).eq('is_active', true)

  const { data: employees } = await supabase
    .from('employees').select('*').eq('shop_id', shopId).eq('is_active', true)

  if (!shop) {
    return (
      <main className="min-h-screen bg-[#F7F7F7] flex items-center justify-center" dir="rtl">
        <p className="text-2xl text-[#111111]">المحل غير موجود</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F7F7F7] text-[#222222]" dir="rtl">
      <nav className="bg-[#111111] text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <Link href={`/shops/${shopId}`} className="text-[#C69A50] hover:underline font-bold">← Retour</Link>
        <h1 className="text-xl font-bold text-[#C69A50]">BARBER BOOKING</h1>
      </nav>

      <div className="bg-[#111111] text-white py-10 px-4 text-center">
        <h2 className="text-3xl font-bold text-[#C69A50]">Réserver chez {shop.name}</h2>
        <p className="text-gray-400 mt-2">اختر الخدمة والحلاق والموعد المناسب</p>
      </div>

      <form action={createBooking} className="max-w-2xl mx-auto my-10 bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
        <input type="hidden" name="shopId" value={shopId} />

        <div className="mb-5">
          <label className="block font-bold mb-2 text-[#111111]">الخدمة *</label>
          <select name="serviceId" required className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none">
            <option value="">اختر خدمة...</option>
            {services?.map((s: any) => (
              <option key={s.id} value={s.id}>{s.name_ar} - {s.price} DH</option>
            ))}
          </select>
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2 text-[#111111]">الحلاق (اختياري)</label>
          <select name="employeeId" className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none">
            <option value="">أي حلاق متاح</option>
            {employees?.map((e: any) => (
              <option key={e.id} value={e.id}>{e.full_name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block font-bold mb-2 text-[#111111]">التاريخ *</label>
            <input type="date" name="date" required className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none" />
          </div>
          <div>
            <label className="block font-bold mb-2 text-[#111111]">الوقت *</label>
            <input type="time" name="time" required className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none" />
          </div>
        </div>

        <div className="mb-5">
          <label className="block font-bold mb-2 text-[#111111]">الاسم الكامل *</label>
          <input type="text" name="name" required placeholder="مثال: محمد العلوي" className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none" />
        </div>

        <div className="mb-6">
          <label className="block font-bold mb-2 text-[#111111]">رقم الهاتف *</label>
          <input type="tel" name="phone" required placeholder="06XXXXXXXX" className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none" />
        </div>

        <button type="submit" className="w-full bg-[#C69A50] text-[#111111] font-bold text-lg py-4 rounded-lg hover:bg-yellow-500 transition shadow-lg">
          ✅ Confirmer la réservation
        </button>
      </form>
    </main>
  )
}