import React from 'react';
import { AlertTriangle, CheckCircle, Flame } from 'lucide-react';
import { calculateDailyEffort, getStatusColor, type SmartTask } from '../lib/taskEngine';

interface DailyGoalProps {
    task: SmartTask;
}

export const DailyGoal: React.FC<DailyGoalProps> = ({ task }) => {
    const dailyEffort = calculateDailyEffort(task);
    const statusColor = getStatusColor(dailyEffort);

    let statusMessage = "You're on track! Keep it steady.";
    let Icon = CheckCircle;
    let textColor = "text-green-700";
    let bgColor = "bg-green-50";

    if (dailyEffort > 6) {
        statusMessage = "CRITICAL: You are falling behind! Immediate action required.";
        Icon = Flame;
        textColor = "text-red-700";
        bgColor = "bg-red-50";
    } else if (dailyEffort > 4) {
        statusMessage = "Warning: The workload is piling up. Push a bit harder today.";
        Icon = AlertTriangle;
        textColor = "text-orange-700";
        bgColor = "bg-orange-50";
    }

    return (
        <div className={`p-6 rounded-2xl ${bgColor} border ${statusColor.replace('bg-', 'border-')} shadow-sm transition-all duration-300`}>
            <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${statusColor} text-white shadow-md`}>
                    <Icon size={24} />
                </div>
                <div>
                    <h3 className={`text-lg font-bold ${textColor}`}>Status Report</h3>
                    <p className="text-gray-600 mt-1">{statusMessage}</p>

                    <div className="mt-4 p-4 bg-white/60 rounded-xl border border-white/50">
                        <div className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Goal for Today</div>
                        <div className="text-3xl font-black text-gray-800 mt-1">
                            {dailyEffort.toFixed(1)} <span className="text-lg font-medium text-gray-500">hours</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
