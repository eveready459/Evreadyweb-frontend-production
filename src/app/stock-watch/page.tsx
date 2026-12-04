import React from 'react'
import SharePriceToday from '@/components/StockWatch/SharePriceToday'
import StockPerformance from '@/components/StockWatch/StockPerformance'
import StockStayUpdated from '@/components/StockWatch/StockStayUpdated'
import StockWatchHero from '@/components/StockWatch/StockWatchHero'
import TodaysStock from '@/components/StockWatch/TodaysStock'
export const dynamic = "force-dynamic";

export default function page() {
    return (
        <div className="flex flex-col w-full" >
            <StockWatchHero/>
            <StockStayUpdated/>
            <TodaysStock/>
            <SharePriceToday/>
            <StockPerformance/>
        </div >
    )
}

