import React from 'react'
import CreditRating from '@/components/CreditRating/CreditRating'
export const dynamic = "force-dynamic";

export default function page() {
  return (
    <div className="flex flex-col w-full">
      <CreditRating/>
    </div>
  )
}

