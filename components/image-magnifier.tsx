"use client"

import { useState, useRef, MouseEvent } from "react"
import Image from "next/image"

interface ImageMagnifierProps {
    src: string
    alt: string
    zoomLevel?: number
    className?: string
}

export function ImageMagnifier({ src, alt, zoomLevel = 2.5, className = "" }: ImageMagnifierProps) {
    const [showMagnifier, setShowMagnifier] = useState(false)
    const [[x, y], setXY] = useState([0, 0])
    const [[imgWidth, imgHeight], setSize] = useState([0, 0])
    const imgRef = useRef<HTMLDivElement>(null)

    const mouseEnter = () => {
        const elem = imgRef.current
        if (elem) {
            const { width, height } = elem.getBoundingClientRect()
            setSize([width, height])
            setShowMagnifier(true)
        }
    }

    const mouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const elem = imgRef.current
        if (!elem) return

        const { top, left } = elem.getBoundingClientRect()
        const x = e.pageX - left - window.scrollX
        const y = e.pageY - top - window.scrollY
        setXY([x, y])
    }

    const mouseLeave = () => {
        setShowMagnifier(false)
    }

    const magnifierSize = 150
    const magnifierBorder = 3

    return (
        <div
            ref={imgRef}
            className={`relative ${className}`}
            onMouseEnter={mouseEnter}
            onMouseMove={mouseMove}
            onMouseLeave={mouseLeave}
        >
            <Image src={src} alt={alt} fill className="object-cover" priority />

            {showMagnifier && (
                <>
                    {/* Magnifying Lens */}
                    <div
                        style={{
                            position: "absolute",
                            pointerEvents: "none",
                            height: `${magnifierSize}px`,
                            width: `${magnifierSize}px`,
                            top: `${y - magnifierSize / 2}px`,
                            left: `${x - magnifierSize / 2}px`,
                            opacity: "1",
                            border: `${magnifierBorder}px solid rgba(255, 255, 255, 0.9)`,
                            backgroundColor: "white",
                            backgroundImage: `url('${src}')`,
                            backgroundRepeat: "no-repeat",
                            borderRadius: "50%",
                            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
                            backgroundSize: `${imgWidth * zoomLevel}px ${imgHeight * zoomLevel}px`,
                            backgroundPositionX: `${-x * zoomLevel + magnifierSize / 2}px`,
                            backgroundPositionY: `${-y * zoomLevel + magnifierSize / 2}px`,
                            zIndex: 50,
                        }}
                    />
                </>
            )}
        </div>
    )
}
