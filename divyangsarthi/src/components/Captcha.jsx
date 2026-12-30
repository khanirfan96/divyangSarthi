import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, LoaderCircle, RefreshCw, Volume2 } from 'lucide-react'
import { apiErrorMessage, fetchCaptcha, fetchCaptchaAudio, verifyCaptcha } from '../api'

const VISUAL_LENGTH = 6
const svgSource = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` // an <img> never runs scripts inside the SVG

// Reads the code out loud. The audio URL carries the spoken text (?q=R 4 U J J 6); the browser's own voice is
// used when it has one, otherwise the URL is played.
function speakCaptcha(audioUrl) {
    const text = new URL(audioUrl).searchParams.get('q')
    if (text && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.rate = 0.7
        utterance.lang = 'en-US'
        speechSynthesis.cancel()
        return new Promise((resolve, reject) => {
            utterance.onend = resolve
            utterance.onerror = (event) => reject(new Error(event.error))
            speechSynthesis.speak(utterance)
        })
    }
    const audio = new Audio(audioUrl)
    return audio.play().then(() => new Promise((resolve) => { audio.onended = resolve }))
}

/**
 * Server CAPTCHA (picture code, or a sum with "Math"), checked as soon as the answer is complete.
 * onVerified(captchaId) is called once it passes; it then shows "Verified". Give it a new `key` to start over.
 */
export default function Captcha({ onVerified, invalid = false, id = 'captcha' }) {
    const [type, setType] = useState('visual')
    const [round, setRound] = useState(0) // bump to load a new captcha of the same type
    const [captcha, setCaptcha] = useState(null)
    const [status, setStatus] = useState('loading') // loading | ready | checking | verified | failed
    const [code, setCode] = useState('')
    const [message, setMessage] = useState('')
    const [speaking, setSpeaking] = useState(false)
    const debounce = useRef()

    useEffect(() => {
        let current = true
        fetchCaptcha(type).then(
            (data) => { if (current) { setCaptcha(data); setStatus('ready') } },
            (error) => {
                if (!current) return
                setCaptcha(null)
                setStatus('failed')
                setMessage(apiErrorMessage(error, 'Could not load the verification. Please try again.'))
            },
        )
        return () => { current = false }
    }, [type, round])
    useEffect(() => () => clearTimeout(debounce.current), [])

    // start loading a new one (keepMessage leaves an error on screen, e.g. "Wrong code")
    const reload = (nextType = type, keepMessage = false) => {
        clearTimeout(debounce.current)
        setStatus('loading')
        setCode('')
        if (!keepMessage) setMessage('')
        if (nextType === type) setRound((n) => n + 1)
        else setType(nextType)
    }

    const check = async (value) => {
        if (!captcha?.captchaId || !value.trim()) return
        setStatus('checking')
        try {
            const result = await verifyCaptcha(captcha.captchaId, value.trim())
            if (!result?.success) throw Object.assign(new Error(), { response: { data: result } })
            setStatus('verified')
            setMessage('')
            onVerified(captcha.captchaId)
        } catch (error) {
            setMessage(apiErrorMessage(error, 'That answer is not correct. Please try again.'))
            if (type === 'visual') reload(type, true) // a picture can only be tried once: show a new one
            else { setStatus('ready'); setCode('') }
        }
    }

    const onInput = (event) => {
        const value = event.target.value
        setCode(value)
        setMessage('')
        clearTimeout(debounce.current)
        if (type === 'visual' && value.trim().length === VISUAL_LENGTH) check(value)
        else if (type === 'math' && value.trim()) debounce.current = setTimeout(() => check(value), 800) // answers have 1-3 digits
    }

    const listen = async () => {
        if (!captcha?.captchaId || speaking) return
        setSpeaking(true)
        try {
            const { audioUrl } = await fetchCaptchaAudio(captcha.captchaId)
            await speakCaptcha(audioUrl)
        } catch {
            setMessage('Audio is not available right now. Please type the code you see, or switch to Math.')
        } finally {
            setSpeaking(false)
        }
    }

    if (status === 'verified') {
        return (
            <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm font-semibold text-emerald-800" role="status">
                <CheckCircle2 size={18} aria-hidden="true" /> Verified, thank you
            </p>
        )
    }

    const busy = status === 'loading' || status === 'checking'
    const iconButton = 'grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-blue-700 transition hover:bg-blue-50 disabled:opacity-50'

    return (
        <div className={`rounded-xl border bg-white p-3 sm:p-4 ${invalid ? 'border-red-400' : 'border-slate-200'}`}>
            <div className="grid items-center gap-4 sm:grid-cols-2">
                <div className="flex items-center justify-center gap-3">
                    <div className="grid h-16 w-52 place-items-center" aria-live="polite">
                        {status === 'loading' ? (
                            <LoaderCircle size={22} className="animate-spin text-slate-400" aria-label="Loading verification" />
                        ) : type === 'visual' && captcha?.captchaSvg ? (
                            <img src={svgSource(captcha.captchaSvg)} alt="Verification code picture. Use the speaker button to hear it." width="192" height="64" className="h-16 w-48" />
                        ) : type === 'math' && captcha?.question ? (
                            <p className="text-2xl font-bold tracking-wide text-slate-800"><span className="sr-only">What is </span>{captcha.question} = ?</p>
                        ) : (
                            <p className="text-xs text-slate-500">No verification loaded</p>
                        )}
                    </div>
                    <div className="flex flex-col gap-1.5">
                        {type === 'visual' && (
                            <button type="button" onClick={listen} disabled={busy || speaking || !captcha} className={iconButton} aria-label="Hear the code">
                                {speaking ? <LoaderCircle size={15} className="animate-spin" aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
                            </button>
                        )}
                        <button type="button" onClick={() => reload()} disabled={busy} className={iconButton} aria-label="Load a new verification">
                            <RefreshCw size={15} aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div>
                    <label htmlFor={id} className="sr-only">{type === 'visual' ? 'Enter the code shown in the picture' : 'Enter the answer to the sum'}</label>
                    <input
                        id={id}
                        type="text"
                        inputMode={type === 'math' ? 'numeric' : 'text'}
                        autoComplete="off"
                        spellCheck="false"
                        maxLength={type === 'visual' ? VISUAL_LENGTH : 4}
                        value={code}
                        onChange={onInput}
                        onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); check(code) } }}
                        disabled={busy || !captcha}
                        placeholder={type === 'visual' ? 'Enter captcha code' : 'Enter answer'}
                        aria-invalid={Boolean(message) || invalid}
                        aria-describedby={message ? `${id}-message` : undefined}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                    />
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500">{status === 'checking' ? 'Checking…' : ''}</span>
                        <button type="button" onClick={() => reload(type === 'visual' ? 'math' : 'visual')} disabled={busy}
                            className="rounded px-1.5 py-1 text-xs font-semibold text-blue-700 hover:underline disabled:opacity-50"
                        >
                            {type === 'visual' ? 'Math' : 'Image'}
                            <span className="sr-only"> (switch the verification type)</span>
                        </button>
                    </div>
                </div>
            </div>
            {message && <p id={`${id}-message`} className="mt-2 text-xs font-medium text-red-600" role="alert">{message}</p>}
        </div>
    )
}
