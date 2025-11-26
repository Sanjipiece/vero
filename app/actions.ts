"use server"

import { createClient } from "@supabase/supabase-js"

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

interface CalculationData {
  num1: number
  num2: number
  operation: string
  result: number
  notes?: string
}

export async function saveCalculation(data: CalculationData) {
  try {
    const { error } = await supabase.from("calculations").insert([
      {
        num1: data.num1,
        num2: data.num2,
        operation: data.operation,
        result: data.result,
        notes: data.notes,
        created_at: new Date().toISOString(),
      },
    ])

    if (error) {
      console.error("Error saving calculation:", error)
      throw error
    }

    return { success: true }
  } catch (error) {
    console.error("Database error:", error)
    throw error
  }
}
