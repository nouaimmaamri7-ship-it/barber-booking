'use client'

import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState<'customer' | 'owner'>('customer')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError(error.message)
      } else {
        router.push('/')
      }
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name, role },
        },
      })
      if (error) {
        setError(error.message)
      } else {
        alert('تم إنشاء الحساب! تحقق من بريدك الإلكتروني لتأكيد الحساب.')
        setIsLogin(true)
      }
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F7F7] flex items-center justify-center px-4" dir="rtl">
      <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md w-full border border-gray-200">
        <h1 className="text-3xl font-bold text-[#C69A50] text-center mb-2">BARBER BOOKING</h1>
        <p className="text-center text-gray-500 mb-8">
          {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <label className="block font-bold mb-2 text-[#111111]">الاسم الكامل *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none"
                  placeholder="محمد العلوي"
                />
              </div>

              <div>
                <label className="block font-bold mb-2 text-[#111111]">نوع الحساب *</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'customer' | 'owner')}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none"
                >
                  <option value="customer">زبون</option>
                  <option value="owner">صاحب محل</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block font-bold mb-2 text-[#111111]">البريد الإلكتروني *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="block font-bold mb-2 text-[#111111]">كلمة المرور *</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#C69A50] focus:outline-none"
              placeholder="6 أحرف على الأقل"
            />
          </div>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>
          )}

          <button
            type="submit"
            className="w-full bg-[#C69A50] text-[#111111] font-bold text-lg py-4 rounded-lg hover:bg-yellow-500 transition shadow-lg"
          >
            {isLogin ? 'تسجيل الدخول' : 'إنشاء الحساب'}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}{' '}
          <button
            onClick={() => {
              setIsLogin(!isLogin)
              setError('')
            }}
            className="text-[#C69A50] font-bold hover:underline"
          >
            {isLogin ? 'أنشئ حساباً' : 'سجّل دخولك'}
          </button>
        </p>
      </div>
    </main>
  )
}