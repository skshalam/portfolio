'use client'
import { useEffect } from 'react'

export default function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor')
    const follower = document.getElementById('follower')
    if (!cursor || !follower) return
    let fx = 0, fy = 0, mx = 0, my = 0

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      cursor.style.transform = `translate(${mx - 5}px,${my - 5}px)`
    }
    document.addEventListener('mousemove', onMove)

    const raf = () => {
      fx += (mx - fx - 16) * 0.13
      fy += (my - fy - 16) * 0.13
      follower.style.transform = `translate(${fx}px,${fy}px)`
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div id="cursor" className="cursor" />
      <div id="follower" className="cursor-follower" />
    </>
  )
}
