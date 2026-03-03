'use client'

import React from 'react'

interface StatCardProps {
  readonly label: string
  readonly value: number | string
  readonly icon?: React.ReactNode
  readonly gradient?: string
}

export default function StatCard({ label, value, icon, gradient = 'from-primary to-primary-dark' }: StatCardProps) {
  return (
    <div className={`stat-card bg-gradient-to-br ${gradient} rounded-xl p-6 shadow-lg`}>
      {icon && (
        <div className="stat-icon mb-3">
          {icon}
        </div>
      )}
      <div className="stat-value text-4xl font-bold text-white mb-2">
        {value}
      </div>
      <div className="stat-label text-white/80 font-medium">
        {label}
      </div>
    </div>
  )
}
