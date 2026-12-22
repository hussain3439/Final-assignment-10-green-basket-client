
import Link from "next/link"
import {
  ShieldAlert,
  Home,
  ArrowLeft,
  Leaf,
  LockKeyhole,
} from "lucide-react"

const UnauthorizedPage = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50 px-4 py-12">

      {/* Background Decorations */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-200/30 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="relative w-full max-w-lg">

        {/* Brand */}
        <Link
          href="/"
          className="mb-8 flex items-center justify-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-600/20">
            <Leaf size={22} />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-gray-900">
            Green<span className="text-green-600">Basket</span>
          </span>
        </Link>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-green-100 bg-white p-8 text-center shadow-xl shadow-green-900/5 sm:p-10">

          {/* Icon */}
          <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
            <div className="absolute inset-2 rounded-full border border-red-100" />
            <ShieldAlert
              size={46}
              strokeWidth={1.7}
              className="text-red-500"
            />
          </div>

          {/* Error Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-1.5">
            <LockKeyhole size={14} className="text-red-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Error 403 · Forbidden
            </span>
          </div>

          {/* Content */}
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Access Denied!
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-gray-500 sm:text-base">
            Oops! You don t have permission to access this page.
            Please make sure youre logged in with an account
            that has the required access.
          </p>

          {/* Divider */}
          <div className="my-8 border-t border-dashed border-gray-200" />

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-green-600/30"
            >
              <Home size={17} />
              Back to Home
            </Link>

            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-green-200 hover:bg-green-50 hover:text-green-700"
            >
              <ArrowLeft size={17} />
              Login Again
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Green Basket. All rights reserved.
        </p>
      </div>
    </main>
  )
}

export default UnauthorizedPage
