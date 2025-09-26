"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

interface DropdownProps {
  trigger: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function SimpleDropdown({ trigger, children, className }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen])

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            "absolute right-0 top-full mt-2 min-w-[200px] bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-[99999]",
            className,
          )}
          style={{
            zIndex: 99999,
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "0.5rem",
            boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
            minWidth: "200px",
            padding: "0.25rem 0",
          }}
        >
          {children}
        </div>
      )}
    </div>
  )
}

interface DropdownItemProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  variant?: "default" | "destructive"
}

export function SimpleDropdownItem({ children, onClick, className, variant = "default" }: DropdownItemProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "px-4 py-2 text-sm cursor-pointer transition-colors",
        variant === "default" ? "text-gray-700 hover:bg-gray-100" : "text-red-600 hover:bg-red-50",
        className,
      )}
      style={{
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      {children}
    </div>
  )
}

export function SimpleDropdownSeparator() {
  return <div className="h-px bg-gray-200 my-1" />
}
