import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../components/Button'
import { GoalCard } from '../components/GoalCard'
import { PageHeader } from '../components/PageHeader'
import { SelectInput } from '../components/SelectInput'
import { TextInput } from '../components/TextInput'
import { useGoals } from '../hooks/useGoals'
import type { GoalCategory, GoalInput, GoalType } from '../types/goal'

const defaultGoal: GoalInput = {
  title: '',
  type: 'yearly',
  category: 'Personal',
}

const goalTypes: { value: GoalType; label: string }[] = [
  { value: 'yearly', label: 'New Year Resolution' },
  { value: 'monthly', label: 'Monthly Focus' },
  { value: 'daily', label: 'Daily Intent' },
]

const goalCategories: GoalCategory[] = [
  'Spiritual',
  'Physical Fitness',
  'Academics',
  'Career',
  'Personal',
  'Community',
]

export const GoalsPage = () => {
  const { goals, addGoal, deleteGoal } = useGoals()
  const [formState, setFormState] = useState<GoalInput>(defaultGoal)

  const groupedGoals = useMemo(() => {
    return {
      yearly: goals.filter((goal) => goal.type === 'yearly'),
      monthly: goals.filter((goal) => goal.type === 'monthly'),
      daily: goals.filter((goal) => goal.type === 'daily'),
    }
  }, [goals])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formState.title.trim()) {
      return
    }
    addGoal(formState)
    setFormState(defaultGoal)
  }

  return (
    <section className="page">
      <PageHeader
        title="Goal Setting"
        subtitle="Map your yearly vision into monthly and daily intentions."
      />
      <div className="goals-layout">
        <form className="card form-card" onSubmit={handleSubmit}>
          <h3>Create a goal</h3>
          <TextInput
            label="Goal"
            placeholder="e.g. Complete marathon training"
            value={formState.title}
            onChange={(event) => setFormState({ ...formState, title: event.target.value })}
          />
          <div className="form-row">
            <SelectInput
              label="Type"
              value={formState.type}
              onChange={(event) =>
                setFormState({ ...formState, type: event.target.value as GoalType })
              }
            >
              {goalTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </SelectInput>
            <SelectInput
              label="Category"
              value={formState.category}
              onChange={(event) =>
                setFormState({
                  ...formState,
                  category: event.target.value as GoalCategory,
                })
              }
            >
              {goalCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </SelectInput>
          </div>
          <Button type="submit">Add goal</Button>
        </form>

        <div className="goal-groups">
          {(
            [
              { label: 'Yearly Resolutions', items: groupedGoals.yearly },
              { label: 'Monthly Goals', items: groupedGoals.monthly },
              { label: 'Daily Intentions', items: groupedGoals.daily },
            ] as const
          ).map((group) => (
            <section key={group.label} className="goal-group">
              <div className="goal-group-header">
                <h3>{group.label}</h3>
                <span>{group.items.length} goals</span>
              </div>
              {group.items.length === 0 ? (
                <div className="empty-state">
                  <p>Set your first {group.label.toLowerCase()}.</p>
                </div>
              ) : (
                <div className="goal-grid">
                  {group.items.map((goal) => (
                    <GoalCard key={goal.id} goal={goal} onDelete={deleteGoal} />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
