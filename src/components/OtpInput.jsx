import { useEffect, useRef } from 'react'

/**
 * One box per digit. `value` is an array of single digits ('' for empty, e.g. Array(6).fill('')); onChange gets a new array.
 * Typing moves forward, Backspace moves back, and pasting a whole code fills the boxes.
 */
export default function OtpInput({ value, onChange, disabled = false, invalid = false, describedBy }) {
    const boxes = useRef([])
    // first box gets focus; wait a frame so a surrounding Modal (which focuses its close button) goes first
    useEffect(() => {
        const frame = requestAnimationFrame(() => boxes.current[0]?.focus())
        return () => cancelAnimationFrame(frame)
    }, [])

    // put `digits` into the boxes from `index` on, then focus the box after the last one filled
    const fill = (index, digits) => {
        const next = [...value]
        digits.slice(0, value.length - index).split('').forEach((digit, offset) => { next[index + offset] = digit })
        onChange(next)
        boxes.current[Math.min(index + digits.length, value.length - 1)]?.focus()
    }

    const onKeyDown = (index, event) => {
        if (event.key === 'Backspace') {
            event.preventDefault()
            const target = value[index] ? index : Math.max(0, index - 1)
            onChange(value.map((digit, i) => (i === target ? '' : digit)))
            boxes.current[target]?.focus()
        } else if (event.key === 'ArrowLeft') boxes.current[index - 1]?.focus()
        else if (event.key === 'ArrowRight') boxes.current[index + 1]?.focus()
    }

    return (
        <div className="flex justify-between gap-2" role="group" aria-label="Verification code">
            {value.map((digit, index) => (
                <input
                    key={index}
                    ref={(element) => { boxes.current[index] = element }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? 'one-time-code' : 'off'}
                    aria-label={`Digit ${index + 1} of ${value.length}`}
                    aria-invalid={invalid}
                    aria-describedby={describedBy}
                    disabled={disabled}
                    value={digit}
                    // Normally the box's text is selected, so the new text is just the typed digit (autofill may bring all six).
                    // If the old digit was not selected, the text is old + new: keep only the new one.
                    onChange={(event) => {
                        const digits = event.target.value.replace(/\D/g, '')
                        if (digits) fill(index, digit && digits.length === 2 ? digits.replace(digit, '') : digits)
                    }}
                    onKeyDown={(event) => onKeyDown(index, event)}
                    onPaste={(event) => { event.preventDefault(); const digits = event.clipboardData.getData('text').replace(/\D/g, ''); if (digits) fill(index, digits) }}
                    onFocus={(event) => event.target.select()}
                    className={`h-12 w-full min-w-0 rounded-lg border text-center text-lg font-bold text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 ${invalid ? 'border-red-400' : 'border-slate-300'}`}
                />
            ))}
        </div>
    )
}
