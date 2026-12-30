import { useCanGoBack, useRouter } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

// Goes to the previous page; when the page was opened directly (no history in this app), goes Home
export default function BackButton({ className = '' }) {
    const router = useRouter()
    const canGoBack = useCanGoBack()
    return (
        <button type="button" aria-label="Go back"
            onClick={() => (canGoBack ? router.history.back() : router.navigate({ to: '/' }))}
            className={`grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:bg-slate-50 ${className}`}
        >
            <ArrowLeft size={16} aria-hidden="true" />
        </button>
    )
}
