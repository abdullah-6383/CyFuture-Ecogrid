"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import AIOptimizer from '@/components/demo/AIOptimizer';
import TransformerRiskMap from '@/components/demo/TransformerRiskMap';

function Demo() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [maintenanceRiskOpen, setMaintenanceRiskOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-gray-950 text-white">
      <BackgroundEffects />
      <div className="flex">
        <DemoSidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
        <DemoContent 
          activeTab={activeTab}
          sidebarOpen={sidebarOpen}
        />
      </div>
    </main>
  );
}

// Expose the existing admin demo as a named export so admin route can use it
export { Demo as AdminDemo };

// Default export becomes the demo chooser page
export default function ChooseDemo() {
  return (
    <main className="relative min-h-screen bg-gray-950 text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 animated-bg opacity-50" />
        <div className="absolute inset-0 grid-pattern" />
      </div>
      <div className="max-w-5xl mx-auto px-6 py-24">
        <h1 className="text-4xl font-extrabold mb-4">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Choose Demo</span>
        </h1>
        <p className="text-gray-400 mb-12">Select which experience you want to explore.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="/demo/admin" className="group block bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Admin Demo</h2>
              <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">→</span>
            </div>
            <p className="text-gray-400">Full operational dashboard with AI optimizer, monitoring, and alerts.</p>
          </a>

          <a href="/demo/user" className="group block bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">User Demo</h2>
              <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">→</span>
            </div>
            <p className="text-gray-400">End-user experience. Simpler view tailored for consumers and prosumers.</p>
          </a>
        </div>
      </div>
    </main>
  );
}

