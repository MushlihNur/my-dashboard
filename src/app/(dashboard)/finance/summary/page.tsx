"use client"

import SummaryTable from "@/components/finance/summary-table";
import DatePicker from "@/components/ui/date-picker";
import { getBudgetsByYear } from "@/lib/api/budget";
import { getExpensesByYear } from "@/lib/api/expenses";
import { getIncomeByYear } from "@/lib/api/income";
import { ExpenseWithCategory, IncomeWithCategory, MonthlyBudget } from "@/lib/supabase/types-helper";
import { notify } from "@/lib/toast";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function SummaryContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const yearParam = searchParams.get('year')
  const selectedYear = yearParam ? parseInt(yearParam, 10) : new Date().getFullYear()

  const [expenses, setExpenses] = useState<ExpenseWithCategory[]>([])
  const [income, setIncome] = useState<IncomeWithCategory[]>([])
  const [budgets, setBudgets] = useState<MonthlyBudget[]>([])
  const [loading, setLoading] = useState(true)

  const handleYearChange = (newYear: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('year', newYear.toString())
    
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  useEffect(() => {
    async function fetchAll() {
      setLoading(true)
      try {
        const [expensesData, incomeData, budgetsData] = await Promise.all([
          getExpensesByYear(selectedYear),
          getIncomeByYear(selectedYear),
          getBudgetsByYear(selectedYear),
        ])
        setExpenses(expensesData)
        setIncome(incomeData)
        setBudgets(budgetsData)
      } catch {
        notify.error("Failed to fetch summary data")
      } finally {
        setLoading(false)
      }
    }

    fetchAll()
  }, [selectedYear])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3 overflow-x-scroll scrollbar-none">
        <DatePicker 
          value={selectedYear.toString()}
          onChange={(val) => handleYearChange(Number(val))}
          precision="year"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-sm text-c2">Loading...</div>
      ) : (
        <SummaryTable
          expenses={expenses}
          income={income}
          budgets={budgets}
          year={selectedYear}
        />
      )}
    </div>
  )
}

export default function SummaryPage() {
 return (
    <Suspense fallback={<div className="text-center py-12 text-sm text-c2">Loading...</div>}>
      <SummaryContent />
    </Suspense>
  ) 
}