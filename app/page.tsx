'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2, Circle } from 'lucide-react'

interface RoutineActivity {
  id: string
  time: string
  name: string
  category: 'morning' | 'afternoon' | 'evening' | 'night'
  completed: boolean
}

const DEFAULT_ROUTINE: RoutineActivity[] = [
  { id: '1', time: '05:00', name: 'UYG\'ONISH — 1 stakan suv + cho\'zilish', category: 'morning', completed: false },
  { id: '2', time: '05:30-07:00', name: 'Darslarni qaytarish / o\'qish', category: 'morning', completed: false },
  { id: '3', time: '07:00', name: 'NONUSHTA — 3-4 tuxum, non, sut/choy', category: 'morning', completed: false },
  { id: '4', time: '08:30-10:00', name: 'Matematika (maktab)', category: 'morning', completed: false },
  { id: '5', time: '10:00-14:30', name: 'Yengil ovqat: banan, yong\'oq, sendvich', category: 'afternoon', completed: false },
  { id: '6', time: '14:30', name: 'TUSHLIK — Guruch/makaron, go\'sht, sabzavot', category: 'afternoon', completed: false },
  { id: '7', time: '16:00-17:00', name: 'Bo\'sh vaqt / dam olish yoki takrorlash', category: 'afternoon', completed: false },
  { id: '8', time: '19:30-20:00', name: 'Kechki ovqat (oqsilga boy)', category: 'evening', completed: false },
  { id: '9', time: '21:30', name: 'Telefonni kamaytirish, dam olish', category: 'evening', completed: false },
  { id: '10', time: '22:00-22:30', name: 'UXLASH (MUHIM!)', category: 'night', completed: false },
]

export default function Home() {
  const [routine, setRoutine] = useState<RoutineActivity[]>(DEFAULT_ROUTINE)
  const [mounted, setMounted] = useState(false)

  // Initialize from localStorage and check for midnight reset
  useEffect(() => {
    const storedRoutine = localStorage.getItem('daily-routine')
    const lastDate = localStorage.getItem('routine-date')
    const today = new Date().toDateString()

    // Reset if it's a new day
    if (lastDate !== today) {
      localStorage.setItem('daily-routine', JSON.stringify(DEFAULT_ROUTINE))
      localStorage.setItem('routine-date', today)
      setRoutine(DEFAULT_ROUTINE)
    } else if (storedRoutine) {
      setRoutine(JSON.parse(storedRoutine))
    }

    setMounted(true)
  }, [])

  // Save to localStorage whenever routine changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('daily-routine', JSON.stringify(routine))
    }
  }, [routine, mounted])

  const toggleActivity = (id: string) => {
    setRoutine(prev =>
      prev.map(activity =>
        activity.id === id ? { ...activity, completed: !activity.completed } : activity
      )
    )
  }

  const completedCount = routine.filter(a => a.completed).length
  const completionPercentage = Math.round((completedCount / routine.length) * 100)

  const completed = routine.filter(a => a.completed)
  const missed = routine.filter(a => !a.completed)

  const groupByCategory = (activities: RoutineActivity[]) => {
    return {
      morning: activities.filter(a => a.category === 'morning'),
      afternoon: activities.filter(a => a.category === 'afternoon'),
      evening: activities.filter(a => a.category === 'evening'),
      night: activities.filter(a => a.category === 'night'),
    }
  }

  const routineByCategory = groupByCategory(routine)

  const categoryLabels = {
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    night: 'Night',
  }

  const categoryColors = {
    morning: 'from-orange-500 to-yellow-500',
    afternoon: 'from-blue-500 to-cyan-500',
    evening: 'from-purple-500 to-pink-500',
    night: 'from-slate-700 to-slate-900',
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            Daily Routine
          </h1>
          <p className="text-lg text-muted-foreground">
            Track your day and accomplish your goals
          </p>
        </div>

        {/* Progress Section */}
        <Card className="mb-8 p-6 md:p-8 bg-white dark:bg-slate-900 border-0 shadow-lg">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-2xl font-semibold text-foreground">Today&apos;s Progress</h2>
              <span className="text-3xl font-bold text-primary">{completionPercentage}%</span>
            </div>
            <Progress value={completionPercentage} className="h-3" />
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {completedCount}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Completed</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-400 dark:text-slate-500">
                {missed.length}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Remaining</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {routine.length}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Total</p>
            </div>
          </div>
        </Card>

        {/* Schedule by Category */}
        <div className="grid gap-6 mb-8">
          {(
            ['morning', 'afternoon', 'evening', 'night'] as const
          ).map(category => (
            <Card
              key={category}
              className="p-6 bg-white dark:bg-slate-900 border-0 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold text-foreground mb-4 capitalize">
                {categoryLabels[category]}
              </h3>
              <div className="space-y-3">
                {routineByCategory[category].map(activity => (
                  <div
                    key={activity.id}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                      activity.completed
                        ? 'bg-green-50 dark:bg-slate-800/50'
                        : 'bg-slate-50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <button
                      onClick={() => toggleActivity(activity.id)}
                      className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary rounded-full p-0.5"
                    >
                      {activity.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600" />
                      )}
                    </button>
                    <div className="flex-1">
                      <p
                        className={`font-medium transition-all ${
                          activity.completed
                            ? 'text-slate-500 dark:text-slate-400 line-through'
                            : 'text-foreground'
                        }`}
                      >
                        {activity.name}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground flex-shrink-0">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Results Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Completed */}
          <Card className="p-6 bg-white dark:bg-slate-900 border-0 shadow-lg">
            <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-4">
              ✓ Completed Tasks
            </h3>
            {completed.length > 0 ? (
              <div className="space-y-2">
                {completed.map(activity => (
                  <div
                    key={activity.id}
                    className="text-sm text-foreground p-2 bg-green-50 dark:bg-slate-800/50 rounded"
                  >
                    <span className="font-medium">{activity.name}</span>
                    <span className="text-muted-foreground ml-2">({activity.time})</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground italic">No tasks completed yet. Start checking them off!</p>
            )}
          </Card>

          {/* Missed */}
          <Card className="p-6 bg-white dark:bg-slate-900 border-0 shadow-lg">
            <h3 className="text-lg font-semibold text-orange-600 dark:text-orange-400 mb-4">
              ○ Remaining Tasks
            </h3>
            {missed.length > 0 ? (
              <div className="space-y-2">
                {missed.map(activity => (
                  <div
                    key={activity.id}
                    className="text-sm text-foreground p-2 bg-orange-50 dark:bg-slate-800/50 rounded"
                  >
                    <span className="font-medium">{activity.name}</span>
                    <span className="text-muted-foreground ml-2">({activity.time})</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-green-600 dark:text-green-400 font-semibold">
                🎉 Amazing! You&apos;ve completed everything for today!
              </p>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
