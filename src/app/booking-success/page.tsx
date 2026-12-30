import Link from 'next/link'

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams

  return (
    <main className="min-h-screen bg-[#F7F7F7] flex items-center justify-center px-4" dir="rtl">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full border border-gray-200">
        <div className="text-7xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-[#111111] mb-2">تم الحجز بنجاح!</h1>
        <p className="text-gray-600 mb-6">Votre réservation a été confirmée.</p>

        <div className="bg-[#111111] text-[#C69A50] font-bold text-2xl py-4 px-6 rounded-lg mb-6 tracking-wider">
          {code}
        </div>

        <p className="text-sm text-gray-500 mb-6">احتفظ بهذا الكود لإبرازه عند وصولك للمحل</p>

        <Link href="/" className="inline-block bg-[#C69A50] text-[#111111] font-bold px-8 py-3 rounded-lg hover:bg-yellow-500 transition">
          العودة للرئيسية
        </Link>
      </div>
    </main>
  )
}