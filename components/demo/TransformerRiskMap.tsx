"use client";

import { useEffect, useState } from "react";

type TransformerPoint = {
  asset_id: string;
  lat: number;
  lon: number;
  risk_score: number;
  location_name?: string;
  transformer_name?: string;
  grid_zone?: string;
  capacity_mva?: number;
  installation_year?: number;
  color?: string;
  // Derived operational metrics
  rated_mw?: number;
  supply_mw?: number;
  recommended_max_mw?: number;
  efficiency_pct?: number;
  area_usage_mwh_24h?: number;
};

// Work order types
type WorkOrderStatus = 'Open' | 'In Progress' | 'Closed'
type WorkOrderPriority = 'High' | 'Medium' | 'Low'
type WorkOrderAudit = { ts: number; message: string }
type WorkOrder = {
  id: string
  asset_id: string
  transformer_name: string
  title: string
  priority: WorkOrderPriority
  assignee: string
  status: WorkOrderStatus
  created_at: number
  due_at: number
  audit: WorkOrderAudit[]
}

export default function TransformerRiskMap() {
  const [points, setPoints] = useState<TransformerPoint[]>([]);
  const [mapLoading, setMapLoading] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [selectedTransformer, setSelectedTransformer] = useState<TransformerPoint | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);
  const [showActions, setShowActions] = useState<boolean>(false);
  const [detailsOpen, setDetailsOpen] = useState<boolean>(false);
  // Create Work Order sheet state
  const [sheetOpen, setSheetOpen] = useState<boolean>(false)
  const [sheetTitle, setSheetTitle] = useState<string>('')
  const [sheetAssignee, setSheetAssignee] = useState<string>('A. Singh')
  const [sheetPriority, setSheetPriority] = useState<WorkOrderPriority>('High')
  const assigneesAll = ['A. Singh', 'R. Kumar', 'S. Rao', 'J. Patel', 'M. Iyer']

  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
  const seededRandom = (a: number, b: number, c: number) => {
    const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
    return x - Math.floor(x);
  };

  const loadMap = async () => {
    setMapLoading(true);
    setMapError(null);
    try {
      const res = await fetch("/api/predict", { method: "GET" });
      const data = await res.json();
      if (!res.ok) {
        setMapError(data?.error || "Failed to load map");
      } else {
        const transformersWithLocations: TransformerPoint[] = Array.isArray(data?.transformers)
          ? data.transformers.map((transformer: any, index: number) => {
              const dummyLocations = [
                "Samundipuram Street 4",
                "Gandhi Nagar Main Road",
                "Anna Nagar West Extension",
                "T Nagar Commercial Area",
                "Adyar Bridge Road",
                "Mylapore Temple Street",
                "Egmore Railway Colony",
                "Triplicane High Road",
                "Royapettah Market Area",
                "Perambur Industrial Zone",
                "Ambattur Industrial Estate",
                "Sriperumbudur Highway",
                "Chennai Central Station",
                "Marina Beach Road",
                "Mount Road Junction",
                "Poonamallee High Road",
                "GST Road Intersection",
                "OMR IT Corridor",
                "ECR Beach Resort Area",
                "Tambaram Railway Station",
                "Vandalur Zoo Road",
                "Kelambakkam Coastal Area",
                "Kanchipuram Temple Town",
                "Mahabalipuram Heritage Site",
                "Chengalpattu Junction",
                "Tiruvallur Main Road",
                "Poonamallee Bypass",
                "Red Hills Lake Area",
                "Pulicat Bird Sanctuary",
                "Ennore Port Road",
                "Manali Industrial Zone",
                "Velachery MRTS Station",
                "Guindy Industrial Estate",
                "Saidapet Bridge Junction",
                "Kodambakkam High Road",
                "Nungambakkam College Road",
                "Kilpauk Medical College",
                "Purasaiwalkam High Road",
                "Vepery Market Area",
                "Park Town Railway Colony",
                "Chepauk Cricket Ground",
                "Besant Nagar Beach Road",
                "Indira Nagar Extension",
                "Kasturba Nagar Main Road",
                "Mandaveli Temple Street",
                "Raja Annamalaipuram",
                "Sholinganallur Junction",
                "Medavakkam Main Road",
                "Pallavaram Airport Road",
                "Chromepet Railway Station",
                "Tambaram Sanatorium",
                "Madambakkam Lake Area",
                "Kundrathur Main Road",
                "Porur Junction",
                "Iyyappanthangal Bus Stand",
                "Poonamallee Bypass Junction",
                "Avadi Military Station",
                "Tiruninravur Railway Colony",
                "Gummidipoondi Industrial Area",
                "Ponneri Highway Junction",
                "Minjur Coastal Road",
                "Ennore Thermal Plant",
                "Kattupalli Port Road",
                "Pulicat Lake Shore",
                "Sriharikota Space Center",
                "Sullurpeta Junction",
                "Gudur Railway Station",
                "Nellore Highway Junction",
                "Tada Industrial Zone",
                "Gummidipoondi Junction",
                "Ponneri Main Road",
                "Minjur Market Area",
                "Ennore Fishing Harbor",
                "Kattupalli Shipyard Road",
                "Pulicat Bird Sanctuary",
                "Sriharikota Launch Pad",
                "Sullurpeta Market",
                "Gudur Bus Stand",
                "Nellore City Center",
                "Tada Industrial Estate",
              ];

              const location_name =
                dummyLocations[index % dummyLocations.length] || `Location ${index + 1}`;

              const redHotspots = new Set<string>([
                "Manali Industrial Zone",
                "Perambur Industrial Zone",
                "Ambattur Industrial Estate",
                "Ennore Port Road",
                "Ennore Thermal Plant",
                "Kattupalli Port Road",
                "Kattupalli Shipyard Road",
                "OMR IT Corridor",
                "ECR Beach Resort Area",
                "Red Hills Lake Area",
                "Gummidipoondi Industrial Area",
                "Tada Industrial Zone",
              ]);

              // Coordinates for seeded calculations
              const latVal = Number(transformer.lat) || 0;
              const lonVal = Number(transformer.lon) || 0;

              const baseRisk = typeof transformer.risk_score === "number" ? transformer.risk_score : 0;
              const forceRed = redHotspots.has(location_name) || index % 9 === 0;
              let risk_score = baseRisk;
              if (forceRed) {
                const r = seededRandom(index, latVal, lonVal);
                const varied = 0.78 + r * 0.18; // 78% - 96%
                risk_score = Math.max(varied, baseRisk);
              }

              // Derived operational metrics (dummy but deterministic and logical)
              const capacity = Number(transformer.capacity_mva) || 20;
              const pf = 0.95;
              const rated_mw = capacity * pf; // approx conversion MVA->MW
              const rLoad = seededRandom(index + 11, latVal, lonVal);
              const utilization = clamp(0.55 + rLoad * 0.35 + risk_score * 0.15, 0.40, 0.98);
              const supply_mw = rated_mw * utilization;

              const allowedFactor = clamp(0.9 - 0.3 * risk_score, 0.5, 0.95);
              const recommended_max_mw = rated_mw * allowedFactor;

              const year = Number(transformer.installation_year) || 2015;
              const age = Math.max(0, new Date().getFullYear() - year);
              const rEff = seededRandom(index + 23, lonVal, latVal);
              const efficiency_pct = clamp(0.99 - 0.0007 * age - 0.05 * risk_score + (rEff - 0.5) * 0.01, 0.90, 0.995);

              const rUse = seededRandom(index + 37, latVal * 2, lonVal * 3);
              const loadCurveFactor = 0.65 + rUse * 0.2; // average utilization over 24h
              const area_usage_mwh_24h = supply_mw * loadCurveFactor * 24;

              return {
                ...transformer,
                risk_score,
                location_name,
                transformer_name: `Transformer ${transformer.asset_id || `TX-${index + 1}`}`,
                grid_zone: ["North Grid", "South Grid", "East Grid", "West Grid", "Central Grid"][index % 5],
                capacity_mva: [10, 15, 20, 25, 30, 40, 50][index % 7],
                installation_year: 2010 + (index % 14),
                rated_mw,
                supply_mw,
                recommended_max_mw,
                efficiency_pct,
                area_usage_mwh_24h,
              } as TransformerPoint;
            })
          : [];

        setPoints(transformersWithLocations);
      }
    } catch (e: any) {
      setMapError(e?.message || "Network error");
    } finally {
      setMapLoading(false);
    }
  };

  useEffect(() => {
    loadMap();
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Require pressing View Actions for each selection
  useEffect(() => {
    setShowActions(false);
    setSheetOpen(false);
    setSheetTitle('');
  }, [selectedTransformer]);

  // Lock background scroll when overlays are open for smoother FPS
  useEffect(() => {
    const anyOpen = detailsOpen || sheetOpen
    const body = typeof document !== 'undefined' ? document.body : null
    if (!body) return
    const prev = body.style.overflow
    if (anyOpen) body.style.overflow = 'hidden'
    return () => { body.style.overflow = prev }
  }, [detailsOpen, sheetOpen])

  const bounds = points.reduce(
    (acc, p) => ({
      minLat: Math.min(acc.minLat, p.lat),
      maxLat: Math.max(acc.maxLat, p.lat),
      minLon: Math.min(acc.minLon, p.lon),
      maxLon: Math.max(acc.maxLon, p.lon),
    }),
    { minLat: 90, maxLat: -90, minLon: 180, maxLon: -180 }
  );

  const mapPoints = points.map((p) => {
    const color = p.risk_score >= 0.75 ? "bg-red-400" : p.risk_score >= 0.5 ? "bg-yellow-400" : "bg-green-400";
    return { ...p, color } as TransformerPoint;
  });

  return (
    <div className="p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
      {mapError && (
        <div className="p-3 mb-4 text-sm rounded border border-red-500/30 bg-red-500/10 text-red-400">
          {mapError}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-6">
          <div className="flex items-center space-x-3 text-xs text-gray-400">
            <span className="inline-flex items-center"><span className="w-3 h-3 rounded-full bg-green-400 mr-2"></span>Low Risk</span>
            <span className="inline-flex items-center"><span className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></span>Medium Risk</span>
            <span className="inline-flex items-center"><span className="w-3 h-3 rounded-full bg-red-400 mr-2"></span>High Risk</span>
          </div>
          <div className="text-xs text-gray-500">
            <span className="text-emerald-400">💡</span> Hover for details • Click to select
          </div>
        </div>
        <button
          onClick={loadMap}
          className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-gray-300 border border-white/10 transition-all duration-200 hover:bg-white/15 hover:border-white/20"
        >
          <span className="text-sm">🔄 Refresh Map</span>
        </button>
      </div>

      <div className="relative" style={{ height: 420 }}>
        {/* Map canvas (transforms for smooth shrink, no layout reflow) */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: isDesktop && selectedTransformer && !detailsOpen ? 'scaleX(0.7)' : 'scaleX(1)',
            transformOrigin: 'left center',
            transition: 'transform 420ms cubic-bezier(0.25, 0.8, 0.25, 1)',
            backfaceVisibility: 'hidden',
            contain: 'paint',
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute inset-0">
            {mapLoading ? (
              <div className="text-sm text-gray-400 p-4">Loading transformers...</div>
            ) : mapPoints.length === 0 ? (
              <div className="text-sm text-gray-400 p-4">No transformer data.</div>
            ) : (
              mapPoints.map((p) => {
                const latSpan = Math.max(0.0001, bounds.maxLat - bounds.minLat);
                const lonSpan = Math.max(0.0001, bounds.maxLon - bounds.minLon);
                const y = 1 - (p.lat - bounds.minLat) / latSpan;
                const x = (p.lon - bounds.minLon) / lonSpan;
                const top = `${Math.min(1, Math.max(0, y)) * 100}%`;
                const left = `${Math.min(1, Math.max(0, x)) * 100}%`;
                return (
                  <div key={`${p.asset_id}-${p.lat}-${p.lon}`} className="absolute group" style={{ top, left }}>
                    <div
                      className={`w-3 h-3 rounded-full shadow ${p.color} ring-2 ring-black/30 cursor-pointer transition-all duration-200 hover:scale-125 hover:ring-4 hover:ring-white/50 ${
                        selectedTransformer?.asset_id === p.asset_id ? 'ring-4 ring-white ring-opacity-80' : ''
                      }`}
                      onClick={() => {
                        const next = selectedTransformer?.asset_id === p.asset_id ? null : p;
                        setSelectedTransformer(next);
                        setShowActions(false);
                        if (next) setDetailsOpen(true);
                      }}
                    />

                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900/95 backdrop-blur-sm border border-white/20 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-10 max-w-xs">
                      <div className="text-sm font-bold text-white mb-1 truncate">
                        {p.transformer_name || `Transformer ${p.asset_id}`}
                      </div>
                      <div className="text-xs text-gray-300 mb-2 truncate">📍 {p.location_name || 'Unknown Location'}</div>
                      <div className="text-xs text-gray-400 mb-1">
                        Risk: <span className={`font-bold ${p.risk_score >= 0.75 ? 'text-red-400' : p.risk_score >= 0.5 ? 'text-yellow-400' : 'text-green-400'}`}>
                          {(p.risk_score * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 border-t border-white/10 pt-1">
                        <div>⚡ {p.capacity_mva || 'N/A'} MVA • {p.grid_zone || 'N/A'}</div>
                        <div>📅 Installed: {p.installation_year || 'N/A'}</div>
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900/95"></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right panel removed in favor of centered modal */}
      </div>

      {mapPoints.length > 0 && (
        <div className="mt-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
          <h4 className="text-sm font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
            Transformer Network Summary
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="text-center">
              <div className="text-lg font-bold text-white">{mapPoints.length}</div>
              <div className="text-gray-400">Total Transformers</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red-400">{mapPoints.filter((p) => p.risk_score >= 0.75).length}</div>
              <div className="text-gray-400">High Risk</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-yellow-400">{mapPoints.filter((p) => p.risk_score >= 0.5 && p.risk_score < 0.75).length}</div>
              <div className="text-gray-400">Medium Risk</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-400">{mapPoints.filter((p) => p.risk_score < 0.5).length}</div>
              <div className="text-gray-400">Low Risk</div>
            </div>
          </div>
        </div>
      )}

      {/* Centered Details Modal */}
      <div className={`fixed inset-0 z-40 ${detailsOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!detailsOpen}>
        <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${detailsOpen ? 'opacity-100' : 'opacity-0'}`} onClick={()=>{setDetailsOpen(false); setSelectedTransformer(null);}} />
        <div className="absolute inset-0">
          <div className={`fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${detailsOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} flex flex-col`}
            style={{ width: 'min(1000px, calc(100vw - 40px))', height: 'min(90vh, calc(100vh - 40px))', willChange: 'transform, opacity' }}>
            {selectedTransformer && (
              <div className="p-5 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-white font-semibold text-lg">Selected Transformer</div>
                  <button className="text-gray-400 hover:text-white" onClick={()=>{setDetailsOpen(false); setSelectedTransformer(null);}}>✕</button>
                </div>
                <div className="text-xs text-gray-400 mb-2">📍 {selectedTransformer.location_name}</div>
                <div className="text-2xl font-bold text-white mb-1">{selectedTransformer.transformer_name}</div>
                <div className={`text-lg font-bold mb-4 ${selectedTransformer.risk_score >= 0.75 ? 'text-red-400' : selectedTransformer.risk_score >= 0.5 ? 'text-yellow-400' : 'text-green-400'}`}>{(selectedTransformer.risk_score * 100).toFixed(1)}%</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300 mb-4">
                  <div className="flex justify-between"><span className="text-gray-400">Asset ID</span><span className="font-mono text-white">{selectedTransformer.asset_id}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Grid Zone</span><span className="text-white">{selectedTransformer.grid_zone}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Capacity</span><span className="text-white">⚡ {selectedTransformer.capacity_mva} MVA</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Installed</span><span className="text-white">📅 {selectedTransformer.installation_year}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Rated Output</span><span className="text-white">⚙️ {selectedTransformer.rated_mw?.toFixed(2)} MW</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Supplying Now</span><span className="text-white">🔌 {selectedTransformer.supply_mw?.toFixed(2)} MW</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Recommended Max</span><span className="text-white">🛡️ {selectedTransformer.recommended_max_mw?.toFixed(2)} MW</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Efficiency</span><span className="text-white">📈 {(selectedTransformer.efficiency_pct ? selectedTransformer.efficiency_pct * 100 : 0).toFixed(2)}%</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Area Usage (24h)</span><span className="text-white">🏘️ {selectedTransformer.area_usage_mwh_24h?.toFixed(0)} MWh</span></div>
                </div>
                <div className="mt-2">
                  <button
                    className={`w-full px-3 py-2 rounded-lg transition-colors text-sm font-semibold ${
                      selectedTransformer.risk_score >= 0.75
                        ? 'bg-red-500/15 text-red-300 border border-red-500/30 hover:bg-red-500/20'
                        : selectedTransformer.risk_score >= 0.5
                        ? 'bg-yellow-500/15 text-yellow-300 border border-yellow-500/30 hover:bg-yellow-500/20'
                        : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20'
                    }`}
                    onClick={() => setShowActions((v) => !v)}
                  >
                    {showActions ? 'Hide Actions' : 'View Actions'}
                  </button>
                </div>
                {showActions && (
                  <ActionsWithWorkOrders transformer={selectedTransformer} onOpenCreate={(title)=>{ setSheetTitle(title); setSheetPriority(selectedTransformer.risk_score>=0.75?'High':selectedTransformer.risk_score>=0.5?'Medium':'Low'); setSheetAssignee(assigneesAll[0]); setSheetOpen(true); }} />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Work Order Modal (centered) */}
      <div
        className={`fixed inset-0 z-50 ${sheetOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!sheetOpen}
        style={{ overflow: 'hidden' }}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${sheetOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={()=>setSheetOpen(false)}
        />
        {/* Centered Panel */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div
            className={`bg-gray-900 border border-white/10 rounded-2xl shadow-2xl w-[95%] max-w-2xl max-h-[85vh] transition-all duration-400 ${sheetOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-6 scale-95'}`}
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="p-5 h-full flex flex-col overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <div className="text-white font-semibold text-lg">Create Work Order</div>
                <button className="text-gray-400 hover:text-white" onClick={()=>setSheetOpen(false)}>✕</button>
              </div>
              <div className="text-xs text-gray-400 mb-1">Transformer</div>
              <div className="text-sm text-white mb-3">{selectedTransformer?.transformer_name}</div>
              <div className="text-xs text-gray-400 mb-1">Action</div>
              <div className="text-sm text-white mb-4 break-words">{sheetTitle}</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Assignee</label>
                  <select className="w-full bg-gray-800 border border-white/10 rounded px-3 py-2 text-sm text-white" value={sheetAssignee} onChange={(e)=>setSheetAssignee(e.target.value)}>
                    {assigneesAll.map(a=> <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Priority</label>
                  <select className="w-full bg-gray-800 border border-white/10 rounded px-3 py-2 text-sm text-white" value={sheetPriority} onChange={(e)=>setSheetPriority(e.target.value as WorkOrderPriority)}>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-end gap-2">
                <button className="px-4 py-2 rounded bg-white/10 border border-white/10 text-gray-300 hover:bg-white/15" onClick={()=>setSheetOpen(false)}>Cancel</button>
                <button
                  className="px-4 py-2 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25"
                  onClick={()=>{
                    if(!selectedTransformer) return;
                    const now = Date.now();
                    const hours = selectedTransformer.risk_score>=0.75?24:selectedTransformer.risk_score>=0.5?72:168;
                    const due = now + hours*3600*1000;
                    const raw = localStorage.getItem('egx_work_orders_v1');
                    const map = raw ? JSON.parse(raw) : {};
                    const list: WorkOrder[] = map[selectedTransformer.asset_id] || [];
                    const wo: WorkOrder = {
                      id: `${selectedTransformer.asset_id}-${now}`,
                      asset_id: selectedTransformer.asset_id,
                      transformer_name: selectedTransformer.transformer_name || selectedTransformer.asset_id,
                      title: sheetTitle,
                      priority: sheetPriority,
                      assignee: sheetAssignee,
                      status: 'Open',
                      created_at: now,
                      due_at: due,
                      audit: [{ ts: now, message: `Created with priority ${sheetPriority}, assigned to ${sheetAssignee}` }]
                    };
                    const next = [...list, wo];
                    map[selectedTransformer.asset_id] = next;
                    localStorage.setItem('egx_work_orders_v1', JSON.stringify(map));
                    setSheetOpen(false);
                  }}
                >Create</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getSuggestedActions(p: TransformerPoint): string[] {
  const actions: string[] = [];
  const risk = p.risk_score;
  const capacity = p.capacity_mva || 0;
  const zone = (p.grid_zone || '').toLowerCase();

  if (risk >= 0.75) {
    actions.push('Dispatch urgent maintenance crew for inspection within 24 hours.');
    actions.push('Reduce load by 10–20% by rerouting through adjacent feeders.');
    actions.push('Increase monitoring cadence: thermal imaging and partial discharge tests.');
  } else if (risk >= 0.5) {
    actions.push('Schedule preventive maintenance in the next 3–5 days.');
    actions.push('Balance load to maintain under 70% of rated capacity during peak hours.');
  } else {
    actions.push('Continue routine monitoring; verify ventilation and cooling.');
  }

  if (capacity >= 30) actions.push('Stage mobile transformer readiness for contingency.');
  if (zone.includes('coast') || zone.includes('east')) actions.push('Inspect for salt-mist corrosion; clean bushings and connectors.');
  if (zone.includes('industrial')) actions.push('Check harmonic distortion; consider installing filters if THD > 5%.');

  return actions;
}

// Subcomponent to manage actions -> work orders
function ActionsWithWorkOrders({ transformer, onOpenCreate }: { transformer: TransformerPoint, onOpenCreate: (title: string)=>void }) {
  const assignees = ['A. Singh', 'R. Kumar', 'S. Rao', 'J. Patel', 'M. Iyer']
  const [creatingTitle, setCreatingTitle] = useState<string | null>(null)
  const [assignee, setAssignee] = useState<string>(assignees[0])
  const [priority, setPriority] = useState<WorkOrderPriority>('High')
  const [orders, setOrders] = useState<WorkOrder[]>([])

  // load/save per asset
  useEffect(() => {
    try {
      const raw = localStorage.getItem('egx_work_orders_v1')
      const map = raw ? JSON.parse(raw) : {}
      setOrders(map[transformer.asset_id] || [])
    } catch {}
  }, [transformer.asset_id])
  const persist = (next: WorkOrder[]) => {
    setOrders(next)
    try {
      const raw = localStorage.getItem('egx_work_orders_v1')
      const map = raw ? JSON.parse(raw) : {}
      map[transformer.asset_id] = next
      localStorage.setItem('egx_work_orders_v1', JSON.stringify(map))
    } catch {}
  }

  const defaultSlaHours = (risk: number) => (risk >= 0.75 ? 24 : risk >= 0.5 ? 72 : 168)
  const createOrder = (title: string) => {
    const now = Date.now()
    const due = now + defaultSlaHours(transformer.risk_score) * 3600 * 1000
    const wo: WorkOrder = {
      id: `${transformer.asset_id}-${now}`,
      asset_id: transformer.asset_id,
      transformer_name: transformer.transformer_name || transformer.asset_id,
      title,
      priority,
      assignee,
      status: 'Open',
      created_at: now,
      due_at: due,
      audit: [{ ts: now, message: `Created with priority ${priority}, assigned to ${assignee}` }]
    }
    const next = [...(orders || []), wo]
    persist(next)
    setCreatingTitle(null)
  }
  const setStatus = (id: string, status: WorkOrderStatus) => {
    const next = (orders || []).map(o => o.id === id ? { ...o, status, audit: [...o.audit, { ts: Date.now(), message: `Status changed to ${status}` }] } : o)
    persist(next)
  }
  const timeLeft = (due: number) => {
    const ms = due - Date.now(); if (ms <= 0) return 'Past due'
    const h = Math.floor(ms / 3600000); const m = Math.floor((ms % 3600000) / 60000); return `${h}h ${m}m`
  }

  return (
    <div className="mt-3 p-3 bg-white/5 border border-white/10 rounded-lg space-y-2 text-xs text-gray-300">
      {getSuggestedActions(transformer).map((act, idx) => (
        <div key={idx} className="flex items-start gap-2">
          <span className="mt-0.5">•</span>
          <span className="flex-1">{act}</span>
          <button className="ml-2 px-2 py-1 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15"
            onClick={() => { createOrder(act); /* also open sheet prefilled for further edits if needed */ onOpenCreate(act); }}>Create</button>
        </div>
      ))}

      {/* Inline creation removed; handled by sheet */}

      <div className="mt-4">
        <div className="text-xs text-gray-400 mb-2">Work Orders</div>
        {(orders || []).length === 0 ? (
          <div className="text-xs text-gray-500">No work orders yet.</div>
        ) : (
          <div className="space-y-2 max-h-40 overflow-auto pr-1">
            {orders.map(wo => (
              <div key={wo.id} className="p-2 rounded border border-white/10 bg-white/5">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-white font-medium truncate">{wo.title}</div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    wo.status==='Open' ? 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30' :
                    wo.status==='In Progress' ? 'bg-blue-500/15 text-blue-300 border-blue-500/30' :
                    'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'}`}>{wo.status}</span>
                </div>
                <div className="text-[11px] text-gray-400 mt-1 flex justify-between">
                  <span>👤 {wo.assignee}</span>
                  <span>⏳ {timeLeft(wo.due_at)}</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[11px]">
                  <label className="text-gray-400">Update status:</label>
                  <select className="bg-gray-800 border border-white/10 rounded px-2 py-1" value={wo.status} onChange={(e)=>setStatus(wo.id, e.target.value as WorkOrderStatus)}>
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Closed</option>
                  </select>
                </div>
                <details className="mt-2 text-[11px] text-gray-400">
                  <summary className="cursor-pointer select-none">Audit</summary>
                  <ul className="mt-1 space-y-1">
                    {wo.audit.map((a, i)=> (
                      <li key={i}>• {new Date(a.ts).toLocaleString()} — {a.message}</li>
                    ))}
                  </ul>
                </details>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


