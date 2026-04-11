function App() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 md:px-8">
      <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.08)] sm:p-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold">
            Tiny client router
          </h1>
          <p>
            This is the <code>/app</code> entry screen. Clicking the button below
            uses the History API to switch to <code>/app/quiz</code> without a
            full page reload.
          </p>
        </div>
      </section>
    </main>
  )
}

export default App