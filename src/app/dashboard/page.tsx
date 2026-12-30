'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [shops, setShops] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { router.push('/login'); return }
      setUser(user)

      const { data: b, error: e1 } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false })

      const { data: s, error: e2 } = await supabase
        .from('shops')
        .select('id, name')

      if (e1) setErr('خطأ في قراءة الحجوزات: ' + e1.message)
      if (e2) setErr((p) => p + ' | خطأ في قراءة المحلات: ' + e2.message)

      console.log('RAW bookings:', b, e1)

      setBookings(b || [])
      setShops(s || [])
      setLoading(false)
    })
  }, [router])

  const getShopName = (shopId: string) =>
    shops.find((s) => s.id === shopId)?.name || '—'

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F7F7] flex items-center justify-center" dir="rtl">
        <p className="text-xl text-[#111111] animate-pulse">جاري التحميل...</p>
      </main>
    )
  }

  if (!user) return null

  const role = user.user_metadata?.role === 'owner' ? 'صاحب محل' : 'زبون'

  return (
    <main className="min-h-screen bg-[#F7F7F7] text-[#222222]" dir="rtl">
      <nav className="bg-[#111111] text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-[#C69A50]">BARBER BOOKING — Dashboard</h1>
        <button onClick={handleLogout} className="bg-[#C69A50] text-[#111111] px-4 py-2 rounded-md font-bold hover:bg-yellow-500 transition">
          تسجيل الخروج
        </button>
      </nav>

      <div className="max-w-5xl mx-auto py-10 px-4">
        {err && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 text-sm">{err}</div>
        )}

        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-[#111111] mb-2">
            مرحباً، {user.user_metadata?.full_name || 'صاحب المحل'} 👋
          </h2>
          <p className="text-gray-500">
            نوع الحساب: <span className="font-bold text-[#C69A50]">{role}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#111111] text-white rounded-2xl p-6 text-center">
            <p className="text-4xl font-bold text-[#C69A50]">{bookings.length}</p>
            <p className="text-gray-400 mt-2">إجمالي الحجوزات</p>
          </div>
          <div className="bg-[#C69A50] text-[#111111] rounded-2xl p-6 text-center">
            <p className="text-4xl font-bold">{bookings.filter((b) => b.status === 'confirmed').length}</p>
            <p className="font-medium mt-2">حجوزات مؤكدة</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center border border-gray-200">
            <p className="text-4xl font-bold text-[#111111]">{shops.length}</p>
            <p className="text-gray-500 mt-2">محلات نشطة</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-[#111111] mb-4">📋 قائمة الحجوزات</h3>

        {bookings.length === 0 ? (
          <p className="text-gray-500">لا توجد حجوزات بعد.</p>
        ) : (
          <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-200">
            <table className="w-full text-right">
              <thead className="bg-[#111111] text-[#C69A50]">
                <tr>
                  <th className="p-4 font-bold">الكود</th>
                  <th className="p-4 font-bold">الزبون</th>
                  <th className="p-4 font-bold">الهاتف</th>
                  <th className="p-4 font-bold">المحل</th>
                  <th className="p-4 font-bold">الموعد</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-t border-gray-200 hover:bg-[#F7F7F7]">
                    <td className="p-4 font-bold text-[#C69A50]">{b.booking_code}</td>
                    <td className="p-4">{b.customer_name}</td>
                    <td className="p-4">{b.customer_phone}</td>
                    <td className="p-4">{getShopName(b.shop_id)}</td>
                    <td className="p-4 text-sm text-gray-600">
                      {new Date(b.start_at).toLocaleString('fr-MA')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link href="/" className="text-[#C69A50] font-bold hover:underline">← العودة للرئيسية</Link>
        </div>
      </div>
    </main>
  )
}