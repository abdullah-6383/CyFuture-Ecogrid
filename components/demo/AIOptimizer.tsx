"use client";

import { useState, useEffect } from 'react';

export default function AIOptimizer() {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [executingAction, setExecutingAction] = useState<string | null>(null);
  const [editingTarget, setEditingTarget] = useState(false);
  const [tempTargetLoad, setTempTargetLoad] = useState(2800);
  const [editingZone, setEditingZone] = useState<number | null>(null);
  const [tempZoneLoad, setTempZoneLoad] = useState<number>(0);
  const [executionHistory, setExecutionHistory] = useState<Array<{
    id: number;
    zone: string;
    timestamp: Date;
    loadChange: number;
    success: boolean;
    rewardImpact: number;
  }>>([]);
  const [modelMetrics, setModelMetrics] = useState({
    policyLoss: 0.023,
    valueLoss: 0.015,
    entropy: 0.891,
    successRate: 91.5,
    totalExecutions: 0,
    successfulExecutions: 0,
    totalRewardGain: 0
  });
  const [loadBalanceData, setLoadBalanceData] = useState({
    currentLoad: 2650,
    targetLoad: 2800,
    recommendations: [
      { id: 1, zone: 'North Grid', currentLoad: 890, recommendedLoad: 950, priority: 'High', status: 'pending' },
      { id: 2, zone: 'South Grid', currentLoad: 720, recommendedLoad: 680, priority: 'Medium', status: 'pending' },
      { id: 3, zone: 'East Grid', currentLoad: 640, recommendedLoad: 720, priority: 'High', status: 'pending' },
      { id: 4, zone: 'West Grid', currentLoad: 400, recommendedLoad: 450, priority: 'Low', status: 'pending' },
    ]
  });

  const executeLoadBalancing = async (recommendationId: number) => {
    setExecutingAction(`load-${recommendationId}`);
    const recommendation = loadBalanceData.recommendations.find(r => r.id === recommendationId);
    if (!recommendation) return;

    // Simulate execution time
    setTimeout(() => {
      setLoadBalanceData(prev => ({
        ...prev,
        recommendations: prev.recommendations.map(rec => 
          rec.id === recommendationId 
            ? { ...rec, status: 'executing' }
            : rec
        )
      }));

      // Complete execution after 3 seconds
      setTimeout(() => {
        const loadChange = recommendation.recommendedLoad - recommendation.currentLoad;
        const success = Math.random() > 0.1; // 90% success rate
        const rewardImpact = success ? Math.abs(loadChange) * 0.01 : -Math.abs(loadChange) * 0.005;

        // Update load balancing data
        setLoadBalanceData(prev => ({
          ...prev,
          currentLoad: prev.currentLoad + (success ? loadChange : loadChange * 0.5),
          recommendations: prev.recommendations.map(rec => 
            rec.id === recommendationId 
              ? { ...rec, status: success ? 'completed' : 'failed', currentLoad: success ? rec.recommendedLoad : rec.currentLoad + (loadChange * 0.5) }
              : rec
          )
        }));

        // Add to execution history
        setExecutionHistory(prev => [...prev, {
          id: recommendationId,
          zone: recommendation.zone,
          timestamp: new Date(),
          loadChange: success ? loadChange : loadChange * 0.5,
          success,
          rewardImpact
        }]);

        // Update model metrics
        setModelMetrics(prev => ({
          ...prev,
          totalExecutions: prev.totalExecutions + 1,
          successfulExecutions: prev.successfulExecutions + (success ? 1 : 0),
          successRate: ((prev.successfulExecutions + (success ? 1 : 0)) / (prev.totalExecutions + 1)) * 100,
          totalRewardGain: prev.totalRewardGain + rewardImpact,
          policyLoss: Math.max(0.001, prev.policyLoss + (success ? -0.001 : 0.002)),
          valueLoss: Math.max(0.001, prev.valueLoss + (success ? -0.001 : 0.002)),
          entropy: Math.min(1.0, prev.entropy + (success ? 0.01 : -0.01))
        }));

        setExecutingAction(null);
        setSelectedAction(null);
      }, 3000);
    }, 500);
  };

  const executeAllHighPriority = async () => {
    const highPriorityRecs = loadBalanceData.recommendations.filter(rec => rec.priority === 'High' && rec.status === 'pending');
    
    for (const rec of highPriorityRecs) {
      await executeLoadBalancing(rec.id);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Delay between executions
    }
  };

  const simulateLoadBalancing = () => {
    // Simulate all recommendations without actually executing
    const totalAdjustment = loadBalanceData.recommendations.reduce((sum, rec) => sum + (rec.recommendedLoad - rec.currentLoad), 0);
    const newCurrentLoad = loadBalanceData.currentLoad + totalAdjustment;
    
    alert(`Simulation Results:\nCurrent Load: ${loadBalanceData.currentLoad} MW\nAfter Balancing: ${newCurrentLoad} MW\nTotal Adjustment: ${totalAdjustment > 0 ? '+' : ''}${totalAdjustment} MW\n\nEstimated completion time: ${Math.max(...loadBalanceData.recommendations.map(rec => Math.floor(Math.abs(rec.recommendedLoad - rec.currentLoad) / 10)))} minutes`);
  };

  const handleTargetEdit = () => {
    setTempTargetLoad(loadBalanceData.targetLoad);
    setEditingTarget(true);
  };

  const handleTargetSave = () => {
    if (tempTargetLoad >= 1000 && tempTargetLoad <= 5000) {
      setLoadBalanceData(prev => ({
        ...prev,
        targetLoad: tempTargetLoad
      }));
      setEditingTarget(false);
    }
  };

  const handleTargetCancel = () => {
    setTempTargetLoad(loadBalanceData.targetLoad);
    setEditingTarget(false);
  };

  const handleZoneEdit = (zoneId: number, currentLoad: number) => {
    setTempZoneLoad(currentLoad);
    setEditingZone(zoneId);
  };

  const handleZoneSave = (zoneId: number) => {
    if (tempZoneLoad >= 100 && tempZoneLoad <= 1500) {
      setLoadBalanceData(prev => ({
        ...prev,
        recommendations: prev.recommendations.map(rec => 
          rec.id === zoneId 
            ? { ...rec, recommendedLoad: tempZoneLoad }
            : rec
        )
      }));
      setEditingZone(null);
    }
  };

  const handleZoneCancel = () => {
    setEditingZone(null);
    setTempZoneLoad(0);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            AI Optimizer
          </span>
        </h1>
        <p className="text-gray-400">Intelligent grid optimization using reinforcement learning algorithms</p>
      </div>

      {/* AI Status Banner */}
      <div className="mb-8">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-4 h-4 bg-purple-400 rounded-full animate-pulse"></div>
              <div>
                <h3 className="text-lg font-semibold text-white">AI Engine Status: Active</h3>
                <p className="text-sm text-gray-400">PPO algorithm optimizing grid operations</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-400">97.3%</div>
              <div className="text-sm text-gray-400">Model Confidence</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Optimization Dashboard */}
      <div className="space-y-8">
        {/* Key AI Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Training Steps</span>
            </div>
            <div className="text-2xl font-bold text-purple-400">2.1M</div>
            <div className="text-xs text-gray-500">Episodes completed</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Current Reward</span>
            </div>
            <div className="text-2xl font-bold text-emerald-400">0.847</div>
            <div className="text-xs text-gray-500">Optimization score</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Actions Taken</span>
            </div>
            <div className="text-2xl font-bold text-cyan-400">47</div>
            <div className="text-xs text-gray-500">Today</div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
              <span className="text-sm text-gray-400">Cost Savings</span>
            </div>
            <div className="text-2xl font-bold text-orange-400">₹18.2L</div>
            <div className="text-xs text-gray-500">Daily reduction</div>
          </div>
        </div>

        {/* Interactive Load Balancing and Model Performance */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Interactive Load Balancing Control */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white flex items-center mb-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                Interactive Load Balancing Control
              </h3>
              <p className="text-sm text-gray-400 bg-white/5 rounded-lg p-3 border-l-4 border-cyan-400">
                <strong>How it works:</strong> AI analyzes each grid zone and recommends optimal load adjustments. You can edit both the global target load and individual zone AI targets by hovering over the values and clicking the edit icon. Click "Execute" on any recommendation to apply changes instantly and view results in the performance analytics panel.
              </p>
            </div>
            
            {/* Current Grid Status Overview */}
            <div className="mb-6 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-cyan-400 flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Grid Load Status
                </h4>
                <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 ${
                  loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.95 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.85 
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.95 ? (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>OPTIMAL</span>
                    </>
                  ) : loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.85 ? (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.232 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                      <span>ADJUSTING</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.232 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                      <span>CRITICAL</span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="text-2xl font-bold text-cyan-400 mb-1">{loadBalanceData.currentLoad}</div>
                  <div className="text-xs text-gray-400">Current Load</div>
                  <div className="text-xs text-gray-500">Megawatts (MW)</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10 relative group">
                  {editingTarget ? (
                    <div className="space-y-2">
                      <input
                        type="number"
                        value={tempTargetLoad}
                         onChange={(e) => {
                           const val = e.target.value;
                           if (val === '') {
                             setTempTargetLoad(0);
                             return;
                           }
                           const next = parseInt(val, 10);
                           setTempTargetLoad(Number.isNaN(next) ? 0 : next);
                         }}
                        className="w-full text-center text-xl font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 rounded px-2 py-1"
                        min="1000"
                        max="5000"
                      />
                      <div className="flex space-x-1">
                        <button
                          onClick={handleTargetSave}
                          className="flex-1 px-2 py-1 bg-emerald-500/30 text-emerald-400 rounded text-xs hover:bg-emerald-500/40"
                        >
                          <svg className="w-3 h-3 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button
                          onClick={handleTargetCancel}
                          className="flex-1 px-2 py-1 bg-red-500/30 text-red-400 rounded text-xs hover:bg-red-500/40"
                        >
                          <svg className="w-3 h-3 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="text-2xl font-bold text-emerald-400 mb-1">{loadBalanceData.targetLoad}</div>
                      <div className="text-xs text-gray-400">Target Load</div>
                      <div className="text-xs text-gray-500">Megawatts (MW)</div>
                      <button
                        onClick={handleTargetEdit}
                        className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-emerald-500/20 text-emerald-400 rounded hover:bg-emerald-500/30"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
                <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className={`text-2xl font-bold mb-1 ${
                    loadBalanceData.targetLoad - loadBalanceData.currentLoad > 0 ? 'text-orange-400' : 'text-green-400'
                  }`}>
                    {Math.abs(loadBalanceData.targetLoad - loadBalanceData.currentLoad)}
                  </div>
                  <div className="text-xs text-gray-400">
                    {loadBalanceData.targetLoad - loadBalanceData.currentLoad > 0 ? 'Needed' : 'Surplus'}
                  </div>
                  <div className="text-xs text-gray-500">Megawatts (MW)</div>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-300 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Grid Efficiency
                  </span>
                  <span className="font-bold text-white">
                    {((loadBalanceData.currentLoad / loadBalanceData.targetLoad) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-3 rounded-full transition-all duration-1000 ${
                      loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.95 
                        ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                        : loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.85 
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                        : 'bg-gradient-to-r from-red-400 to-red-600'
                    }`}
                    style={{ width: `${Math.min(100, (loadBalanceData.currentLoad / loadBalanceData.targetLoad) * 100)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="text-xs text-gray-400 bg-white/5 rounded-lg p-3 border-l-2 border-cyan-400">
                <div className="flex items-start">
                  <svg className="w-4 h-4 mr-2 mt-0.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <strong>Status Explanation:</strong> {
                      loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.95 
                        ? 'Grid is operating at optimal efficiency. All zones are well-balanced with minimal adjustments needed.' 
                        : loadBalanceData.currentLoad >= loadBalanceData.targetLoad * 0.85 
                        ? 'Grid load is below optimal target. Execute AI recommendations below to improve efficiency and balance.' 
                        : 'Critical load shortage detected. Immediate load balancing required to prevent grid instability.'
                    }
                  </div>
                </div>
              </div>
            </div>

            {/* Zone-wise Load Balancing Recommendations */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-gray-300 flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 00-2 2v2a2 2 0 002 2m0 0h14m-14 0a2 2 0 002 2v2a2 2 0 01-2 2M5 9V7a2 2 0 012-2h2a2 2 0 012 2v2M5 9V7a2 2 0 012-2h2a2 2 0 012 2v2" />
                  </svg>
                  AI Recommendations by Grid Zone
                </h4>
                <div className="text-xs text-gray-500 bg-white/5 rounded px-2 py-1">
                  {loadBalanceData.recommendations.filter(r => r.status === 'pending').length} Actions Available
                </div>
              </div>
              <div className="text-xs text-gray-400 bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-4">
                <div className="flex items-start">
                  <svg className="w-4 h-4 mr-2 mt-0.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <div>
                    <strong>How to use:</strong> Each zone shows current load vs AI-recommended optimal load. You can customize AI targets by hovering over the "AI Target" value and clicking the edit icon. Higher priority actions have greater impact on grid efficiency. Click "Execute" to apply the recommendation and see real-time results.
                  </div>
                </div>
              </div>
              
              {loadBalanceData.recommendations.map((rec) => (
                <div key={rec.id} className={`p-5 rounded-lg border transition-all duration-200 ${
                  selectedAction === `load-${rec.id}` 
                    ? 'bg-purple-500/20 border-purple-500/40 shadow-lg' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}>
                  {/* Zone Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                        rec.priority === 'High' ? 'bg-red-400' : 
                        rec.priority === 'Medium' ? 'bg-yellow-400' : 'bg-green-400'
                      }`}>
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <div>
                        <h5 className="font-bold text-white text-lg">{rec.zone}</h5>
                        <div className="text-xs text-gray-400">Grid Zone Optimization</div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className={`text-xs px-3 py-1 rounded-full font-bold ${
                        rec.priority === 'High' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                        rec.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 
                        'bg-green-500/20 text-green-400 border border-green-500/30'
                      }`}>
                        {rec.priority} Priority
                      </div>
                      <div className={`text-xs px-2 py-1 rounded flex items-center space-x-1 ${
                        rec.status === 'pending' ? 'bg-gray-500/20 text-gray-400' :
                        rec.status === 'executing' ? 'bg-blue-500/20 text-blue-400' :
                        rec.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {rec.status === 'pending' ? (
                          <>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>READY</span>
                          </>
                        ) : rec.status === 'executing' ? (
                          <>
                            <svg className="w-3 h-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>EXECUTING</span>
                          </>
                        ) : rec.status === 'completed' ? (
                          <>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>COMPLETED</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span>FAILED</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Load Information */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="text-xs text-gray-400 mb-1">Current Load</div>
                      <div className="text-xl font-bold text-white">{rec.currentLoad}</div>
                      <div className="text-xs text-gray-500">MW</div>
                    </div>
                    <div className="text-center p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20 relative group">
                      {editingZone === rec.id ? (
                        <div className="space-y-2">
                          <div className="text-xs text-gray-400 mb-1">AI Target</div>
                          <input
                            type="number"
                            value={tempZoneLoad}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (val === '') {
                                setTempZoneLoad(0);
                                return;
                              }
                              const next = parseInt(val, 10);
                              setTempZoneLoad(Number.isNaN(next) ? 0 : next);
                            }}
                            className="w-full text-center text-lg font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 rounded px-2 py-1"
                            min="100"
                            max="1500"
                          />
                          <div className="flex space-x-1">
                            <button
                              onClick={() => handleZoneSave(rec.id)}
                              className="flex-1 px-2 py-1 bg-emerald-500/30 text-emerald-400 rounded text-xs hover:bg-emerald-500/40"
                            >
                              <svg className="w-3 h-3 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </button>
                            <button
                              onClick={handleZoneCancel}
                              className="flex-1 px-2 py-1 bg-red-500/30 text-red-400 rounded text-xs hover:bg-red-500/40"
                            >
                              <svg className="w-3 h-3 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="text-xs text-gray-400 mb-1">AI Target</div>
                          <div className="text-xl font-bold text-cyan-400">{rec.recommendedLoad}</div>
                          <div className="text-xs text-gray-500">MW</div>
                          <button
                            onClick={() => handleZoneEdit(rec.id, rec.recommendedLoad)}
                            disabled={rec.status === 'executing' || rec.status === 'completed'}
                            className={`absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded ${
                              rec.status === 'pending' 
                                ? 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30' 
                                : 'bg-gray-500/20 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                    <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="text-xs text-gray-400 mb-1">Change Needed</div>
                      <div className={`text-xl font-bold ${
                        rec.recommendedLoad > rec.currentLoad ? 'text-emerald-400' : 'text-orange-400'
                      }`}>
                        {rec.recommendedLoad > rec.currentLoad ? '+' : ''}{rec.recommendedLoad - rec.currentLoad}
                      </div>
                      <div className="text-xs text-gray-500">MW</div>
                    </div>
                  </div>

                  {/* Impact and Explanation */}
                  <div className="mb-4 p-3 bg-white/5 rounded-lg border-l-4 border-cyan-400">
                    <div className="text-xs text-gray-400">
                      <strong>AI Analysis:</strong> {
                        rec.priority === 'High' 
                          ? `Critical adjustment needed. This zone is ${rec.recommendedLoad > rec.currentLoad ? 'under' : 'over'}loaded and requires immediate balancing to prevent grid instability.`
                          : rec.priority === 'Medium'
                          ? `Moderate optimization opportunity. Adjusting this zone will improve overall grid efficiency by ${Math.abs((rec.recommendedLoad - rec.currentLoad) / rec.currentLoad * 100).toFixed(1)}%.`
                          : `Minor optimization available. Small adjustment will contribute to overall grid balance and efficiency.`
                      }
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs">
                      <span className="text-gray-500">
                        Expected Impact: {rec.priority === 'High' ? 'Major' : rec.priority === 'Medium' ? 'Moderate' : 'Minor'} efficiency gain
                      </span>
                      <span className="text-cyan-400">
                        Est. Time: {Math.abs(rec.recommendedLoad - rec.currentLoad) > 50 ? '3-5' : '1-3'} min
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setSelectedAction(selectedAction === `load-${rec.id}` ? null : `load-${rec.id}`)}
                        disabled={rec.status === 'executing' || rec.status === 'completed'}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedAction === `load-${rec.id}`
                            ? 'bg-purple-500/30 text-purple-400 border border-purple-500/50 shadow-lg'
                            : rec.status === 'pending'
                            ? 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white border border-white/20'
                            : 'bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/20'
                        }`}
                      >
                        {rec.status === 'pending' ? (
                          selectedAction === `load-${rec.id}` ? (
                            <div className="flex items-center space-x-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              <span>Selected</span>
                            </div>
                          ) : (
                            'Select Action'
                          )
                        ) : rec.status === 'executing' ? (
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>Executing...</span>
                          </div>
                        ) : rec.status === 'completed' ? (
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Completed</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span>Failed</span>
                          </div>
                        )}
                      </button>
                      
                      {selectedAction === `load-${rec.id}` && rec.status === 'pending' && (
                        <button
                          onClick={() => executeLoadBalancing(rec.id)}
                          disabled={executingAction === `load-${rec.id}`}
                          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 ${
                            executingAction === `load-${rec.id}`
                              ? 'bg-blue-500/30 text-blue-400 cursor-not-allowed border border-blue-500/50'
                              : 'bg-emerald-500/30 text-emerald-400 hover:bg-emerald-500/40 hover:text-emerald-300 border border-emerald-500/50 hover:border-emerald-500/70 shadow-lg hover:shadow-emerald-500/20'
                          }`}
                        >
                          {executingAction === `load-${rec.id}` ? 'Executing...' : 'Execute'}
                        </button>
                      )}
                    </div>
                    
                    <div className="text-xs text-gray-500 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Estimated completion: {Math.abs(rec.recommendedLoad - rec.currentLoad) > 50 ? '3-5' : '1-3'} minutes
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bulk Load Balancing Operations */}
            <div className="mt-8 p-5 bg-purple-500/10 border border-purple-500/20 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-bold text-purple-400 flex items-center mb-1">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Bulk Operations
                  </h4>
                  <div className="text-xs text-gray-400">Execute multiple recommendations simultaneously for faster grid optimization</div>
                </div>
                <div className="text-xs text-gray-500 bg-white/5 rounded px-2 py-1">
                  {loadBalanceData.recommendations.filter(r => r.priority === 'High' && r.status === 'pending').length} High Priority Available
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-sm font-semibold text-emerald-400">Execute Critical Actions</div>
                      <div className="text-xs text-gray-400">Run all high priority recommendations</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-emerald-400">
                        {loadBalanceData.recommendations.filter(r => r.priority === 'High' && r.status === 'pending').length}
                      </div>
                      <div className="text-xs text-gray-500">Actions</div>
                    </div>
                  </div>
                  <button
                    onClick={() => executeAllHighPriority()}
                    disabled={loadBalanceData.recommendations.filter(r => r.priority === 'High' && r.status === 'pending').length === 0}
                    className={`w-full px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      loadBalanceData.recommendations.filter(r => r.priority === 'High' && r.status === 'pending').length > 0
                        ? 'bg-emerald-500/30 text-emerald-400 hover:bg-emerald-500/40 border border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/20'
                        : 'bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/20'
                    }`}
                  >
                    {loadBalanceData.recommendations.filter(r => r.priority === 'High' && r.status === 'pending').length > 0 ? (
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>Execute {loadBalanceData.recommendations.filter(r => r.priority === 'High' && r.status === 'pending').length} Critical Actions</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>No Critical Actions Pending</span>
                      </div>
                    )}
                  </button>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-sm font-semibold text-cyan-400">Simulate All Changes</div>
                      <div className="text-xs text-gray-400">Preview impact without executing</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-cyan-400">
                        {loadBalanceData.recommendations.filter(r => r.status === 'pending').length}
                      </div>
                      <div className="text-xs text-gray-500">Total</div>
                    </div>
                  </div>
                  <button
                    onClick={() => simulateLoadBalancing()}
                    className="w-full px-4 py-2 bg-cyan-500/30 text-cyan-400 hover:bg-cyan-500/40 rounded-lg text-sm font-bold transition-all border border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span>Preview All Changes</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Model Performance Analytics */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white flex items-center mb-2">
                <svg className="w-5 h-5 mr-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                AI Model Performance Analytics
              </h3>
              <p className="text-xs text-gray-400">
                Real-time performance tracking of the PPO reinforcement learning model optimizing grid operations
              </p>
            </div>
            
            {/* Model Status Banner */}
            <div className={`mb-6 p-4 rounded-lg border ${
              modelMetrics.successRate > 85 
                ? 'bg-green-500/10 border-green-500/30' 
                : modelMetrics.successRate > 70 
                ? 'bg-yellow-500/10 border-yellow-500/30' 
                : 'bg-blue-500/10 border-blue-500/30'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full animate-pulse ${
                    modelMetrics.successRate > 85 ? 'bg-green-400' : 
                    modelMetrics.successRate > 70 ? 'bg-yellow-400' : 'bg-blue-400'
                  }`}></div>
                  <div>
                    <div className={`text-sm font-bold ${
                      modelMetrics.successRate > 85 ? 'text-green-400' : 
                      modelMetrics.successRate > 70 ? 'text-yellow-400' : 'text-blue-400'
                    }`}>
                      Model Status: {modelMetrics.successRate > 85 ? 'Optimal Performance' : modelMetrics.successRate > 70 ? 'Good Performance' : 'Active Learning'}
                    </div>
                    <div className="text-xs text-gray-400">
                      {modelMetrics.successRate > 85 
                        ? 'AI model is performing exceptionally well with high success rates'
                        : modelMetrics.successRate > 70 
                        ? 'AI model is performing well and continuing to optimize'
                        : 'AI model is actively learning and improving from each execution'
                      }
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xl font-bold ${
                    modelMetrics.successRate > 85 ? 'text-green-400' : 
                    modelMetrics.successRate > 70 ? 'text-yellow-400' : 'text-blue-400'
                  }`}>
                    {modelMetrics.successRate.toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-500">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Key Performance Metrics */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-300 mb-4 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Core Performance Indicators
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-xs text-gray-400">Policy Loss</span>
                    </div>
                    <div className="text-lg font-bold text-cyan-400">{modelMetrics.policyLoss.toFixed(3)}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    Lower is better • Measures decision quality
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                      </svg>
                      <span className="text-xs text-gray-400">Value Loss</span>
                    </div>
                    <div className="text-lg font-bold text-blue-400">{modelMetrics.valueLoss.toFixed(3)}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    Lower is better • Measures prediction accuracy
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-xs text-gray-400">Actions Executed</span>
                    </div>
                    <div className="text-lg font-bold text-green-400">{modelMetrics.totalExecutions}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {modelMetrics.successfulExecutions} successful • {modelMetrics.totalExecutions - modelMetrics.successfulExecutions} failed
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                      <span className="text-xs text-gray-400">Reward Gained</span>
                    </div>
                    <div className="text-lg font-bold text-emerald-400">+{modelMetrics.totalRewardGain.toFixed(3)}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    Cumulative optimization benefit
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Execution History */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Recent Execution History
                <span className="ml-2 text-xs text-gray-500 bg-white/5 rounded px-2 py-1">
                  Last 5 Actions
                </span>
              </h4>
              
              {executionHistory.length === 0 ? (
                <div className="text-center py-8 bg-white/5 rounded-lg border border-white/10">
                  <svg className="w-8 h-8 text-gray-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <div className="text-sm text-gray-500">No executions yet</div>
                  <div className="text-xs text-gray-600">Execute actions above to see performance data</div>
                </div>
              ) : (
                <div className="space-y-3 max-h-40 overflow-y-auto">
                  {executionHistory.slice(-5).reverse().map((execution, index) => (
                    <div key={`${execution.id}-${execution.timestamp.getTime()}`} className={`p-3 rounded-lg border transition-all ${
                      execution.success 
                        ? 'bg-green-500/10 border-green-500/20 hover:bg-green-500/15' 
                        : 'bg-red-500/10 border-red-500/20 hover:bg-red-500/15'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${execution.success ? 'bg-green-400' : 'bg-red-400'}`}></div>
                          <span className="font-medium text-white text-sm">{execution.zone}</span>
                          <span className="text-xs text-gray-500">
                            {execution.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <div className={`px-2 py-1 rounded text-xs font-bold ${
                          execution.success ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {execution.success ? 'SUCCESS' : 'FAILED'}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">
                          Load Change: <span className="font-medium text-white">
                            {execution.loadChange > 0 ? '+' : ''}{execution.loadChange} MW
                          </span>
                        </span>
                        <span className={`font-bold ${execution.rewardImpact > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          Reward: {execution.rewardImpact > 0 ? '+' : ''}{execution.rewardImpact.toFixed(3)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Learning Progress */}
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-purple-400 flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  Learning Progress
                </h4>
                <div className="text-xs text-gray-500">PPO Algorithm</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Model Confidence</span>
                  <span className="text-purple-400 font-bold">{(modelMetrics.successRate).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-400 to-emerald-400 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${modelMetrics.successRate}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 text-center">
                  {modelMetrics.totalExecutions === 0 
                    ? 'Ready to learn from your first execution'
                    : `Actively learning from ${modelMetrics.totalExecutions} executed actions`
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
