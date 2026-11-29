import React, { useEffect, useRef } from 'react'
import flagRibbonTexSrc from '../assets/skssf-flag-ribbon.png'

/**
 * Renders a continuous, 3D-shaded SKSSF flag ribbon flowing seamlessly
 * from top-right to bottom-left in live air currents.
 */
const SilkRibbonCanvas = ({ pointerRef }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let isUnmounted = false
    const startTime = performance.now()

    // Preload exact SKSSF flag texture into an offscreen canvas for fast slicing
    let texCanvas = null
    const texImg = new Image()
    texImg.src = flagRibbonTexSrc
    texImg.onload = () => {
      if (isUnmounted) return
      const off = document.createElement('canvas')
      off.width = texImg.naturalWidth || 640
      off.height = texImg.naturalHeight || 360
      const offCtx = off.getContext('2d')
      if (offCtx) {
        offCtx.drawImage(texImg, 0, 0)
        texCanvas = off
        if (reducedMotion) {
          drawFrame(performance.now())
        }
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    const SEGMENTS = 300

    const drawFrame = (now) => {
      if (isUnmounted) return
      if (width <= 0 || height <= 0 || !texCanvas) {
        if (!reducedMotion) rafId = requestAnimationFrame(drawFrame)
        return
      }

      const t = reducedMotion ? 1.1 : (now - startTime) * 0.00045
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'

      const pointer = pointerRef?.current || { px: 0, py: 0, active: false }
      const diag = Math.hypot(width, height)
      // Tangent pointing from top-right -> bottom-left
      const tx = -width / diag
      const ty = height / diag
      // Normal pointing down-right so -normal is top-left and +normal is bottom-right
      const nxBase = height / diag
      const nyBase = width / diag

      const minDim = Math.min(width, height)
      const baseHalfW = Math.max(26, Math.min(62, minDim * 0.088))
      const ampPrimary = Math.max(42, minDim * 0.135)
      const ampSecondary = Math.max(16, minDim * 0.048)

      const texW = texCanvas.width
      const texH = texCanvas.height
      const texAspect = texW / texH
      const tileWorldLen = baseHalfW * 2 * texAspect
      const repeatCount = (diag * 1.2) / Math.max(1, tileWorldLen)

      const nodes = new Array(SEGMENTS)

      for (let i = 0; i < SEGMENTS; i++) {
        // Extend beyond both corners so the ribbon stays connected off-screen
        const u = -0.1 + 1.2 * (i / (SEGMENTS - 1))

        const bx = width * (1 - u)
        const by = height * u

        // Traveling air waves flowing continuously from top-right (u=0) -> bottom-left (u=1)
        const p1 = u * 8.5 - t * 2.05
        const p2 = u * 16.5 - t * 3.25 + 1.1
        const p3 = u * 4.2 - t * 1.15

        const gustBoost = 1 + (pointer.active ? 0.22 : 0)
        const pointerPush =
          (pointer.px * -26 + pointer.py * 22) * Math.sin(u * Math.PI)

        const disp =
          (Math.sin(p1) * ampPrimary +
            Math.sin(p2) * ampSecondary +
            Math.cos(p3) * (ampPrimary * 0.45)) *
            gustBoost +
          pointerPush

        const curl =
          Math.cos(p1) * (ampPrimary * 0.5) + Math.cos(p2) * (ampSecondary * 0.42)

        const cx = bx + nxBase * disp + tx * curl
        const cy = by + nyBase * disp + ty * curl

        // 3D twist angle creating smooth silk flips & traveling fold highlights
        const twistAngle =
          1.85 * Math.sin(u * 5.6 - t * 1.45) +
          0.35 * Math.cos(u * 11.2 - t * 2.35)

        const cosTwist = Math.cos(twistAngle)
        const signedHalfW = baseHalfW * cosTwist
        const zDepth = Math.sin(p1) * 0.65 + Math.sin(p2) * 0.35

        // Upright left-to-right texture coordinate drifting slowly with the breeze
        const texU = (1 - u) * repeatCount + t * 0.22

        nodes[i] = { cx, cy, signedHalfW, zDepth, p1, p2, cosTwist, texU }
      }

      // Compute smooth perpendicular cross vectors along the curve
      for (let i = 0; i < SEGMENTS; i++) {
        const i0 = Math.max(0, i - 1)
        const i1 = Math.min(SEGMENTS - 1, i + 1)
        const dx = nodes[i1].cx - nodes[i0].cx
        const dy = nodes[i1].cy - nodes[i0].cy
        const len = Math.max(1e-5, Math.hypot(dx, dy))
        let vx = -dy / len
        let vy = dx / len
        if (vx * nxBase + vy * nyBase < 0) {
          vx = -vx
          vy = -vy
        }
        nodes[i].vx = vx
        nodes[i].vy = vy

        const dw = Math.abs(nodes[i1].signedHalfW) - Math.abs(nodes[i0].signedHalfW)
        nodes[i].slope =
          dw * 0.08 + Math.cos(nodes[i].p1) * 0.42 + Math.cos(nodes[i].p2) * 0.25
      }

      // 1. Soft atmospheric shadow beneath the ribbon
      ctx.save()
      ctx.beginPath()
      for (let i = 0; i < SEGMENTS; i++) {
        const n = nodes[i]
        const wAbs = Math.abs(n.signedHalfW)
        const sx = n.cx - n.vx * wAbs + 8
        const sy = n.cy - n.vy * wAbs + 20
        if (i === 0) ctx.moveTo(sx, sy)
        else ctx.lineTo(sx, sy)
      }
      for (let i = SEGMENTS - 1; i >= 0; i--) {
        const n = nodes[i]
        const wAbs = Math.abs(n.signedHalfW)
        ctx.lineTo(n.cx + n.vx * wAbs + 8, n.cy + n.vy * wAbs + 20)
      }
      ctx.closePath()
      ctx.fillStyle = 'rgba(0, 14, 10, 0.24)'
      ctx.filter = 'blur(14px)'
      ctx.fill()
      ctx.restore()

      // 2. Depth-sorted flag-textured silk quad strips with dynamic air-fold shading
      const indices = new Array(SEGMENTS - 1)
      for (let i = 0; i < SEGMENTS - 1; i++) indices[i] = i
      indices.sort((a, b) => nodes[a].zDepth - nodes[b].zDepth)

      const baseAlpha = width < 768 ? 0.88 : 0.95

      for (let k = 0; k < indices.length; k++) {
        const i = indices[k]
        const n0 = nodes[i]
        const n1 = nodes[i + 1]

        // n1 is to the left (smaller texU), n0 is to the right (larger texU)
        const x1Top = n1.cx - n1.vx * n1.signedHalfW
        const y1Top = n1.cy - n1.vy * n1.signedHalfW
        const x1Bot = n1.cx + n1.vx * n1.signedHalfW
        const y1Bot = n1.cy + n1.vy * n1.signedHalfW

        const x0Top = n0.cx - n0.vx * n0.signedHalfW
        const y0Top = n0.cy - n0.vy * n0.signedHalfW
        const x0Bot = n0.cx + n0.vx * n0.signedHalfW
        const y0Bot = n0.cy + n0.vy * n0.signedHalfW

        // Tangent vector from left (n1) -> right (n0) + tiny overlap to avoid seam lines
        const rawAx = x0Top - x1Top
        const rawAy = y0Top - y1Top
        const aLen = Math.hypot(rawAx, rawAy)
        const padX = aLen > 0.01 ? (rawAx / aLen) * 0.65 : 0
        const padY = aLen > 0.01 ? (rawAy / aLen) * 0.65 : 0
        const ax = rawAx + padX * 2
        const ay = rawAy + padY * 2

        const bxVec = ((x1Bot - x1Top) + (x0Bot - x0Top)) * 0.5
        const byVec = ((y1Bot - y1Top) + (y0Bot - y0Top)) * 0.5
        if (Math.hypot(bxVec, byVec) < 0.8) continue

        // Wrap texture slice cleanly inside [0, texW]
        const frac1 = ((n1.texU % 1) + 1) % 1
        const frac0 = ((n0.texU % 1) + 1) % 1
        let sx = frac1 * texW
        let sw = (frac0 - frac1) * texW
        if (sw <= 0.5) {
          // Crossed a flag tile boundary: use slice width matching n0-n1 delta
          sw = Math.max(1, (n0.texU - n1.texU) * texW)
          if (sx + sw > texW) sx = Math.max(0, texW - sw)
        }
        sw = Math.max(1, Math.min(texW - sx, sw))

        // Clip to exact curved trapezoid so edges never step or sawtooth
        ctx.save()
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.beginPath()
        ctx.moveTo(x1Top - padX, y1Top - padY)
        ctx.lineTo(x0Top + padX, y0Top + padY)
        ctx.lineTo(x0Bot + padX, y0Bot + padY)
        ctx.lineTo(x1Bot - padX, y1Bot - padY)
        ctx.closePath()
        ctx.clip()

        // Draw into a 128x128 local space (not 1x1) so Canvas uses full high-quality filtering
        const INV = 1 / 128
        ctx.setTransform(
          ax * INV * dpr,
          ay * INV * dpr,
          bxVec * INV * dpr,
          byVec * INV * dpr,
          (x1Top - padX) * dpr,
          (y1Top - padY) * dpr
        )
        ctx.globalAlpha = baseAlpha
        ctx.drawImage(texCanvas, sx, 0, sw, texH, 0, 0, 128, 128)

        // Overlay subtle dynamic silk fold highlight / shadow from air wave
        const z = (n0.zDepth + n1.zDepth) * 0.5
        const sl = (n0.slope + n1.slope) * 0.5
        const twistShade = 0.85 + 0.15 * Math.abs((n0.cosTwist + n1.cosTwist) * 0.5)
        const light = (0.94 + 0.24 * z + 0.18 * sl) * twistShade

        if (light > 1.04) {
          const highlightAlpha = Math.min(0.26, (light - 1.04) * 0.55)
          ctx.fillStyle = `rgba(255, 255, 255, ${highlightAlpha.toFixed(3)})`
          ctx.fillRect(0, 0, 128, 128)
        } else if (light < 0.96) {
          const shadowAlpha = Math.min(0.38, (0.96 - light) * 0.72)
          ctx.fillStyle = `rgba(0, 16, 12, ${shadowAlpha.toFixed(3)})`
          ctx.fillRect(0, 0, 128, 128)
        }
        ctx.restore()
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalAlpha = 1

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    rafId = requestAnimationFrame(drawFrame)

    return () => {
      isUnmounted = true
      resizeObserver.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [pointerRef])

  return <canvas ref={canvasRef} className="hero__ribbon-canvas" aria-hidden="true" />
}

export default SilkRibbonCanvas
