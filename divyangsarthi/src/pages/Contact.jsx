import { useEffect, useState } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Clock, LoaderCircle, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react'
import { apiErrorMessage, sendEmailOtp, submitContactMessage, verifyEmailOtp } from '../api'
import Captcha from '../components/Captcha'
import InfoPage, { Eyebrow } from '../components/InfoPage'
import Modal from '../components/Modal'
import OtpInput from '../components/OtpInput'
import { CONTACT } from '../constant/constant'

const EMPTY_FORM = { firstName: '', lastName: '', email: '', mobileNumber: '', message: '' }
const RESEND_SECONDS = 300
const emptyOtp = () => Array(6).fill('')
const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value)

// Same input rules as the live site, so the backend sees the same values
const clean = {
    firstName: (value) => value.replace(/[^a-zA-Z0-9\s]/g, '').replace(/^[^a-zA-Z]+/, ''),
    lastName: (value) => value.replace(/[^a-zA-Z0-9\s]/g, '').replace(/^[^a-zA-Z]+/, ''),
    mobileNumber: (value) => value.replace(/\D/g, '').slice(0, 10),
}

function validate(form, captchaId) {
    const errors = {}
    if (!form.firstName.trim()) errors.firstName = 'Please enter your first name.'
    if (!form.email.trim() && !form.mobileNumber) errors.contact = 'Please enter an email address or a mobile number.'
    if (form.email.trim() && !isEmail(form.email.trim())) errors.email = 'Please enter a valid email address.'
    if (form.mobileNumber && !/^[6-9]\d{9}$/.test(form.mobileNumber)) errors.mobileNumber = 'Please enter a valid 10-digit mobile number starting with 6–9.'
    if (!form.message.trim()) errors.message = 'Please tell us how we can help.'
    if (!captchaId) errors.captcha = 'Please complete the verification.'
    return errors
}
// the field to focus for each error, in page order
const ERROR_TARGETS = [['firstName', 'firstName'], ['contact', 'email'], ['email', 'email'], ['mobileNumber', 'mobileNumber'], ['message', 'message'], ['captcha', 'captcha']]

