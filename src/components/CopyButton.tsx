import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

type Props = {
  text: string
  label?: string
  className?: string
}

export function CopyButton({
  text,
  label = 'Kopijuoti',
  className = '',
}: Props) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`lab-btn-secondary ${copied ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : ''} ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-lab-accent" aria-hidden />
          Nukopijuota
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden />
          {label}
        </>
      )}
    </button>
  )
}
