export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-neutral-500">
      <p>Built with React &amp; Tailwind &mdash; {new Date().getFullYear()}</p>
    </footer>
  )
}
