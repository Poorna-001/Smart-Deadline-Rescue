import { differenceInDays, parseISO } from 'date-fns';

export interface TaskStep {
    id: string;
    title: string;
    durationHours: number;
    completed: boolean;
    order: number;
}

export interface SmartTask {
    id: string;
    name: string;
    deadline: string; // ISO string
    totalEstimatedHours: number;
    steps: TaskStep[];
    progress: number; // 0-100
}

export function generateBreakdown(_taskName: string, totalHours: number, _deadline: string): TaskStep[] {
    // Simple heuristic/mock breakdown for demo purposes
    // In a real AI app, this would call an LLM API
    const stepsCount = Math.max(3, Math.ceil(totalHours / 2));
    const steps: TaskStep[] = [];

    const stepTemplates = [
        "Research & Planning",
        "Initial Setup",
        "Core Implementation",
        "Testing & Debugging",
        "Refinement",
        "Final Review"
    ];

    const hoursPerStep = totalHours / stepsCount;

    for (let i = 0; i < stepsCount; i++) {
        steps.push({
            id: crypto.randomUUID(),
            title: stepTemplates[i % stepTemplates.length] + (Math.floor(i / stepTemplates.length) + 1 > 1 ? ` ${Math.floor(i / stepTemplates.length) + 1}` : ""),
            durationHours: Number(hoursPerStep.toFixed(1)),
            completed: false,
            order: i
        });
    }

    return steps;
}

export function calculateDailyEffort(task: SmartTask): number {
    const today = new Date();
    const deadlineDate = parseISO(task.deadline);
    const daysRemaining = differenceInDays(deadlineDate, today);

    if (daysRemaining <= 0) return task.totalEstimatedHours * (1 - task.progress / 100);

    const remainingHours = task.totalEstimatedHours * (1 - task.progress / 100);
    return remainingHours / daysRemaining;
}

export function getStatusColor(dailyEffort: number): string {
    if (dailyEffort > 6) return "bg-red-500"; // Critical
    if (dailyEffort > 4) return "bg-orange-400"; // Heavy
    if (dailyEffort > 2) return "bg-yellow-400"; // Moderate
    return "bg-green-400"; // Chill
}
