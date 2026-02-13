import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock } from 'lucide-react';
import clsx from 'clsx';
import type { TaskStep } from '../lib/taskEngine';

interface TimelineProps {
    steps: TaskStep[];
    currentProgress: number;
}

export const Timeline: React.FC<TimelineProps> = ({ steps, currentProgress }) => {
    return (
        <div className="py-8">
            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gray-200 rounded-full" />

                <div className="space-y-8">
                    {steps.map((step, index) => {
                        const isCompleted = index / steps.length < currentProgress / 100;
                        const isCurrent = !isCompleted && (index === 0 || (index - 1) / steps.length < currentProgress / 100);

                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-14 group"
                            >
                                {/* Visual Node */}
                                <div
                                    className={clsx(
                                        "absolute left-3 top-1 w-6 h-6 -ml-3 rounded-full border-4 transition-all duration-300 z-10 flex items-center justify-center",
                                        isCompleted ? "bg-green-500 border-green-200" : isCurrent ? "bg-blue-500 border-blue-200 animate-pulse" : "bg-white border-gray-300"
                                    )}
                                >
                                    {isCompleted && <CheckCircle2 size={14} className="text-white" />}
                                    {!isCompleted && isCurrent && <div className="w-2 h-2 bg-white rounded-full" />}
                                </div>

                                {/* Content */}
                                <div className={clsx(
                                    "p-4 rounded-xl border transition-all duration-300",
                                    isCurrent ? "bg-white border-blue-200 shadow-md transform scale-[1.02]" : "bg-gray-50 border-gray-100 opacity-80"
                                )}>
                                    <h3 className={clsx("font-semibold text-lg", isCompleted ? "text-green-700 line-through" : isCurrent ? "text-blue-700" : "text-gray-600")}>
                                        {step.title}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                                        <Clock size={14} />
                                        <span>{step.durationHours} hours</span>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
