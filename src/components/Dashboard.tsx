import React, { useState } from 'react';
import { TaskInput } from './TaskInput';
import { Timeline } from './Timeline';
import { DailyGoal } from './DailyGoal';
import { generateBreakdown, type SmartTask } from '../lib/taskEngine';
import { RefreshCw, Trash2 } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const [task, setTask] = useState<SmartTask | null>(null);

    const handleCreateTask = (data: { name: string; deadline: string; totalHours: number }) => {
        const breakdown = generateBreakdown(data.name, data.totalHours, data.deadline);
        const newTask: SmartTask = {
            id: crypto.randomUUID(),
            name: data.name,
            deadline: data.deadline,
            totalEstimatedHours: data.totalHours,
            steps: breakdown,
            progress: 0
        };
        setTask(newTask);
    };

    const updateProgress = (newProgress: number) => {
        if (task) {
            setTask({ ...task, progress: newProgress });
        }
    };

    const resetTask = () => {
        if (confirm('Are you sure you want to delete the current mission?')) {
            setTask(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans text-gray-900">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Smart Deadline Rescue
                    </h1>
                    <p className="text-gray-500 text-lg">Don't panic. We have a plan.</p>
                </header>

                {!task ? (
                    <div className="animate-fade-in-up">
                        <TaskInput onSubmit={handleCreateTask} />
                    </div>
                ) : (
                    <div className="space-y-8 animate-fade-in">
                        {/* Header Controls */}
                        <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800">{task.name}</h2>
                                <div className="text-sm text-gray-500 mt-1">Deadline: {task.deadline} • {task.totalEstimatedHours} Hours Total</div>
                            </div>
                            <button
                                onClick={resetTask}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                title="Reset Mission"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Left Column: Status & Progress */}
                            <div className="space-y-8">
                                <DailyGoal task={task} />

                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                        <RefreshCw size={20} className="text-blue-500" /> Update Progress
                                    </h3>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={task.progress}
                                        onChange={(e) => updateProgress(Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                    <div className="flex justify-between mt-2 text-sm font-medium text-gray-600">
                                        <span>0%</span>
                                        <span className="text-blue-600">{task.progress}% Complete</span>
                                        <span>100%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Timeline */}
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
                                <h3 className="text-lg font-bold text-gray-800 mb-4">Rescue Plan</h3>
                                <Timeline steps={task.steps} currentProgress={task.progress} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
