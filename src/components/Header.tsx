'use client';

import React, { memo } from 'react';
import { Activity, Users, Clock } from 'lucide-react';

/**
 * Header Component
 * 
 * Application header with branding and status indicators.
 * Uses a gradient background with glass effect for modern look.
 */
function HeaderComponent() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-200">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                PrudentBit
              </h1>
              <p className="text-xs text-gray-500 -mt-0.5">
                Patient Management
              </p>
            </div>
          </div>

          {/* Right side indicators */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-100">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-emerald-700 font-medium">System Online</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Clock className="w-4 h-4" />
              <span className="hidden md:inline">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'short',
                  month: 'short', 
                  day: 'numeric' 
                })}
              </span>
            </div>

            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm shadow-lg cursor-pointer hover:scale-105 transition-transform duration-200">
              BS
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export const Header = memo(HeaderComponent);
Header.displayName = 'Header';