const inputClass = (invalid) => `w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 ${invalid ? 'border-red-400' : 'border-slate-300'}`
const Required = () => <span className="text-red-600" aria-hidden="true">*</span>
const FieldError = ({ id, children }) => children ? <p id={id} className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"><AlertCircle size={13} aria-hidden="true" />{children}</p> : null
const IconTile = ({ Icon, className = 'bg-blue-50 text-blue-800', size = 18 }) => (
    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${className}`}><Icon size={size} aria-hidden="true" /></span>
)

function ContactDetails() {
    const linkRow = 'group flex items-center gap-3 border-b border-slate-200 py-3.5 transition hover:text-blue-800'
    return (
        // On wide screens the cards stay in view (below the sticky menu bar) while the taller form scrolls past
        <aside aria-label="Contact information" className="space-y-5 lg:sticky lg:top-20">
            <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#16264a] to-[#24477a] p-6 text-white shadow-md">
                <span className="absolute -bottom-16 -right-16 h-44 w-44 rounded-full border-18 border-white/5" aria-hidden="true" />
                <IconTile Icon={MessageCircle} className="border border-white/15 bg-white/10 text-amber-300" />
                <p className="mt-5 text-sm font-medium">Let's take the next step together.</p>
                <p className="mt-5 flex items-center gap-3 border-t border-white/15 pt-5 text-xs">
                    <Clock size={16} className="shrink-0 text-amber-300" aria-hidden="true" />
                    <span>{CONTACT.days}<br /><strong className="text-[13px]">{CONTACT.hours}</strong></span>
                </p>
            </section>

            <section aria-labelledby="contact-direct-title" className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
                <h2 id="contact-direct-title" className="text-base font-semibold text-slate-900">Prefer to reach out directly?</h2>
                <a href={`mailto:${CONTACT.email}`} className={`${linkRow} mt-2`} aria-label={`Email us at ${CONTACT.email}`}>
                    <IconTile Icon={Mail} />
                    <span className="min-w-0 flex-1"><span className="block text-[11px] text-slate-500">Email us</span><strong className="block wrap-anywhere text-[13px] text-slate-900">{CONTACT.emailShown}</strong></span>
                    <ArrowUpRight size={16} className="shrink-0 text-slate-400 group-hover:text-blue-800" aria-hidden="true" />
                </a>
                <a href={CONTACT.phoneHref} className={linkRow} aria-label={`Call us on ${CONTACT.phone}`}>
                    <IconTile Icon={Phone} />
                    <span className="min-w-0 flex-1"><span className="block text-[11px] text-slate-500">Call us</span><strong className="block text-[13px] text-slate-900">{CONTACT.phone}</strong></span>
                    <ArrowUpRight size={16} className="shrink-0 text-slate-400 group-hover:text-blue-800" aria-hidden="true" />
                </a>
                <div className="flex gap-3 pt-4">
                    <IconTile Icon={MapPin} />
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">Visit us</h3>
                        <address className="mt-1.5 text-xs not-italic leading-relaxed text-slate-600">
                            {CONTACT.address.map((line) => <span key={line} className="block">{line}</span>)}
                        </address>
                        <a href={CONTACT.website} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:underline">
                            Visit our website <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </section>
        </aside>
    )
}

function OtpDialog({ email, busy, error, resendIn, onResend, onVerify, onClose }) {
    const [digits, setDigits] = useState(emptyOtp)
    const complete = digits.every(Boolean)
    const submit = (event) => { event.preventDefault(); if (complete && !busy) onVerify(digits.join('')) }

    return (
        <Modal title="Verify your email" eyebrow="One last step" onClose={busy ? () => {} : onClose} size="max-w-md">
            <form onSubmit={submit} aria-busy={busy} className="space-y-4 p-5">
                <p id="otp-description" className="text-sm text-slate-600">
                    Enter the 6-digit code we sent to <strong className="wrap-anywhere text-slate-900">{email}</strong>
                </p>
                <OtpInput value={digits} onChange={setDigits} disabled={busy} invalid={Boolean(error)} describedBy={error ? 'otp-error' : 'otp-description'} />
                {error && <p id="otp-error" className="flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert"><AlertCircle size={14} aria-hidden="true" />{error}</p>}
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                    Didn't receive a code?
                    {resendIn > 0 ? (
                        <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                            <Clock size={13} aria-hidden="true" />Resend in {String(Math.floor(resendIn / 60)).padStart(2, '0')}:{String(resendIn % 60).padStart(2, '0')}
                        </span>
                    ) : (
                        <button type="button" onClick={() => { setDigits(emptyOtp()); onResend() }} disabled={busy} className="font-semibold text-blue-800 hover:underline disabled:opacity-50">Resend code</button>
                    )}
                </p>
                <p className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                    <ShieldCheck size={15} className="shrink-0" aria-hidden="true" />This code is valid for 5 minutes. Keep it private.
                </p>
                <div className="flex justify-end gap-2 pt-1">
                    <button type="button" onClick={onClose} disabled={busy} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50">Cancel</button>
                    <button type="submit" disabled={busy || !complete} className="inline-flex items-center gap-1.5 rounded-lg bg-[#16264a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#24477a] disabled:opacity-50">
                        {busy ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" />Please wait…</> : <>Verify &amp; send <ArrowUpRight size={16} aria-hidden="true" /></>}
                    </button>
                </div>
            </form>
        </Modal>
    )
}

// Menu -> Contact Us: contact details, message form (captcha + email code) and the campus map
export default function Contact() {
    const [form, setForm] = useState(EMPTY_FORM)
    const [errors, setErrors] = useState({})
    const [captchaId, setCaptchaId] = useState(null)
    const [captchaReset, setCaptchaReset] = useState(0)
    const [verifiedEmail, setVerifiedEmail] = useState('')
    const [otp, setOtp] = useState(null) // { error, resendIn } while the code dialog is open
    const [busy, setBusy] = useState(false)
    const [submitError, setSubmitError] = useState('')
    const [sent, setSent] = useState(false)

    const email = form.email.trim()
    const otpOpen = Boolean(otp)
    useEffect(() => {
        if (!otpOpen) return
        const timer = setInterval(() => setOtp((current) => current && current.resendIn > 0 ? { ...current, resendIn: current.resendIn - 1 } : current), 1000)
        return () => clearInterval(timer)
    }, [otpOpen])

    const onField = (event) => {
        const { name, value } = event.target
        setForm((current) => ({ ...current, [name]: clean[name] ? clean[name](value) : value }))
        setErrors((current) => ({ ...current, [name]: '', ...(name === 'email' || name === 'mobileNumber' ? { contact: '' } : {}) }))
        setSubmitError('')
    }

    const onCaptcha = (id) => {
        setCaptchaId(id)
        setErrors((current) => ({ ...current, captcha: '' }))
    }

    const send = async () => {
        setBusy(true)
        setSubmitError('')
        try {
            await submitContactMessage({ ...form, firstName: form.firstName.trim(), lastName: form.lastName.trim(), email, message: form.message.trim() })
            setForm(EMPTY_FORM)
            setVerifiedEmail('')
            setCaptchaId(null)
            setCaptchaReset((n) => n + 1) // a captcha is good for one message: show a new one
            setSent(true)
        } catch (error) {
            setSubmitError(apiErrorMessage(error, 'Your message could not be sent. Please try again.'))
        } finally {
            setBusy(false)
        }
    }

    const requestCode = async () => {
        setBusy(true)
        setSubmitError('')
        try {
            await sendEmailOtp(email, captchaId)
            setOtp({ error: '', resendIn: RESEND_SECONDS })
        } catch (error) {
            const message = apiErrorMessage(error, 'We could not send a code to this email. Please try again.')
            if (otpOpen) setOtp((current) => ({ ...current, error: message }))
            else setSubmitError(message)
        } finally {
            setBusy(false)
        }
    }

    const verifyCode = async (code) => {
        setBusy(true)
        try {
            await verifyEmailOtp(email, code)
            setVerifiedEmail(email)
            setOtp(null)
            await send()
        } catch (error) {
            setOtp((current) => current && { ...current, error: apiErrorMessage(error, "That code isn't correct. Please try again.") })
            setBusy(false)
        }
    }

    const onSubmit = (event) => {
        event.preventDefault()
        const found = validate(form, captchaId)
        setErrors(found)
        const first = ERROR_TARGETS.find(([key]) => found[key])
        if (first) { document.getElementById(first[1])?.focus(); return }
        if (email && verifiedEmail !== email) requestCode() // an email address is confirmed with a code before sending
        else send()
    }

    const described = (...ids) => ids.filter(Boolean).join(' ') || undefined

    return (
        <InfoPage title="Contact Us">
            <section aria-labelledby="contact-title" className="mt-8 flex items-center justify-between gap-6 sm:mt-10">
                <div className="max-w-xl">
                    <Eyebrow>Here to help</Eyebrow>
                    <h2 id="contact-title" className="mt-2 text-3xl font-bold tracking-tight text-[#0f1a33] sm:text-4xl">
                        Let's start a <span className="text-[#2c5a8c]">conversation.</span>
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        Have a question, an idea, or need a little guidance? We're here to support you on your journey with DivyangSARTHI.
                    </p>
                </div>
                <img {...CONTACT.art} sizes="160px" alt="" width="160" height="123" className="hidden w-40 shrink-0 sm:block" />
            </section>

            <div className="mt-8 grid items-start gap-6 lg:grid-cols-[11fr_20fr]">
                <ContactDetails />

                <section aria-labelledby="contact-form-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">Get in touch</p>
                            <h2 id="contact-form-title" className="mt-1.5 text-xl font-bold text-[#0f1a33] sm:text-[22px]">Send us a message</h2>
                            <p className="mt-1.5 text-xs text-slate-600">Fill in the details below.</p>
                        </div>
                        <IconTile Icon={Send} />
                    </div>

                    <form onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title" aria-describedby="contact-form-note" className="mt-4">
                        <p id="contact-form-note" className="border-b border-slate-200 pb-4 text-[11px] text-slate-500">
                            Fields marked <span className="text-red-600">*</span> are required.
                        </p>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="firstName" className="mb-1.5 block text-xs font-semibold text-slate-800">First name <Required /></label>
                                <input id="firstName" name="firstName" value={form.firstName} onChange={onField} maxLength={50} autoComplete="given-name" placeholder="Your first name"
                                    aria-required="true" aria-invalid={Boolean(errors.firstName)} aria-describedby={described(errors.firstName && 'firstName-error')} className={inputClass(errors.firstName)} />
                                <FieldError id="firstName-error">{errors.firstName}</FieldError>
                            </div>
                            <div>
                                <label htmlFor="lastName" className="mb-1.5 block text-xs font-semibold text-slate-800">Last name <span className="font-normal text-slate-500">(optional)</span></label>
                                <input id="lastName" name="lastName" value={form.lastName} onChange={onField} maxLength={50} autoComplete="family-name" placeholder="Your last name" className={inputClass(false)} />
                            </div>
                        </div>

                        <fieldset aria-describedby={described('contact-method-hint', errors.contact && 'contact-method-error')}
                            className={`mt-4 rounded-xl border p-4 ${errors.contact ? 'border-red-300 bg-red-50/40' : 'border-slate-200 bg-slate-50/60'}`}
                        >
                            <legend className="float-left text-xs font-semibold text-slate-800">How can we reach you? <Required /></legend>
                            <p id="contact-method-hint" className="clear-left pt-1.5 text-[11px] text-slate-500">Enter an email address or a mobile number. You may provide both.</p>
                            <div className="mt-3 grid items-start gap-x-3 gap-y-3 sm:grid-cols-[1fr_auto_1fr]">
                                <div>
                                    <label htmlFor="email" className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-800">
                                        Email address
                                        {verifiedEmail && verifiedEmail === email && <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700"><CheckCircle2 size={13} aria-hidden="true" />Verified</span>}
                                    </label>
                                    <input id="email" name="email" type="email" value={form.email} onChange={onField} maxLength={100} autoComplete="email" placeholder="you@example.com"
                                        aria-invalid={Boolean(errors.email || errors.contact)} aria-describedby={described(errors.email && 'email-error')} className={inputClass(errors.email || errors.contact)} />
                                    <FieldError id="email-error">{errors.email}</FieldError>
                                </div>
                                <span className="text-center text-[11px] text-slate-400 sm:pt-8" aria-hidden="true">or</span>
                                <div>
                                    <label htmlFor="mobileNumber" className="mb-1.5 block text-xs font-semibold text-slate-800">Mobile number</label>
                                    <input id="mobileNumber" name="mobileNumber" type="tel" inputMode="numeric" value={form.mobileNumber} onChange={onField} maxLength={10} autoComplete="tel-national" placeholder="10-digit mobile number"
                                        aria-invalid={Boolean(errors.mobileNumber || errors.contact)} aria-describedby={described(errors.mobileNumber && 'mobileNumber-error')} className={inputClass(errors.mobileNumber || errors.contact)} />
                                    <FieldError id="mobileNumber-error">{errors.mobileNumber}</FieldError>
                                </div>
                            </div>
                            <FieldError id="contact-method-error">{errors.contact}</FieldError>
                        </fieldset>

                        <div className="mt-4">
                            <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-slate-800">Your message <Required /></label>
                            <textarea id="message" name="message" rows={4} value={form.message} onChange={onField} maxLength={CONTACT.messageLimit} placeholder="Tell us how we can help you..."
                                aria-required="true" aria-invalid={Boolean(errors.message)} aria-describedby={described(errors.message && 'message-error', 'message-count')}
                                className={`${inputClass(errors.message)} min-h-28 resize-y`} />
                            <div className="mt-1 flex items-start justify-between gap-3">
                                <FieldError id="message-error">{errors.message}</FieldError>
                                <p id="message-count" className="ml-auto shrink-0 text-[11px] text-slate-500">{form.message.length} / {CONTACT.messageLimit} characters</p>
                            </div>
                        </div>

                        <div className="mt-4">
                            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-800"><ShieldCheck size={15} aria-hidden="true" />Quick verification</p>
                            <Captcha key={captchaReset} id="captcha" onVerified={onCaptcha} invalid={Boolean(errors.captcha)} />
                            <FieldError id="captcha-error">{errors.captcha}</FieldError>
                        </div>

                        {submitError && (
                            <p className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700" role="alert">
                                <AlertCircle size={15} className="mt-px shrink-0" aria-hidden="true" />{submitError}
                            </p>
                        )}

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                            <p className="flex items-center gap-1.5 text-[11px] text-slate-500"><ShieldCheck size={15} aria-hidden="true" />Your message goes directly to our team.</p>
                            <button type="submit" disabled={busy} aria-busy={busy}
                                className="ml-auto inline-flex items-center gap-2 rounded-lg bg-[#16264a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#24477a] disabled:opacity-60"
                            >
                                {busy && !otp ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" />Sending…</> : <>Send message <Send size={16} aria-hidden="true" /></>}
                            </button>
                        </div>
                    </form>
                </section>
            </div>

            <section aria-labelledby="contact-map-title" className="mt-6 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-4">
                    <div className="flex items-center gap-3">
                        <IconTile Icon={MapPin} />
                        <div>
                            <h2 id="contact-map-title" className="text-lg font-semibold text-slate-900">Find us in Hyderabad</h2>
                            <p className="text-xs text-blue-800">Maulana Azad National Urdu University, Gachibowli</p>
                        </div>
                    </div>
                    <a href={CONTACT.directions} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                    >
                        Get directions <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                </div>
                <iframe src={CONTACT.mapEmbed} title="Map showing Maulana Azad National Urdu University, Gachibowli, Hyderabad" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen className="h-64 w-full rounded-xl border-0 sm:h-72" />
            </section>

            {otp && (
                <OtpDialog email={email} busy={busy} error={otp.error} resendIn={otp.resendIn} onResend={requestCode} onVerify={verifyCode} onClose={() => setOtp(null)} />
            )}

            {sent && (
                <Modal title="Message sent!" onClose={() => setSent(false)} size="max-w-sm">
                    <div className="p-5 text-center">
                        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 size={30} aria-hidden="true" /></span>
                        <p className="mt-4 text-sm text-slate-600">Your message has been submitted. Our team will get back to you soon. Thank you!</p>
                        <button type="button" onClick={() => setSent(false)} className="mt-5 w-full rounded-lg bg-[#16264a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#24477a]">Got it</button>
                    </div>
                </Modal>
            )}
        </InfoPage>
    )
}
