import { useLayoutEffect } from 'react'
import { beginLoading, endLoading } from './loaderStore'

// The router shows this while a page's code is downloading. It draws nothing itself: it switches on the shared
// full-screen loader (drawn by <Loading> in MainLayout), which completes and fades out when it unmounts.
export default function PageLoading() {
    useLayoutEffect(() => {
        beginLoading()
        return endLoading
    }, [])
    return null
}