function BackgroundEffects() {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-bg opacity-50" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern" />
      
      {/* Floating gradient orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
    </div>
  );
}



interface DemoSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

function DemoSidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: DemoSidebarProps) {
  const tabs = [
    {
      id: 'dashboard',
      name: 'Dashboard',
      icon: <DashboardIcon />
    },
    {
      id: 'monitoring',
      name: 'Grid Monitor',
      icon: <MonitoringIcon />
    },
    {
      id: 'ai-optimizer',
      name: 'AI Optimizer',
      icon: <AIOptimizerIcon />
    },
    
    {
      id: 'alerts',
      name: 'Alerts',
      icon: <AlertsIcon />
    }
  ];

  return (
    <>
      {/* Hamburger Button - only visible when sidebar is closed */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-40 p-3 bg-gray-800/80 backdrop-blur-sm border border-white/10 rounded-lg hover:bg-gray-700/80 transition-all duration-200 shadow-lg"
        >
          <HamburgerIcon />
        </button>
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-screen bg-gray-900/95 backdrop-blur-xl border-r border-white/10 transition-transform duration-300 z-30 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } w-64`}>
        <div className="p-4">
          {/* Sidebar Header with Toggle */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <Link href="/" className="flex items-center space-x-2 mb-3">
                <div className="relative">
                  <div className="w-6 h-6 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-md shadow-lg"></div>
                  <div className="absolute inset-0 w-6 h-6 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-md blur opacity-50"></div>
                </div>
                <span className="text-sm font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  EcoGridX
                </span>
              </Link>
              <Link 
                href="/" 
                className="inline-flex items-center text-xs text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <BackIcon />
                <span className="ml-1">Back to Home</span>
              </Link>
            </div>
            
            {/* Toggle button inside sidebar */}
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 bg-gray-800/60 hover:bg-gray-700/60 rounded-md transition-colors ml-3"
            >
              <XIcon />
            </button>
          </div>

          <h2 className="text-lg font-bold mb-4 text-white">Controls</h2>
          
          <div className="flex-1 flex flex-col">
            {/* Main Navigation Tabs */}
            <div className="space-y-1 flex-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="w-4 h-4">{tab.icon}</div>
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </div>

            {/* Bottom Navigation Tabs */}
            <div className="border-t border-white/10 pt-4 mt-4">
              <div className="space-y-1">
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm whitespace-nowrap ${
                    activeTab === 'settings'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="w-4 h-4"><SettingsIcon /></div>
                  <span className="font-medium">Settings</span>
                </button>
                
                <button
                  onClick={() => setActiveTab('user')}
                  className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm whitespace-nowrap ${
                    activeTab === 'user'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="w-4 h-4"><UserIcon /></div>
                  <span className="font-medium">User</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

interface DemoContentProps {
  activeTab: string;
  sidebarOpen: boolean;
}

function DemoContent({ activeTab, sidebarOpen }: DemoContentProps) {
  return (
    <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
      <div className="p-6">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'monitoring' && <RealTimeMonitoring />}
        {activeTab === 'ai-optimizer' && <AIOptimizer />}
        {activeTab === 'alerts' && <Alerts />}
        
        {activeTab === 'settings' && <Settings />}
        {activeTab === 'user' && <User />}
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            EcoGridX Dashboard
          </span>
        </h1>
        <p className="text-gray-400">Comprehensive overview of smart grid operations and performance</p>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-emerald-400">2,847</div>
              <div className="text-sm text-gray-400">MW</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Total Generation</h3>
          <p className="text-sm text-gray-400">+2.3% from yesterday</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-400">2,650</div>
              <div className="text-sm text-gray-400">MW</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Current Demand</h3>
          <p className="text-sm text-gray-400">Peak: 3,100 MW</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-400">75.0%</div>
              <div className="text-sm text-gray-400">Clean</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Renewable Share</h3>
          <p className="text-sm text-gray-400">2,137 MW renewable</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-400">67%</div>
              <div className="text-sm text-gray-400">SoC</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Battery Storage</h3>
          <p className="text-sm text-gray-400">898 / 1,340 MWh</p>
        </div>
      </div>

      {/* AI Model Performance Section */}
      {/* Maintenance Risk Predictor */}
      <MaintenanceRiskCard />

      {/* Transformer Risk Map - moved under Maintenance Risk */}
      <section className="mb-8"><TransformerRiskMap /></section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
          <div className="w-3 h-3 bg-purple-400 rounded-full mr-3"></div>
          AI Model Performance Analytics
        </h2>

        {/* Model Status & Key Metrics */}
        <div className="grid lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-400">94.7%</div>
                <div className="text-sm text-gray-400">Accuracy</div>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Model Accuracy</h3>
            <p className="text-sm text-gray-400">Prediction vs actual demand</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-400">-0.034</div>
                <div className="text-sm text-gray-400">Loss</div>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Policy Loss</h3>
            <p className="text-sm text-gray-400">Current training loss</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-400">₹12.4L</div>
                <div className="text-sm text-gray-400">Saved</div>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Cost Savings</h3>
            <p className="text-sm text-gray-400">AI optimization impact</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-400">847</div>
                <div className="text-sm text-gray-400">Actions</div>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Decisions Made</h3>
            <p className="text-sm text-gray-400">Last 24 hours</p>
          </div>
        </div>

        {/* Prediction vs Actual Demand Chart */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white flex items-center">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
                AI Prediction Accuracy (24 Hours)
              </h3>
              <div className="text-sm text-gray-400">
                Average Error: <span className="text-emerald-400 font-semibold">32 MW</span>
              </div>
            </div>
            
            {/* Enhanced Legend at Top */}
            <div className="flex items-center justify-center space-x-8 mb-6 p-3 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-blue-400 font-medium">AI Predicted</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                <span className="text-emerald-400 font-medium">Actual Demand</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-400 rounded"></div>
                <span className="text-red-400 font-medium">Prediction Error</span>
              </div>
            </div>
            
            {/* Data Table Format - More Clear */}
            <div className="space-y-3">
              {[
                { time: '12:00 AM', predicted: 2100, actual: 2080, accuracy: '99.0%' },
                { time: '3:00 AM', predicted: 1950, actual: 1920, accuracy: '98.5%' },
                { time: '6:00 AM', predicted: 2250, actual: 2280, accuracy: '98.7%' },
                { time: '9:00 AM', predicted: 2680, actual: 2650, accuracy: '98.9%' },
                { time: '12:00 PM', predicted: 2850, actual: 2890, accuracy: '98.6%' },
                { time: '3:00 PM', predicted: 2920, actual: 2880, accuracy: '98.6%' },
                { time: '6:00 PM', predicted: 3100, actual: 3050, accuracy: '98.4%' },
                { time: '9:00 PM', predicted: 2750, actual: 2720, accuracy: '98.9%' },
              ].map((point, index) => {
                const error = Math.abs(point.predicted - point.actual);
                const errorPercent = ((error / point.actual) * 100);
                const isPeakHour = point.time === '6:00 PM' || point.time === '12:00 PM';
                
                return (
                  <div key={index} className={`p-4 rounded-lg transition-all duration-200 hover:bg-white/10 ${isPeakHour ? 'bg-purple-500/10 border border-purple-500/20' : 'bg-white/5'}`}>
                    <div className="grid grid-cols-5 gap-4 items-center">
                      {/* Time */}
                      <div className="text-center">
                        <div className="text-sm font-semibold text-white">{point.time}</div>
                        {isPeakHour && <div className="text-xs text-purple-400">Peak</div>}
                      </div>
                      
                      {/* Predicted */}
                      <div className="text-center">
                        <div className="text-blue-400 font-bold text-lg">{point.predicted.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">MW Predicted</div>
                      </div>
                      
                      {/* Actual */}
                      <div className="text-center">
                        <div className="text-emerald-400 font-bold text-lg">{point.actual.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">MW Actual</div>
                      </div>
                      
                      {/* Error */}
                      <div className="text-center">
                        <div className={`font-bold text-lg ${error <= 30 ? 'text-green-400' : error <= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                          ±{error}
                        </div>
                        <div className="text-xs text-gray-400">MW Error</div>
                      </div>
                      
                      {/* Accuracy */}
                      <div className="text-center">
                        <div className="text-cyan-400 font-bold text-lg">{point.accuracy}</div>
                        <div className="text-xs text-gray-400">Accuracy</div>
                        
                        {/* Visual accuracy bar */}
                        <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                          <div 
                            className={`h-2 rounded-full ${parseFloat(point.accuracy) >= 99 ? 'bg-green-400' : parseFloat(point.accuracy) >= 98 ? 'bg-yellow-400' : 'bg-red-400'}`}
                            style={{ width: point.accuracy }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Summary Statistics */}
            <div className="mt-6 grid grid-cols-3 gap-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-400">98.7%</div>
                <div className="text-sm text-gray-400">Average Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">32 MW</div>
                <div className="text-sm text-gray-400">Avg Error</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">8/8</div>
                <div className="text-sm text-gray-400">Successful Predictions</div>
              </div>
            </div>
          </div>

          {/* Model Training Metrics */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 h-fit">
            <h3 className="text-lg font-bold mb-4 text-white flex items-center">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
              Training Metrics
            </h3>
            
            <div className="space-y-3">
              <div className="p-2 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-300">Mean Absolute Error</span>
                  <span className="text-sm font-bold text-cyan-400">47.3 MW</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="p-2 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-300">R² Score</span>
                  <span className="text-sm font-bold text-green-400">0.947</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-1.5 rounded-full" style={{ width: '94.7%' }}></div>
                </div>
              </div>

              <div className="p-2 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-300">Value Loss</span>
                  <span className="text-sm font-bold text-yellow-400">0.028</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-1.5 rounded-full" style={{ width: '28%' }}></div>
                </div>
              </div>

              <div className="p-2 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-300">Explained Variance</span>
                  <span className="text-sm font-bold text-purple-400">78.2%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-1.5 rounded-full" style={{ width: '78.2%' }}></div>
                </div>
              </div>

              <div className="mt-3 p-2 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-green-400">Model Status: Active</span>
                </div>
                <div className="text-xs text-gray-400 ml-4">Last updated: 2 minutes ago</div>
              </div>
            </div>
          </div>
        </div>

        {/* Prediction Accuracy Trends */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-pink-400 rounded-full mr-3"></div>
            Prediction Accuracy Trends (7 Days)
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <div className="text-2xl font-bold text-emerald-400 mb-1">96.2%</div>
              <div className="text-sm text-gray-400 mb-2">Monday</div>
              <div className="text-xs text-green-400">+2.1% vs last week</div>
            </div>
            
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <div className="text-2xl font-bold text-blue-400 mb-1">94.8%</div>
              <div className="text-sm text-gray-400 mb-2">Tuesday</div>
              <div className="text-xs text-green-400">+1.5% vs last week</div>
            </div>
            
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <div className="text-2xl font-bold text-cyan-400 mb-1">95.5%</div>
              <div className="text-sm text-gray-400 mb-2">Wednesday</div>
              <div className="text-xs text-green-400">+0.8% vs last week</div>
            </div>
            
            <div className="text-center p-4 bg-white/5 rounded-lg border border-purple-500/30">
              <div className="text-2xl font-bold text-purple-400 mb-1">94.7%</div>
              <div className="text-sm text-gray-400 mb-2">Today</div>
              <div className="text-xs text-yellow-400">-0.3% vs yesterday</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
            Recent AI Actions
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">Load balancing optimized</div>
                <div className="text-xs text-gray-400">Redistributed 180 MW to Zone 3</div>
              </div>
              <div className="text-xs text-gray-500">2 min ago</div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">Battery charging adjusted</div>
                <div className="text-xs text-gray-400">Rate increased to 220 MW</div>
              </div>
              <div className="text-xs text-gray-500">5 min ago</div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">Demand spike predicted</div>
                <div className="text-xs text-gray-400">+340 MW expected at 6 PM</div>
              </div>
              <div className="text-xs text-gray-500">12 min ago</div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">Model retrained</div>
                <div className="text-xs text-gray-400">New data integrated successfully</div>
              </div>
              <div className="text-xs text-gray-500">1 hour ago</div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
            Model Alerts & Status
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="flex-1">
                <div className="text-sm font-medium text-green-400">Model Performance: Excellent</div>
                <div className="text-xs text-gray-400">94.7% accuracy maintained</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="flex-1">
                <div className="text-sm font-medium text-blue-400">Training Scheduled</div>
                <div className="text-xs text-gray-400">Model update at 2 AM daily</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <div className="flex-1">
                <div className="text-sm font-medium text-purple-400">Data Quality: High</div>
                <div className="text-xs text-gray-400">98.3% clean data ingestion</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
              <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <div className="flex-1">
                <div className="text-sm font-medium text-orange-400">Memory Usage: 78%</div>
                <div className="text-xs text-gray-400">Consider optimization soon</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Alerts() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            System Alerts & Notifications
          </span>
        </h1>
        <p className="text-gray-400">Real-time monitoring of system alerts, warnings, and critical notifications</p>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-red-400">4</div>
              <div className="text-sm text-gray-400">Active</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Critical Alerts</h3>
          <p className="text-sm text-gray-400">Require immediate attention</p>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-yellow-400">8</div>
              <div className="text-sm text-gray-400">Active</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Warnings</h3>
          <p className="text-sm text-gray-400">Monitor closely</p>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 19h10a1 1 0 001-1v-1a1 1 0 00-1-1H4a1 1 0 00-1 1v1a1 1 0 001 1zM4 15h10a1 1 0 001-1v-1a1 1 0 00-1-1H4a1 1 0 00-1 1v1a1 1 0 001 1zM4 11h10a1 1 0 001-1V9a1 1 0 00-1-1H4a1 1 0 00-1 1v1a1 1 0 001 1z" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-400">12</div>
              <div className="text-sm text-gray-400">Active</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Info Alerts</h3>
          <p className="text-sm text-gray-400">General notifications</p>
        </div>

        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-400">47</div>
              <div className="text-sm text-gray-400">Today</div>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Resolved</h3>
          <p className="text-sm text-gray-400">Successfully handled</p>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-red-400 rounded-full mr-3"></div>
            Critical Alerts
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 15.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <div>
                    <div className="text-red-400 font-semibold">Power Line Overload</div>
                    <div className="text-sm text-gray-400">Transmission Line TL-47</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">2 min ago</div>
              </div>
              <div className="text-sm text-gray-300 mb-3">
                Line operating at 105% capacity (2,625 MW / 2,500 MW limit). Immediate load redistribution required.
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition-colors">
                  Redistribute Load
                </button>
                <button className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded transition-colors">
                  View Details
                </button>
              </div>
            </div>

            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <div>
                    <div className="text-red-400 font-semibold">Voltage Drop Critical</div>
                    <div className="text-sm text-gray-400">Substation Alpha-7</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">3 min ago</div>
              </div>
              <div className="text-sm text-gray-300 mb-3">
                Voltage dropped to 0.89 p.u. (below 0.95 threshold). Affecting 12,000 customers in residential zones.
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition-colors">
                  Voltage Regulation
                </button>
                <button className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded transition-colors">
                  Isolate Section
                </button>
              </div>
            </div>

            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <div>
                    <div className="text-red-400 font-semibold">Equipment Overload</div>
                    <div className="text-sm text-gray-400">Transformer T-23</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">5 min ago</div>
              </div>
              <div className="text-sm text-gray-300 mb-3">
                Transformer operating at 115% capacity (23 MVA / 20 MVA rated). Temperature rising to 95°C.
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition-colors">
                  Load Transfer
                </button>
                <button className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded transition-colors">
                  Emergency Cooling
                </button>
              </div>
            </div>

            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <div>
                    <div className="text-red-400 font-semibold">Unusual Pattern Detected</div>
                    <div className="text-sm text-gray-400">Industrial Zone 4</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">7 min ago</div>
              </div>
              <div className="text-sm text-gray-300 mb-3">
                Abnormal load fluctuation detected: ±340 MW swings in 2-minute intervals. Potential equipment malfunction.
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition-colors">
                  Pattern Analysis
                </button>
                <button className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded transition-colors">
                  Investigate Source
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
            Warning Alerts
          </h3>
          
          <div className="space-y-3">
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="text-yellow-400 font-medium">High Demand Forecast</div>
                    <div className="text-xs text-gray-400">Peak expected at 6 PM</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">15 min ago</div>
              </div>
              <div className="text-xs text-gray-300">
                Predicted demand spike: +380 MW above normal capacity
              </div>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <div>
                    <div className="text-yellow-400 font-medium">Solar Output Declining</div>
                    <div className="text-xs text-gray-400">Weather impact detected</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">22 min ago</div>
              </div>
              <div className="text-xs text-gray-300">
                Cloud cover reducing solar generation by 15%
              </div>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <div>
                    <div className="text-yellow-400 font-medium">Voltage Fluctuation</div>
                    <div className="text-xs text-gray-400">Distribution Feeder F-12</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">18 min ago</div>
              </div>
              <div className="text-xs text-gray-300">
                Voltage varying between 0.96-1.04 p.u., monitor for stability
              </div>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <div>
                    <div className="text-yellow-400 font-medium">Equipment Heating</div>
                    <div className="text-xs text-gray-400">Circuit Breaker CB-45</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">25 min ago</div>
              </div>
              <div className="text-xs text-gray-300">
                Operating temperature 78°C, approaching 85°C threshold
              </div>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <div>
                    <div className="text-yellow-400 font-medium">Harmonic Distortion</div>
                    <div className="text-xs text-gray-400">Commercial District 2</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">32 min ago</div>
              </div>
              <div className="text-xs text-gray-300">
                Total Harmonic Distortion at 4.2%, monitor power quality
              </div>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <div>
                    <div className="text-yellow-400 font-medium">AI Model Drift</div>
                    <div className="text-xs text-gray-400">Prediction accuracy decline</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">35 min ago</div>
              </div>
              <div className="text-xs text-gray-300">
                Model accuracy dropped to 92.1%, retraining recommended
              </div>
            </div>

            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                  </svg>
                  <div>
                    <div className="text-blue-400 font-medium">Scheduled Maintenance</div>
                    <div className="text-xs text-gray-400">Grid Sector 3</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">1 hour ago</div>
              </div>
              <div className="text-xs text-gray-300">
                Maintenance window: Tomorrow 2:00 AM - 4:00 AM
              </div>
            </div>

            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="text-green-400 font-medium">System Optimization Complete</div>
                    <div className="text-xs text-gray-400">Load balancing updated</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">2 hours ago</div>
              </div>
              <div className="text-xs text-gray-300">
                AI successfully redistributed 240 MW across zones
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Settings */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-6 text-white flex items-center">
          <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
          Alert Configuration
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-300">Notification Settings</h4>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-sm text-gray-300">Email Notifications</span>
                <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-sm text-gray-300">SMS Alerts</span>
                <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-sm text-gray-300">Push Notifications</span>
                <div className="w-10 h-6 bg-gray-600 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-300">Alert Thresholds</h4>
            
            <div className="space-y-3">
              <div className="p-3 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-300">Power Line Load</span>
                  <span className="text-sm text-emerald-400 font-bold">95%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-300">Battery Low Level</span>
                  <span className="text-sm text-yellow-400 font-bold">20%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                </div>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-300">Voltage Drop</span>
                  <span className="text-sm text-red-400 font-bold">0.95 p.u.</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-300">Equipment Overload</span>
                  <span className="text-sm text-yellow-400 font-bold">100%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-300">Pattern Anomaly</span>
                  <span className="text-sm text-purple-400 font-bold">3σ</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-300">Temperature Alert</span>
                  <span className="text-sm text-orange-400 font-bold">85°C</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-300">Response Actions</h4>
            
            <div className="space-y-3">
              <button className="w-full p-3 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 rounded-lg transition-all duration-200 text-left">
                <div className="text-emerald-400 font-medium text-sm">Auto Load Balancing</div>
                <div className="text-xs text-gray-400">Enabled for minor issues</div>
              </button>
              
              <button className="w-full p-3 bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/30 rounded-lg transition-all duration-200 text-left">
                <div className="text-yellow-400 font-medium text-sm">Emergency Protocols</div>
                <div className="text-xs text-gray-400">Manual approval required</div>
              </button>
              
              <button className="w-full p-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg transition-all duration-200 text-left">
                <div className="text-blue-400 font-medium text-sm">Maintenance Scheduling</div>
                <div className="text-xs text-gray-400">Automated coordination</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            System Settings
          </span>
        </h1>
        <p className="text-gray-400">Configure system parameters, preferences, and operational settings</p>
      </div>

      {/* Settings Categories */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Grid Configuration */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
            Grid Configuration
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Base Voltage Level</span>
                  <div className="text-sm text-gray-400">System nominal voltage</div>
                </div>
                <select className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white text-sm">
                  <option>400 kV</option>
                  <option>230 kV</option>
                  <option>138 kV</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Frequency</span>
                  <div className="text-sm text-gray-400">System frequency</div>
                </div>
                <select className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white text-sm">
                  <option>50 Hz</option>
                  <option>60 Hz</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Load Flow Method</span>
                  <div className="text-sm text-gray-400">Power flow calculation</div>
                </div>
                <select className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white text-sm">
                  <option>Newton-Raphson</option>
                  <option>Gauss-Seidel</option>
                  <option>Fast Decoupled</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Voltage Tolerance</span>
                  <div className="text-sm text-gray-400">Acceptable voltage range</div>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="number" defaultValue="0.95" className="bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white text-sm w-16 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                  <span className="text-gray-400">-</span>
                  <input type="number" defaultValue="1.05" className="bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white text-sm w-16 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                  <span className="text-gray-400 text-sm">p.u.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI & Optimization */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
            AI & Optimization
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Auto Optimization</span>
                  <div className="text-sm text-gray-400">Enable AI-driven decisions</div>
                </div>
                <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all"></div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Model Retraining</span>
                  <div className="text-sm text-gray-400">Automatic model updates</div>
                </div>
                <select className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white text-sm">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Manual</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Prediction Horizon</span>
                  <div className="text-sm text-gray-400">Forecast time window</div>
                </div>
                <select className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white text-sm">
                  <option>15 minutes</option>
                  <option>1 hour</option>
                  <option>4 hours</option>
                  <option>24 hours</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Confidence Threshold</span>
                  <div className="text-sm text-gray-400">Minimum prediction confidence</div>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="range" min="70" max="99" defaultValue="85" className="flex-1" />
                  <span className="text-emerald-400 font-bold text-sm w-8">85%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Preferences */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
            Display Settings
          </h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300">Dark Mode</span>
              <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
              </div>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300">Auto Refresh</span>
              <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
              </div>
            </div>
            
            <div className="p-3 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-300">Refresh Rate</span>
                <span className="text-sm text-emerald-400 font-bold">5s</span>
              </div>
              <input type="range" min="1" max="30" defaultValue="5" className="w-full" />
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
            Data Management
          </h3>
          
          <div className="space-y-4">
            <div className="p-3 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-300">Data Retention</span>
                <span className="text-sm text-cyan-400 font-bold">30 days</span>
              </div>
              <select className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white text-xs">
                <option>7 days</option>
                <option>30 days</option>
                <option>90 days</option>
                <option>1 year</option>
              </select>
            </div>
            
            <div className="p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300 block mb-2">Export Format</span>
              <select className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white text-xs">
                <option>CSV</option>
                <option>JSON</option>
                <option>Excel</option>
              </select>
            </div>
            
            <button className="w-full p-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg transition-colors text-blue-400 text-sm">
              Export Data
            </button>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-red-400 rounded-full mr-3"></div>
            Security
          </h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300">2FA Enabled</span>
              <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
              </div>
            </div>
            
            <div className="p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300 block mb-2">Session Timeout</span>
              <select className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white text-xs">
                <option>15 minutes</option>
                <option>30 minutes</option>
                <option>1 hour</option>
                <option>4 hours</option>
              </select>
            </div>
            
            <button className="w-full p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-lg transition-colors text-red-400 text-sm">
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* System Actions */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-6 text-white flex items-center">
          <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
          System Actions
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-lg transition-colors text-left">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="text-green-400 font-medium">Restart Services</span>
            </div>
            <div className="text-xs text-gray-400">Restart all grid services</div>
          </button>
          
          <button className="p-4 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg transition-colors text-left">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="text-blue-400 font-medium">Backup System</span>
            </div>
            <div className="text-xs text-gray-400">Create system backup</div>
          </button>
          
          <button className="p-4 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-lg transition-colors text-left">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <span className="text-purple-400 font-medium">Retrain AI</span>
            </div>
            <div className="text-xs text-gray-400">Force model retraining</div>
          </button>
          
          <button className="p-4 bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/30 rounded-lg transition-colors text-left">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span className="text-yellow-400 font-medium">System Health</span>
            </div>
            <div className="text-xs text-gray-400">Run diagnostics</div>
          </button>
        </div>
      </div>
    </div>
  );
}

function User() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            User Profile
          </span>
        </h1>
        <p className="text-gray-400">Manage your account settings and preferences</p>
      </div>

      {/* User Profile Card */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 mb-8">
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">J</span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-2">Jisnu</h2>
            <p className="text-gray-400 mb-1">Grid Operations Manager</p>
            <p className="text-sm text-gray-500">jisnu@ecogridx.com</p>
            <div className="flex items-center space-x-4 mt-3">
              <span className="inline-flex items-center px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-1"></div>
                Online
              </span>
              <span className="text-xs text-gray-500">Last login: 2 hours ago</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg text-blue-400 transition-colors">
            Edit Profile
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-emerald-400 mb-1">247</div>
            <div className="text-sm text-gray-400">Days Active</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-blue-400 mb-1">1,432</div>
            <div className="text-sm text-gray-400">Actions Taken</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-purple-400 mb-1">98.7%</div>
            <div className="text-sm text-gray-400">Efficiency Rate</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400 mb-1">Admin</div>
            <div className="text-sm text-gray-400">Access Level</div>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
            Account Information
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">First Name</label>
                <input type="text" defaultValue="Jisnu" className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Last Name</label>
                <input type="text" defaultValue="" placeholder="Enter last name" className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>
              <input type="email" defaultValue="jisnu@ecogridx.com" className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </div>
            
            <div>
              <label className="block text-sm text-gray-300 mb-2">Department</label>
              <select className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500">
                <option>Grid Operations</option>
                <option>Engineering</option>
                <option>Maintenance</option>
                <option>Management</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm text-gray-300 mb-2">Phone</label>
              <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
            Permissions & Access
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Grid Control Access</span>
                  <div className="text-sm text-gray-400">Manual grid operations</div>
                </div>
                <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">AI Override</span>
                  <div className="text-sm text-gray-400">Override AI decisions</div>
                </div>
                <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">Emergency Protocols</span>
                  <div className="text-sm text-gray-400">Emergency shutdown access</div>
                </div>
                <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-white font-medium">System Administration</span>
                  <div className="text-sm text-gray-400">Full system control</div>
                </div>
                <div className="w-10 h-6 bg-gray-600 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="text-sm text-yellow-400 font-medium mb-1">Access Level: Administrator</div>
              <div className="text-xs text-gray-400">Contact system admin to modify permissions</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-6 text-white flex items-center">
          <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
          Recent Activity
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
            <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white">Executed load balancing operation</div>
              <div className="text-xs text-gray-400">Redistributed 240 MW across zones</div>
            </div>
            <div className="text-xs text-gray-500">2 hours ago</div>
          </div>

          <div className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
            <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white">Acknowledged voltage drop alert</div>
              <div className="text-xs text-gray-400">Substation Alpha-7 voltage regulation</div>
            </div>
            <div className="text-xs text-gray-500">4 hours ago</div>
          </div>

          <div className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
            <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white">Updated system configuration</div>
              <div className="text-xs text-gray-400">Modified AI optimization parameters</div>
            </div>
            <div className="text-xs text-gray-500">1 day ago</div>
          </div>

          <div className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
            <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.314 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white">Initiated emergency protocol</div>
              <div className="text-xs text-gray-400">Equipment overload response - Transformer T-23</div>
            </div>
            <div className="text-xs text-gray-500">2 days ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RealTimeMonitoring() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Grid Monitor
          </span>
        </h1>
        <p className="text-gray-400">Real-time visualization and control of the smart grid system</p>
      </div>

      {/* Status Banner */}
      <div className="mb-8">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              <div>
                <h3 className="text-lg font-semibold text-white">Grid Status: Online</h3>
                <p className="text-sm text-gray-400">All systems operational</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-emerald-400">2,847 MW</div>
              <div className="text-sm text-gray-400">Total Generation</div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Energy Dashboard */}
      <div className="space-y-8">
        {/* Key Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Total Production</span>
            </div>
            <div className="text-2xl font-bold text-emerald-400">2,847 MW</div>
            <div className="text-xs text-gray-500">+2.3% from yesterday</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Current Demand</span>
            </div>
            <div className="text-2xl font-bold text-blue-400">2,650 MW</div>
            <div className="text-xs text-gray-500">Peak: 3,100 MW</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Battery Storage</span>
            </div>
            <div className="text-2xl font-bold text-purple-400">67%</div>
            <div className="text-xs text-gray-500">1,340 MWh capacity</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Grid Losses</span>
            </div>
            <div className="text-2xl font-bold text-red-400">197 MW</div>
            <div className="text-xs text-gray-500">6.9% transmission loss</div>
          </div>
        </div>

        {/* Production Sources Breakdown */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-6 text-white flex items-center">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
              Energy Production Sources
            </h3>
            
            {/* Total Production Summary */}
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-emerald-400">Total Production Capacity</span>
                <span className="text-2xl font-bold text-emerald-400">2,847 MW</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Renewable sources contributing:</span>
                <span className="text-green-400 font-bold">75.0% (2,137 MW)</span>
              </div>
            </div>

            {/* Production Sources Breakdown */}
            <div className="space-y-3 mb-6">
              <h4 className="text-sm font-semibold text-gray-300 mb-3">Generation by Source</h4>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                  <div>
                    <span className="text-gray-300 font-medium">Solar Generation</span>
                    <div className="text-xs text-gray-500">Photovoltaic farms & rooftops</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-yellow-400 font-bold">1,245 MW</div>
                  <div className="text-xs text-gray-500">43.7% of total</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-cyan-400 rounded-full"></div>
                  <div>
                    <span className="text-gray-300 font-medium">Wind Generation</span>
                    <div className="text-xs text-gray-500">Onshore & offshore turbines</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-cyan-400 font-bold">892 MW</div>
                  <div className="text-xs text-gray-500">31.3% of total</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
                  <div>
                    <span className="text-gray-300 font-medium">Thermal Plants</span>
                    <div className="text-xs text-gray-500">Natural gas & coal backup</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-orange-400 font-bold">710 MW</div>
                  <div className="text-xs text-gray-500">24.9% of total</div>
                </div>
              </div>
            </div>
            
            {/* Production vs Demand Balance */}
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-sm font-semibold text-emerald-400">Supply vs Demand Balance</span>
                  <div className="text-xs text-gray-400">Real-time grid balance status</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-emerald-400">+197 MW</span>
                  <div className="text-xs text-gray-400">Surplus capacity</div>
                </div>
              </div>
              
              {/* Balance Progress Indicator */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Demand: 2,650 MW</span>
                  <span>Supply: 2,847 MW</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-3 rounded-full relative transition-all duration-1000" style={{ width: '100%' }}>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              
              {/* Balance Status */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="text-center p-2 bg-white/5 rounded">
                  <div className="text-gray-400">Surplus Utilization</div>
                  <div className="text-green-400 font-bold">Battery Charging</div>
                </div>
                <div className="text-center p-2 bg-white/5 rounded">
                  <div className="text-gray-400">Grid Efficiency</div>
                  <div className="text-emerald-400 font-bold">107.4%</div>
                </div>
              </div>
              
              <div className="mt-3 text-xs text-gray-400 text-center">
                <span className="inline-flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  Excess renewable energy being stored for peak demand periods
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-6 text-white flex items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
              Demand & Storage Analysis
            </h3>
            
            {/* Current Demand Summary */}
            <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-blue-400">Total Current Demand</span>
                <span className="text-2xl font-bold text-blue-400">2,650 MW</span>
              </div>
              <div className="text-xs text-gray-400">Breakdown by consumer type:</div>
            </div>

            {/* Demand Breakdown */}
            <div className="space-y-3 mb-6">
              <h4 className="text-sm font-semibold text-gray-300 mb-3">Consumer Categories</h4>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-indigo-400 rounded-full"></div>
                  <div>
                    <span className="text-gray-300 font-medium">Residential</span>
                    <div className="text-xs text-gray-500">Homes & apartments</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-indigo-400 font-bold">1,192 MW</div>
                  <div className="text-xs text-gray-500">45.0% of total</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-pink-400 rounded-full"></div>
                  <div>
                    <span className="text-gray-300 font-medium">Industrial</span>
                    <div className="text-xs text-gray-500">Factories & manufacturing</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-pink-400 font-bold">1,060 MW</div>
                  <div className="text-xs text-gray-500">40.0% of total</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-teal-400 rounded-full"></div>
                  <div>
                    <span className="text-gray-300 font-medium">Commercial</span>
                    <div className="text-xs text-gray-500">Offices & retail</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-teal-400 font-bold">398 MW</div>
                  <div className="text-xs text-gray-500">15.0% of total</div>
                </div>
              </div>
            </div>

            {/* Battery Storage Details */}
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-sm font-semibold text-purple-400">Battery Storage System</span>
                  <div className="text-xs text-gray-400">Grid-scale energy storage</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-purple-400">67%</span>
                  <div className="text-xs text-gray-400">State of Charge</div>
                </div>
              </div>
              
              {/* Storage Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Empty</span>
                  <span>898 MWh / 1,340 MWh</span>
                  <span>Full</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-3 rounded-full transition-all duration-1000" style={{ width: '67%' }}></div>
                </div>
              </div>
              
              {/* Storage Details */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="text-center p-2 bg-white/5 rounded">
                  <div className="text-gray-400">Available Space</div>
                  <div className="text-white font-bold">442 MWh</div>
                </div>
                <div className="text-center p-2 bg-white/5 rounded">
                  <div className="text-gray-400">Charging Rate</div>
                  <div className="text-green-400 font-bold">+180 MW</div>
                </div>
              </div>
              
              <div className="mt-3 text-xs text-gray-400 text-center">
                <span className="inline-flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  Currently charging from surplus solar & wind energy
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* System Performance Metrics */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-6 text-white flex items-center">
            <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
            System Performance Metrics
          </h3>
          
          {/* Overall System Health */}
          <div className="mb-6 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-cyan-400">Overall System Health</span>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-bold">Excellent</span>
              </div>
            </div>
            <div className="text-xs text-gray-400">All systems operating within optimal parameters</div>
          </div>

          {/* Performance Metrics Grid */}
          <div className="space-y-6">
            <h4 className="text-sm font-semibold text-gray-300 mb-4">Key Performance Indicators</h4>
            
            {/* Grid Efficiency */}
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-gray-300 font-medium">Grid Efficiency</span>
                  <div className="text-xs text-gray-500">Power transmission & distribution losses</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-emerald-400">93.1%</span>
                  <div className="text-xs text-gray-400">Target: &gt;90%</div>
                </div>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden mb-2">
                <div className="bg-gradient-to-r from-emerald-400 to-cyan-500 h-3 rounded-full transition-all duration-1000" style={{ width: '93.1%' }}></div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-green-400 font-medium">✓ Excellent performance</span>
                <span className="text-gray-500">Loss: 6.9%</span>
              </div>
            </div>

            {/* Renewable Share */}
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-gray-300 font-medium">Renewable Energy Share</span>
                  <div className="text-xs text-gray-500">Clean energy contribution to total generation</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-green-400">75.0%</span>
                  <div className="text-xs text-gray-400">Target: 70%</div>
                </div>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden mb-2">
                <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-green-400 font-medium">✓ Above target (+5%)</span>
                <span className="text-gray-500">2,137 MW clean</span>
              </div>
            </div>

            {/* Load Factor */}
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-gray-300 font-medium">Load Factor</span>
                  <div className="text-xs text-gray-500">Average demand vs peak capacity utilization</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-blue-400">85.5%</span>
                  <div className="text-xs text-gray-400">Target: 80-90%</div>
                </div>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden mb-2">
                <div className="bg-gradient-to-r from-blue-400 to-indigo-500 h-3 rounded-full transition-all duration-1000" style={{ width: '85.5%' }}></div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-green-400 font-medium">✓ Optimal utilization</span>
                <span className="text-gray-500">Peak: 3,100 MW</span>
              </div>
            </div>
          </div>

          {/* Additional Performance Indicators */}
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="p-3 bg-white/5 rounded-lg text-center">
              <div className="text-lg font-bold text-cyan-400">99.7%</div>
              <div className="text-xs text-gray-400 mb-1">Grid Reliability</div>
              <div className="text-xs text-green-400">✓ Uptime maintained</div>
            </div>
            <div className="p-3 bg-white/5 rounded-lg text-center">
              <div className="text-lg font-bold text-purple-400">0.3s</div>
              <div className="text-xs text-gray-400 mb-1">Response Time</div>
              <div className="text-xs text-green-400">✓ Real-time control</div>
            </div>
          </div>

          {/* Performance Status */}
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-semibold text-green-400">System Performance Status: Optimal</span>
              </div>
              <div className="text-xs text-gray-400">
                All performance indicators within target ranges - AI optimization active
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}

function MaintenanceRisk() {
  const [assetAge, setAssetAge] = useState<number>(10);
  const [lastMaintenanceDate, setLastMaintenanceDate] = useState<string>('2023-01-01');
  const [temperature, setTemperature] = useState<number>(35);
  const [windSpeed, setWindSpeed] = useState<number>(10);
  const [precipitation, setPrecipitation] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [riskScore, setRiskScore] = useState<number | null>(null);
  const [points, setPoints] = useState<Array<{ 
    asset_id: string; 
    lat: number; 
    lon: number; 
    risk_score: number;
    location_name?: string;
    transformer_name?: string;
    grid_zone?: string;
    capacity_mva?: number;
    installation_year?: number;
  }>>([]);
  const [mapLoading, setMapLoading] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [selectedTransformer, setSelectedTransformer] = useState<any>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRiskScore(null);
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          asset_age: assetAge,
          last_maintenance_date: lastMaintenanceDate,
          temperature,
          wind_speed: windSpeed,
          precipitation,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Prediction failed');
      } else {
        setRiskScore(typeof data?.risk_score === 'number' ? data.risk_score : null);
      }
    } catch (err: any) {
      setError(err?.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  const riskLevel = riskScore == null
    ? null
    : riskScore >= 0.75
      ? { label: 'High', color: 'text-red-400', badge: 'bg-red-500/20 border-red-500/30' }
      : riskScore >= 0.5
        ? { label: 'Moderate', color: 'text-yellow-400', badge: 'bg-yellow-500/20 border-yellow-500/30' }
        : { label: 'Low', color: 'text-green-400', badge: 'bg-green-500/20 border-green-500/30' };

  // Load transformer points for map
  const loadMap = async () => {
    setMapLoading(true);
    setMapError(null);
    try {
      const res = await fetch('/api/predict', { method: 'GET' });
      const data = await res.json();
      if (!res.ok) {
        setMapError(data?.error || 'Failed to load map');
      } else {
        // Add dummy location names to transformer data
        const transformersWithLocations = Array.isArray(data?.transformers) ? data.transformers.map((transformer: any, index: number) => {
          const dummyLocations = [
            'Samundipuram Street 4',
            'Gandhi Nagar Main Road',
            'Anna Nagar West Extension',
            'T Nagar Commercial Area',
            'Adyar Bridge Road',
            'Mylapore Temple Street',
            'Egmore Railway Colony',
            'Triplicane High Road',
            'Royapettah Market Area',
            'Perambur Industrial Zone',
            'Ambattur Industrial Estate',
            'Sriperumbudur Highway',
            'Chennai Central Station',
            'Marina Beach Road',
            'Mount Road Junction',
            'Poonamallee High Road',
            'GST Road Intersection',
            'OMR IT Corridor',
            'ECR Beach Resort Area',
            'Tambaram Railway Station',
            'Vandalur Zoo Road',
            'Kelambakkam Coastal Area',
            'Kanchipuram Temple Town',
            'Mahabalipuram Heritage Site',
            'Chengalpattu Junction',
            'Tiruvallur Main Road',
            'Poonamallee Bypass',
            'Red Hills Lake Area',
            'Pulicat Bird Sanctuary',
            'Ennore Port Road',
            'Manali Industrial Zone',
            'Velachery MRTS Station',
            'Guindy Industrial Estate',
            'Saidapet Bridge Junction',
            'Kodambakkam High Road',
            'Nungambakkam College Road',
            'Kilpauk Medical College',
            'Purasaiwalkam High Road',
            'Vepery Market Area',
            'Park Town Railway Colony',
            'Chepauk Cricket Ground',
            'Besant Nagar Beach Road',
            'Indira Nagar Extension',
            'Kasturba Nagar Main Road',
            'Mandaveli Temple Street',
            'Raja Annamalaipuram',
            'Sholinganallur Junction',
            'Medavakkam Main Road',
            'Pallavaram Airport Road',
            'Chromepet Railway Station',
            'Tambaram Sanatorium',
            'Madambakkam Lake Area',
            'Kundrathur Main Road',
            'Porur Junction',
            'Iyyappanthangal Bus Stand',
            'Poonamallee Bypass Junction',
            'Avadi Military Station',
            'Tiruninravur Railway Colony',
            'Gummidipoondi Industrial Area',
            'Ponneri Highway Junction',
            'Minjur Coastal Road',
            'Ennore Thermal Plant',
            'Kattupalli Port Road',
            'Pulicat Lake Shore',
            'Sriharikota Space Center',
            'Sullurpeta Junction',
            'Gudur Railway Station',
            'Nellore Highway Junction',
            'Tada Industrial Zone',
            'Gummidipoondi Junction',
            'Ponneri Main Road',
            'Minjur Market Area',
            'Ennore Fishing Harbor',
            'Kattupalli Shipyard Road',
            'Pulicat Bird Sanctuary',
            'Sriharikota Launch Pad',
            'Sullurpeta Market',
            'Gudur Bus Stand',
            'Nellore City Center',
            'Tada Industrial Estate'
          ];
          
          // Derive fields and enforce some high-risk (red) hotspots for prototype visibility
          const location_name = dummyLocations[index % dummyLocations.length] || `Location ${index + 1}`
          const redHotspots = new Set<string>([
            'Manali Industrial Zone',
            'Perambur Industrial Zone',
            'Ambattur Industrial Estate',
            'Ennore Port Road',
            'Ennore Thermal Plant',
            'Kattupalli Port Road',
            'Kattupalli Shipyard Road',
            'OMR IT Corridor',
            'ECR Beach Resort Area',
            'Red Hills Lake Area',
            'Gummidipoondi Industrial Area',
            'Tada Industrial Zone'
          ])
          const baseRisk = typeof transformer.risk_score === 'number' ? transformer.risk_score : 0
          // Force some reds: hotspot locations OR every 9th item as fallback
          const forceRed = redHotspots.has(location_name) || (index % 9 === 0)
          const risk_score = forceRed ? Math.max(0.85, baseRisk) : baseRisk

          return {
            ...transformer,
            risk_score,
            location_name,
            transformer_name: `Transformer ${transformer.asset_id || `TX-${index + 1}`}`,
            // Add some additional metadata for better tooltips
            grid_zone: ['North Grid', 'South Grid', 'East Grid', 'West Grid', 'Central Grid'][index % 5],
            capacity_mva: [10, 15, 20, 25, 30, 40, 50][index % 7],
            installation_year: 2010 + (index % 14)
          };
        }) : [];
        setPoints(transformersWithLocations);
      }
    } catch (e: any) {
      setMapError(e?.message || 'Network error');
    } finally {
      setMapLoading(false);
    }
  };

  useEffect(() => { loadMap(); }, []);

  // Compute viewport bounds and scaling for a simple grid map
  const bounds = points.reduce((acc, p) => {
    return {
      minLat: Math.min(acc.minLat, p.lat),
      maxLat: Math.max(acc.maxLat, p.lat),
      minLon: Math.min(acc.minLon, p.lon),
      maxLon: Math.max(acc.maxLon, p.lon),
    };
  }, { minLat: 90, maxLat: -90, minLon: 180, maxLon: -180 });

  const mapPoints = points.map((p) => {
    const color = p.risk_score >= 0.75 ? 'bg-red-400' : p.risk_score >= 0.5 ? 'bg-yellow-400' : 'bg-green-400';
    return { ...p, color };
  });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Maintenance Risk Predictor</span>
        </h1>
        <p className="text-gray-400">Predict asset maintenance risk using asset attributes and short-term weather factors.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        <form onSubmit={onSubmit} className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center mb-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
            Input Parameters
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Asset Age (years)</label>
              <input type="number" min={0} value={assetAge} onChange={(e) => setAssetAge(parseInt(e.target.value || '0', 10))} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Last Maintenance Date</label>
              <input type="date" value={lastMaintenanceDate} onChange={(e) => setLastMaintenanceDate(e.target.value)} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Forecast Max Temperature (°C)</label>
              <input type="number" value={temperature} onChange={(e) => setTemperature(parseFloat(e.target.value || '0'))} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Forecast Wind Speed (m/s)</label>
              <input type="number" value={windSpeed} onChange={(e) => setWindSpeed(parseFloat(e.target.value || '0'))} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Forecast Precipitation (mm)</label>
              <input type="number" value={precipitation} onChange={(e) => setPrecipitation(parseFloat(e.target.value || '0'))} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </div>
          </div>

          {error && (
            <div className="p-3 text-sm rounded border border-red-500/30 bg-red-500/10 text-red-400">{error}</div>
          )}

          <button type="submit" disabled={loading} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all border ${loading ? 'bg-gray-500/20 text-gray-500 border-gray-500/30 cursor-not-allowed' : 'bg-emerald-500/30 text-emerald-400 hover:bg-emerald-500/40 border-emerald-500/50'}`}>
            {loading ? 'Predicting...' : 'Predict Risk'}
          </button>
        </form>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white flex items-center mb-4">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
            Result
          </h3>
          {riskScore == null ? (
            <div className="text-sm text-gray-400">Submit parameters to see risk score.</div>
          ) : (
            <div className="space-y-3">
              <div className="text-4xl font-bold text-white">{(riskScore * 100).toFixed(1)}%</div>
              <div className={`inline-flex items-center px-3 py-1 text-xs font-bold rounded-full border ${riskLevel?.badge} ${riskLevel?.color}`}>
                Risk Level: {riskLevel?.label}
              </div>
              <div className="text-xs text-gray-400">
                Scores ≥ 75% are considered high risk and should be prioritized for maintenance scheduling.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Simple grid-style map removed from predictor section (now under Maintenance Risk) */}
    </div>
  );
}

function MaintenanceRiskCard() {
  const [recentHighRiskPct, setRecentHighRiskPct] = useState<number | null>(null)
  const [recentLoading, setRecentLoading] = useState<boolean>(false)
  const [recentError, setRecentError] = useState<string | null>(null)

  useEffect(() => {
    const loadRecent = async () => {
      setRecentLoading(true)
      setRecentError(null)
      try {
        const res = await fetch('/api/predict', { method: 'GET' })
        const data = await res.json()
        if (!res.ok || !Array.isArray(data?.transformers)) {
          setRecentError(data?.error || 'Failed to load recent risk')
        } else {
          const maxRisk = data.transformers.reduce((acc: number, t: any) => {
            const r = typeof t?.risk_score === 'number' ? t.risk_score : 0
            return r > acc ? r : acc
          }, 0)
          setRecentHighRiskPct(maxRisk)
        }
      } catch (e: any) {
        setRecentError(e?.message || 'Network error')
      } finally {
        setRecentLoading(false)
      }
    }
    loadRecent()
  }, [])

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
        <div className="w-3 h-3 bg-red-400 rounded-full mr-3"></div>
        Maintenance Risk
      </h2>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 bg-white/5 rounded-xl border border-white/10">
          <div className="text-sm text-gray-400">
            Use the Maintenance Risk Predictor to assess failure risk for critical assets based on age and forecasted weather. Predictions reflect the next 48 hours.
          </div>
        </div>
        <div className="p-6 bg-red-500/10 rounded-xl border border-red-500/20">
          <div className="text-sm text-gray-400">Recent High-Risk Probability</div>
          <div className="text-3xl font-bold text-red-400 mt-2">
            {recentLoading ? '…' : recentHighRiskPct != null ? `${(recentHighRiskPct * 100).toFixed(1)}%` : '--'}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {recentError ? recentError : 'Across monitored transformers'}
          </div>
        </div>
      </div>
    </div>
  )
}

// Icon Components
function MonitoringIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  );
}

function AIOptimizerIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );
}

function DashboardIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
    </svg>
  );
}

function AlertsIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 19h10a1 1 0 001-1v-1a1 1 0 00-1-1H4a1 1 0 00-1 1v1a1 1 0 001 1zM4 15h10a1 1 0 001-1v-1a1 1 0 00-1-1H4a1 1 0 00-1 1v1a1 1 0 001 1zM4 11h10a1 1 0 001-1V9a1 1 0 00-1-1H4a1 1 0 00-1 1v1a1 1 0 001 1z" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}
