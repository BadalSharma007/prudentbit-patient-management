'use client';

import React, { memo, useMemo } from 'react';
import { Users, UserCheck, AlertTriangle, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Patient } from '@/types';

interface StatsCardsProps {
  patients: Patient[];
  totalPatients: number;
  isLoading?: boolean;
}

/**
 * StatsCards Component
 * 
 * Displays overview statistics about the patient data.
 * Shows total patients, age distribution, and common issues.
 */
function StatsCardsComponent({ patients, totalPatients, isLoading = false }: StatsCardsProps) {
  // Calculate statistics
  const stats = useMemo(() => {
    if (patients.length === 0) {
      return {
        seniorCount: 0,
        criticalIssues: 0,
        averageAge: 0,
      };
    }

    const seniorCount = patients.filter(p => p.age >= 60).length;
    const criticalIssues = patients.filter(p => 
      ['fever', 'allergic reaction', 'broken arm'].includes(p.medical_issue)
    ).length;
    const averageAge = Math.round(
      patients.reduce((sum, p) => sum + p.age, 0) / patients.length
    );

    return { seniorCount, criticalIssues, averageAge };
  }, [patients]);

  const cards = [
    {
      title: 'Total Patients',
      value: totalPatients.toLocaleString(),
      subtitle: 'In database',
      icon: Users,
      gradient: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Senior Patients',
      value: stats.seniorCount.toString(),
      subtitle: 'Age 60 and above',
      icon: UserCheck,
      gradient: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      title: 'Critical Cases',
      value: stats.criticalIssues.toString(),
      subtitle: 'Requiring attention',
      icon: AlertTriangle,
      gradient: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
    {
      title: 'Average Age',
      value: stats.averageAge.toString(),
      subtitle: 'Years old',
      icon: TrendingUp,
      gradient: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-50',
      textColor: 'text-violet-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={cn(
            'relative overflow-hidden rounded-2xl bg-white border border-gray-100',
            'p-5 transition-all duration-300',
            'hover:shadow-lg hover:shadow-gray-200/60 hover:-translate-y-0.5',
            isLoading && 'animate-pulse'
          )}
        >
          {/* Background decoration */}
          <div className={cn(
            'absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-10',
            `bg-gradient-to-br ${card.gradient}`
          )} />
          
          {/* Icon */}
          <div className={cn(
            'inline-flex p-2.5 rounded-xl mb-3',
            card.bgColor
          )}>
            <card.icon className={cn('w-5 h-5', card.textColor)} />
          </div>

          {/* Content */}
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {isLoading ? (
                <span className="inline-block w-16 h-7 bg-gray-200 rounded animate-pulse" />
              ) : (
                card.value
              )}
            </p>
            <p className="text-sm font-medium text-gray-700 mt-1">
              {card.title}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {card.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export const StatsCards = memo(StatsCardsComponent);
StatsCards.displayName = 'StatsCards';
