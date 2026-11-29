export default function PhoneFrame({ children }) {
  return (
    <div className="min-h-dvh bg-canvas md:bg-stage md:px-6 md:py-8">
      <div className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-canvas md:h-[min(844px,calc(100dvh-4rem))] md:min-h-0 md:overflow-hidden md:rounded-[1.75rem] md:border md:border-line">
        {children}
      </div>
    </div>
  )
}
