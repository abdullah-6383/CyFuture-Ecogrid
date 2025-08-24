"use client";

import { useEffect, useRef, useState } from "react";

type FormErrors = {
	accountNumber?: string;
	phoneNumber?: string;
};

type UserPayment = {
	id: string;
	amountInInr: number;
	dateIso: string;
	mode: "UPI" | "Card" | "NetBanking" | "Wallet";
};

type UserBill = {
	amountDueInInr: number;
	dueDateIso: string;
	status: "Due" | "Paid";
};

type DailyUsage = { dateIso: string; kwh: number };
type UsagePoint = { tIso: string; todayKwh: number };

type UserDashboardData = {
	meterId: string;
	currentReadingKwh: number;
	lastUpdatedIso: string;
	todayConsumptionKwh: number;
	monthToDateConsumptionKwh: number;
	tariffPlan: string;
	bill: UserBill;
	recentPayments: UserPayment[];
	last7DaysUsage: DailyUsage[];
	// Instantaneous electrical parameters
	phases: {
		R: { voltageV: number; currentA: number };
		Y: { voltageV: number; currentA: number };
		B: { voltageV: number; currentA: number };
	};
	power: {
		pf: number;
		activeKw: number;
		reactiveKvar: number;
		apparentKva: number;
		frequencyHz: number;
	};
	// Event & status
	status: {
		supplyOn: boolean;
		lastOutageIso?: string;
		lastRestoreIso?: string;
		tamper: {
			coverOpen: boolean;
			reverseCurrent: boolean;
			magnetic: boolean;
			neutralDisturbance: boolean;
			lowVoltage: boolean;
			overVoltage: boolean;
			phaseFailure: boolean;
			imbalance: boolean;
		};
	};
	// Billing & tariff details
	billingDetails: {
		presentPeriodKwh: number;
		previousPeriodKwh: number;
		tod: { offPeakKwh: number; normalKwh: number; peakKwh: number; superPeakKwh: number };
		demandKw: number;
		demandKva: number;
		prepaidBalanceInInr?: number;
	};
	// Communications
	communications: {
		signalStrength: number; // 0-100
		lastTransmissionIso: string;
		hesConnected: boolean;
	};
};

type NotificationItem = {
    id: string;
    type: "alert" | "info" | "maintenance" | "incentive";
    title: string;
    message: string;
    dateIso: string;
    read: boolean;
};

type GrievanceItem = {
    id: string;
    category: "Billing" | "Supply" | "Meter" | "Other";
    message: string;
    status: "Open" | "Acknowledged" | "Resolved";
    dateIso: string;
    reply?: string;
};

type RushHourWindow = {
    startIso: string;
    endIso: string;
};

type RushCredits = {
    totalInr: number;
    claimedSessionIds: string[]; // to avoid double-claim
};
type RushSummary = {
    sessionId: string;
    startIso: string;
    endIso: string;
    baselineKwh: number;
    actualKwh: number;
    reductionKwh: number;
    awardInr: number;
    dateIso: string;
};

export default function UserDemo() {
	const [accountNumber, setAccountNumber] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [errors, setErrors] = useState<FormErrors>({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [dashboardData, setDashboardData] = useState<UserDashboardData | null>(null);
	const [profileOpen, setProfileOpen] = useState(false);
	const [recentlyUpdated, setRecentlyUpdated] = useState(false);
	const [isBlinking, setIsBlinking] = useState(false);
    const [activePanelTab, setActivePanelTab] = useState<"notifications" | "grievances">("notifications");
    const [notifications, setNotifications] = useState<NotificationItem[]>([]);
    const [grievances, setGrievances] = useState<GrievanceItem[]>([]);
    const [newGrievanceCategory, setNewGrievanceCategory] = useState<GrievanceItem["category"]>("Supply");
    const [newGrievanceMessage, setNewGrievanceMessage] = useState("");
    const [rush, setRush] = useState<RushHourWindow | null>(null);
    const [showRushPanel, setShowRushPanel] = useState(false);
    const [credits, setCredits] = useState<RushCredits>({ totalInr: 0, claimedSessionIds: [] });
    const [lastRush, setLastRush] = useState<RushSummary | null>(null);
	    const [pastRush, setPastRush] = useState<RushSummary[]>([]);
    const [showLastRushModal, setShowLastRushModal] = useState(false);
    const [showCreditsModal, setShowCreditsModal] = useState(false);
    const profileRef = useRef<HTMLDivElement | null>(null);
    
    type RushParticipation = {
        sessionId: string;
        startIso: string;
        endIso: string;
        startTodayKwh: number;
        baselineKwhPerHour: number;
        awarded: boolean;
    };

	useEffect(() => {
		try {
			const storedLoggedIn = localStorage.getItem("userDemoLoggedIn");
			const storedAccount = localStorage.getItem("userDemoAccount");
			const storedPhone = localStorage.getItem("userDemoPhone");
			if (storedLoggedIn === "true") {
				setIsLoggedIn(true);
				if (storedAccount) setAccountNumber(storedAccount);
				if (storedPhone) setPhoneNumber(storedPhone);
				const raw = localStorage.getItem("userDemoData");
				if (raw) {
					try {
						const parsed = JSON.parse(raw);
						if (needsUpgrade(parsed)) {
							const regenerated = generateDemoData(storedAccount || accountNumber);
							localStorage.setItem("userDemoData", JSON.stringify(regenerated));
							setDashboardData(regenerated);
						} else {
							setDashboardData(parsed);
						}
					} catch {
						const regenerated = generateDemoData(storedAccount || accountNumber);
						localStorage.setItem("userDemoData", JSON.stringify(regenerated));
						setDashboardData(regenerated);
					}
				}
			}
		} catch {}
	}, []);

	useEffect(() => {
		if (!isLoggedIn) return;
		// Initialize demo data if not present
		const existing = localStorage.getItem("userDemoData");
		if (!existing) {
			const generated = generateDemoData(accountNumber);
			localStorage.setItem("userDemoData", JSON.stringify(generated));
			setDashboardData(generated);
		} else if (!dashboardData) {
			try {
				const parsed = JSON.parse(existing);
				if (needsUpgrade(parsed)) {
					const regenerated = generateDemoData(accountNumber);
					localStorage.setItem("userDemoData", JSON.stringify(regenerated));
					setDashboardData(regenerated);
				} else {
					setDashboardData(parsed);
				}
			} catch {
				const regenerated = generateDemoData(accountNumber);
				localStorage.setItem("userDemoData", JSON.stringify(regenerated));
				setDashboardData(regenerated);
			}
		}
	}, [isLoggedIn, accountNumber, dashboardData]);

    // Load notifications and grievances
    useEffect(() => {
        if (!isLoggedIn) return;
        try {
            const rawN = localStorage.getItem("userDemoNotifications");
            const rawG = localStorage.getItem("userDemoGrievances");
            const rawR = localStorage.getItem("userDemoRush");
            const rawC = localStorage.getItem("userDemoCredits");
            const rawS = localStorage.getItem("userDemoLastRushSummary");
            const rawList = localStorage.getItem("userDemoPastRushList");
            if (rawN) {
                setNotifications(JSON.parse(rawN));
            } else {
                const samples: NotificationItem[] = [
                    { id: "n1", type: "maintenance", title: "Planned maintenance", message: "Brief outage tomorrow 10:00–10:20 AM for feeder service.", dateIso: new Date(Date.now() - 6 * 3600000).toISOString(), read: false },
                    { id: "n2", type: "incentive", title: "Grid Rush Hour", message: "Earn bill credits by reducing usage 6–7 PM today.", dateIso: new Date(Date.now() - 3 * 3600000).toISOString(), read: false },
                    { id: "n3", type: "alert", title: "Weather advisory", message: "High winds expected in your area. Crews on standby.", dateIso: new Date(Date.now() - 1 * 3600000).toISOString(), read: false },
                ];
                setNotifications(samples);
                localStorage.setItem("userDemoNotifications", JSON.stringify(samples));
            }
            if (rawG) {
                setGrievances(JSON.parse(rawG));
            }
            if (rawR) {
                setRush(JSON.parse(rawR));
            } else {
                // Seed a rush window for demo: next full hour for 60 minutes
                const now = new Date();
                const start = new Date(now);
                start.setMinutes(now.getMinutes() < 30 ? 30 : 0, 0, 0);
                if (now.getMinutes() >= 30) start.setHours(now.getHours() + 1);
                const end = new Date(start);
                end.setMinutes(start.getMinutes() + 60);
                const window: RushHourWindow = { startIso: start.toISOString(), endIso: end.toISOString() };
                localStorage.setItem("userDemoRush", JSON.stringify(window));
                setRush(window);
            }
            if (rawC) {
                setCredits(JSON.parse(rawC));
            }
            if (rawS) {
                setLastRush(JSON.parse(rawS));
            }
            if (rawList) {
                setPastRush(JSON.parse(rawList));
            } else {
                // Seed two dummy past events for demo
                const demoList: RushSummary[] = [
                    { sessionId: "demo-1", startIso: new Date(Date.now() - 48*3600000).toISOString(), endIso: new Date(Date.now() - 47*3600000).toISOString(), baselineKwh: 2.2, actualKwh: 1.6, reductionKwh: 0.6, awardInr: 3, dateIso: new Date(Date.now() - 47*3600000).toISOString() },
                    { sessionId: "demo-2", startIso: new Date(Date.now() - 24*3600000).toISOString(), endIso: new Date(Date.now() - 23*3600000).toISOString(), baselineKwh: 1.9, actualKwh: 1.4, reductionKwh: 0.5, awardInr: 3, dateIso: new Date(Date.now() - 23*3600000).toISOString() },
                    { sessionId: "demo-3", startIso: new Date(Date.now() - 7*24*3600000).toISOString(), endIso: new Date(Date.now() - 7*24*3600000 + 3600000).toISOString(), baselineKwh: 2.3, actualKwh: 1.6, reductionKwh: 0.7, awardInr: 4, dateIso: new Date(Date.now() - 7*24*3600000 + 3600000).toISOString() },
                ];
                setPastRush(demoList);
                localStorage.setItem("userDemoPastRushList", JSON.stringify(demoList));
            }
        } catch {}
    }, [isLoggedIn]);

    // Close profile dropdown on outside click or Escape
    useEffect(() => {
        function handleDocClick(e: MouseEvent) {
            if (!profileOpen) return;
            const target = e.target as Node;
            if (profileRef.current && !profileRef.current.contains(target)) {
                setProfileOpen(false);
            }
        }
        function handleEsc(e: KeyboardEvent) {
            if (e.key === "Escape") setProfileOpen(false);
        }
        document.addEventListener("mousedown", handleDocClick);
        document.addEventListener("keydown", handleEsc);
        return () => {
            document.removeEventListener("mousedown", handleDocClick);
            document.removeEventListener("keydown", handleEsc);
        };
    }, [profileOpen, isLoggedIn]);

	// Simulate live meter updates every 5 seconds (aligned to ~400 kWh/month ≈ 13.3 kWh/day)
	useEffect(() => {
		if (!isLoggedIn || !dashboardData) return;
		const interval = setInterval(() => {
			setDashboardData((prev) => {
				if (!prev) return prev;
				// Average energy over 5 seconds for ~13.3 kWh/day ≈ 0.00077 kWh
				const increment = Number((0.0006 + Math.random() * 0.0006).toFixed(4));
				const next: UserDashboardData = {
					...prev,
					currentReadingKwh: prev.currentReadingKwh + increment,
					todayConsumptionKwh: prev.todayConsumptionKwh + increment,
					monthToDateConsumptionKwh: prev.monthToDateConsumptionKwh + increment,
					lastUpdatedIso: new Date().toISOString(),
				};
				try { localStorage.setItem("userDemoData", JSON.stringify(next)); } catch {}
                // Track usage timeseries for last few hours (5s resolution)
                try {
                    const rawU = localStorage.getItem("userDemoUsagePoints");
                    const list: UsagePoint[] = rawU ? JSON.parse(rawU) : [];
                    const nowIso = new Date().toISOString();
                    const updated = [...list, { tIso: nowIso, todayKwh: next.todayConsumptionKwh }].filter(p => Date.now() - new Date(p.tIso).getTime() <= 4 * 3600000); // keep last 4 hours
                    localStorage.setItem("userDemoUsagePoints", JSON.stringify(updated));
                } catch {}
				return next;
			});
			setRecentlyUpdated(true);
			setTimeout(() => setRecentlyUpdated(false), 900);

            // If participating in rush hour, check for credit awarding when window ends
            try {
                const rawP = localStorage.getItem("userDemoRushParticipation");
                if (rawP) {
                    const part: RushParticipation = JSON.parse(rawP);
                    if (!part.awarded) {
                        const now = Date.now();
                        if (now >= new Date(part.endIso).getTime()) {
                            // Calculate reduction
                            // New baseline: average consumption over the 3 hours preceding the window start
                            const avgPrev3 = computeAvgKwhLast3HoursBefore(part.startIso);
                            // Actual consumption during the window
                            const currentToday = (JSON.parse(localStorage.getItem("userDemoData") || "{}").todayConsumptionKwh) || 0;
                            const consumedDuringWindow = Math.max(0, currentToday - part.startTodayKwh);
                            // Reduction = baseline - actual
                            const reduction = Math.max(0, avgPrev3 - consumedDuringWindow);
                            // Credit = 5 INR per kWh
                            const award = Math.round(reduction * 5);
                            const summary: RushSummary = {
                                sessionId: part.sessionId,
                                startIso: part.startIso,
                                endIso: part.endIso,
                                baselineKwh: Number(avgPrev3.toFixed(2)),
                                actualKwh: Number(consumedDuringWindow.toFixed(2)),
                                reductionKwh: Number(reduction.toFixed(2)),
                                awardInr: award,
                                dateIso: new Date().toISOString(),
                            };
                            localStorage.setItem("userDemoLastRushSummary", JSON.stringify(summary));
                            try { setLastRush(summary); } catch {}
                            const existingCredits = JSON.parse(localStorage.getItem("userDemoCredits") || '{"totalInr":0,"claimedSessionIds":[]}');
                            const nextCredits: RushCredits = {
                                totalInr: (existingCredits.totalInr || 0) + award,
                                claimedSessionIds: [...(existingCredits.claimedSessionIds || []), part.sessionId],
                            };
                            localStorage.setItem("userDemoCredits", JSON.stringify(nextCredits));
                            localStorage.setItem("userDemoRushParticipation", JSON.stringify({ ...part, awarded: true }));
                            // Append to past rush list
                            const pastRaw = localStorage.getItem("userDemoPastRushList");
                            const list: RushSummary[] = pastRaw ? JSON.parse(pastRaw) : [];
                            const newList = [summary, ...list].slice(0, 10);
                            localStorage.setItem("userDemoPastRushList", JSON.stringify(newList));
                        }
                    }
                }
            } catch {}
		}, 5000);
		return () => clearInterval(interval);
	}, [isLoggedIn, dashboardData]);

	// Blink every second to indicate live data
	useEffect(() => {
		if (!isLoggedIn) return;
		const id = setInterval(() => {
			setIsBlinking(true);
			setTimeout(() => setIsBlinking(false), 250);
		}, 1000);
		return () => clearInterval(id);
	}, [isLoggedIn]);

	function validate(): FormErrors {
		const nextErrors: FormErrors = {};
		if (!/^\d{10}$/.test(accountNumber)) {
			nextErrors.accountNumber = "Enter a valid 10-digit EB account number.";
		}
		if (!/^\d{10}$/.test(phoneNumber)) {
			nextErrors.phoneNumber = "Enter a valid 10-digit phone number.";
		}
		return nextErrors;
	}

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		const v = validate();
		setErrors(v);
		if (Object.keys(v).length > 0) return;
		setIsSubmitting(true);
		// Simulate a request
		await new Promise((res) => setTimeout(res, 700));
		try {
			localStorage.setItem("userDemoLoggedIn", "true");
			localStorage.setItem("userDemoAccount", accountNumber);
			localStorage.setItem("userDemoPhone", phoneNumber);
			setIsLoggedIn(true);
			// Seed demo data on first login
			if (!localStorage.getItem("userDemoData")) {
				const generated = generateDemoData(accountNumber);
				localStorage.setItem("userDemoData", JSON.stringify(generated));
				setDashboardData(generated);
			}
		} finally {
			setIsSubmitting(false);
		}
	}

	function handleLogout() {
		try {
			localStorage.removeItem("userDemoLoggedIn");
			localStorage.removeItem("userDemoAccount");
			localStorage.removeItem("userDemoPhone");
		} finally {
			setIsLoggedIn(false);
			setAccountNumber("");
			setPhoneNumber("");
			setErrors({});
		}
	}

	return (
		<main className="relative min-h-screen bg-gray-950 text-white">
            {/* Rush Hour Suggestions Modal */}
            {showRushPanel && rush && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60" onClick={() => setShowRushPanel(false)} />
                    <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-white/10 bg-gray-900 p-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-xl font-bold">Grid Rush Hour</h3>
                                <p className="text-sm text-gray-400">{formatDateTime(rush.startIso)} – {formatDateTime(rush.endIso)}</p>
                            </div>
                            <button onClick={() => setShowRushPanel(false)} className="px-2 py-1 rounded-md border border-white/10 hover:bg-white/10">Close</button>
                        </div>
                        <div className="mt-4 space-y-4">
                            <div className="text-sm text-gray-300">Participate to earn credits calculated from your baseline vs. actual usage during this window. No task selection needed.</div>
                            <ol className="list-decimal list-inside text-sm text-gray-300 space-y-1">
                                <li>We compute your baseline from your last 7-day average at this hour.</li>
                                <li>We measure your actual usage during the window.</li>
                                <li>You earn credits for the reduction achieved.</li>
                            </ol>
                            <div className="flex justify-end gap-3">
                                <button onClick={() => setShowRushPanel(false)} className="px-4 py-2 rounded-md border border-white/15 hover:bg-white/10">Cancel</button>
                                <button onClick={() => {
                                    // Record a claim for this rush session
                                    const sessionId = `${rush.startIso}-${rush.endIso}`;
                                    if (!credits.claimedSessionIds.includes(sessionId)) {
                                        // Start participation tracking with baseline snapshot
                                        const baseline = computeBaselineKwhPerHour();
                                        const part: RushParticipation = {
                                            sessionId,
                                            startIso: rush.startIso,
                                            endIso: rush.endIso,
                                            startTodayKwh: dashboardData?.todayConsumptionKwh ?? 0,
                                            baselineKwhPerHour: baseline,
                                            awarded: false,
                                        };
                                        try { localStorage.setItem("userDemoRushParticipation", JSON.stringify(part)); } catch {}
                                    }
                                    setShowRushPanel(false);
                                }} className="px-4 py-2 rounded-md text-gray-900 bg-gradient-to-r from-amber-400 to-orange-400">Commit actions</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Last Rush modal with two dummy entries */}
            {showLastRushModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60" onClick={() => setShowLastRushModal(false)} />
                    <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/10 bg-gray-900 p-6">
                        <div className="flex items-start justify-between">
                            <h3 className="text-xl font-bold">Previous Grid Rush Hour</h3>
                            <button onClick={() => setShowLastRushModal(false)} className="px-2 py-1 rounded-md border border-white/10 hover:bg-white/10">Close</button>
                        </div>
                        <div className="mt-4 space-y-3">
                            {[lastRush, ...pastRush].filter(Boolean).slice(0, 3).map((item, idx) => item && (
                                <div key={idx} className="rounded-xl border border-white/10 bg-gray-900/40 p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="text-sm text-gray-300">{formatDateTime(item.startIso)} – {formatDateTime(item.endIso)}</div>
                                        <div className="text-sm font-semibold text-emerald-400">₹{item.awardInr}</div>
                                    </div>
                                    <div className="mt-1 text-sm">Saved <span className="text-emerald-400 font-semibold">{item.reductionKwh.toFixed(2)} kWh</span> • Credited <span className="text-emerald-400 font-semibold">₹{item.awardInr}</span></div>
                                </div>
                            ))}
                            {(!lastRush && pastRush.length === 0) && <div className="text-sm text-gray-400">No previous events yet.</div>}
                        </div>
                    </div>
                </div>
            )}

            {/* Credits breakdown modal */}
            {showCreditsModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60" onClick={() => setShowCreditsModal(false)} />
                    <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/10 bg-gray-900 p-6">
                        <div className="flex items-start justify-between">
                            <h3 className="text-xl font-bold">Credits history</h3>
                            <button onClick={() => setShowCreditsModal(false)} className="px-2 py-1 rounded-md border border-white/10 hover:bg-white/10">Close</button>
                        </div>
                        <div className="mt-4 space-y-3">
                            {groupCreditsByMonth([lastRush, ...pastRush].filter(Boolean) as RushSummary[]).map((group) => (
                                <div key={group.monthKey} className="rounded-xl border border-white/10 bg-gray-900/40 p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="text-sm font-semibold">{group.monthLabel}</div>
                                        <div className="text-sm text-emerald-400">₹{group.totalInr}</div>
                                    </div>
                                    <div className="mt-2 text-xs text-gray-400">{group.items.length} event(s)</div>
                                </div>
                            ))}
                            {(!lastRush && pastRush.length === 0) && <div className="text-sm text-gray-400">No credits yet.</div>}
                        </div>
                    </div>
                </div>
            )}
			<div className="fixed inset-0 -z-10">
				<div className="absolute inset-0 animated-bg opacity-40" />
				<div className="absolute inset-0 grid-pattern" />
			</div>
			<div className={`mx-auto px-6 ${isLoggedIn ? "max-w-7xl py-10" : "max-w-xl py-24"}`}>
				{!isLoggedIn && (
					<>
						<h1 className="text-4xl font-extrabold mb-3">
							<span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">User Login</span>
						</h1>
						<p className="text-gray-400 mb-10">Enter your EB account number and phone number to continue.</p>
					</>
				)}

				{!isLoggedIn ? (
					<form onSubmit={handleSubmit} noValidate className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
						<div>
							<label htmlFor="accountNumber" className="block text-sm font-medium text-gray-200 mb-2">EB Account Number</label>
							<input
								id="accountNumber"
								type="text"
								inputMode="numeric"
								value={accountNumber}
								onChange={(e) => setAccountNumber(e.target.value.replace(/[^0-9]/g, ""))}
								placeholder="10-digit EB account number"
								className={`w-full rounded-lg bg-gray-900/60 border ${errors.accountNumber ? "border-red-500/50" : "border-white/10"} px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40`}
								aria-invalid={Boolean(errors.accountNumber)}
								aria-describedby={errors.accountNumber ? "accountNumber-error" : undefined}
								required
							/>
							{errors.accountNumber && (
								<p id="accountNumber-error" className="mt-2 text-sm text-red-400">{errors.accountNumber}</p>
							)}
						</div>

						<div>
							<label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-200 mb-2">Phone Number</label>
							<input
								id="phoneNumber"
								type="tel"
								inputMode="tel"
								value={phoneNumber}
								onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ""))}
								placeholder="10-digit mobile number"
								className={`w-full rounded-lg bg-gray-900/60 border ${errors.phoneNumber ? "border-red-500/50" : "border-white/10"} px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40`}
								aria-invalid={Boolean(errors.phoneNumber)}
								aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
								required
							/>
							{errors.phoneNumber && (
								<p id="phoneNumber-error" className="mt-2 text-sm text-red-400">{errors.phoneNumber}</p>
							)}
						</div>

						<button
							type="submit"
							disabled={isSubmitting}
							className="w-full px-6 py-3 rounded-lg font-semibold text-gray-900 bg-gradient-to-r from-cyan-400 to-blue-400 hover:opacity-95 transition-opacity disabled:opacity-60"
						>
							{isSubmitting ? "Signing in..." : "Sign in"}
						</button>
						<div className="text-center text-sm text-gray-400">By continuing, you agree to the demo Terms.</div>
					</form>
				) : (
					<div className="space-y-6">
						{/* Top bar with profile */}
						<div className="flex items-start justify-between gap-4">
							<div>
								<h1 className="text-3xl font-extrabold mb-1"><span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Your EB Dashboard</span></h1>
								<p className="text-gray-400">Account {accountNumber} • {maskPhoneNumber(phoneNumber)}</p>
							</div>
                            <div className="relative flex items-center">
                                {/* Last Rush summary button (left) */}
                                <button onClick={() => setShowLastRushModal(true)} className="mr-3 px-3 py-2 rounded-xl border border-white/10 hover:bg-white/10">
                                    {lastRush ? `Last Rush: -${lastRush.reductionKwh.toFixed(2)} kWh • ₹${lastRush.awardInr}` : "Last Rush"}
                                </button>
                                {/* Total earnings pill */}
                                <button onClick={() => setShowCreditsModal(true)} className="mr-3 px-3 py-2 rounded-xl border border-white/10 bg-white/5 text-sm">
                                    <span className="text-gray-400">Total credits: </span>
                                    <span className="font-semibold text-emerald-300">₹{credits.totalInr}</span>
                                </button>
                                {/* Grid Rush Hour button (always visible for demo) */}
                                <button onClick={() => setShowRushPanel(true)} className="mr-3 px-3 py-2 rounded-xl font-medium text-gray-900 bg-gradient-to-r from-amber-400 to-orange-400 hover:opacity-95">
                                    {rush && isRushActive(rush) ? "Grid Rush Hour available" : "Grid Rush Hour"}
                                </button>
                                <button
									onClick={() => setProfileOpen((v) => !v)}
									className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
									aria-haspopup="menu"
									aria-expanded={profileOpen}
								>
									<div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 grid place-items-center text-gray-900 font-bold">U</div>
									<div className="text-left">
										<div className="text-sm font-semibold">User</div>
										<div className="text-xs text-gray-400">{maskPhoneNumber(phoneNumber)}</div>
									</div>
									<svg className="w-4 h-4 text-gray-400 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
								</button>
                                <div ref={profileRef} className="relative">
                                {profileOpen && (
                                    <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/10 bg-gray-900/90 backdrop-blur-md shadow-xl">
										<div className="px-4 py-3">
											<div className="text-sm font-semibold">Account {accountNumber}</div>
											<div className="text-xs text-gray-400">{maskPhoneNumber(phoneNumber)}</div>
										</div>
										<div className="border-t border-white/10" />
										<button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10">Logout</button>
									</div>
                                )}
                                </div>
							</div>
						</div>

						{/* Metric Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
							<div className="rounded-xl border border-white/10 bg-white/5 p-5">
								<div className="text-sm text-gray-400 mb-2">Current Meter Reading</div>
							<div className={`text-3xl font-extrabold text-cyan-400 transition-opacity ${isBlinking ? "opacity-60" : "opacity-100"} ${recentlyUpdated ? "animate-pulse" : ""}`}>{formatNumber(dashboardData?.currentReadingKwh ?? 0, 2)} kWh</div>
								<div className="text-xs text-gray-500 mt-1">Meter {dashboardData?.meterId} • Updated {relativeTime(dashboardData?.lastUpdatedIso)}</div>
							</div>

							<div className="rounded-xl border border-white/10 bg-white/5 p-5">
								<div className="text-sm text-gray-400 mb-2">Today's Consumption</div>
							<div className="text-3xl font-extrabold text-emerald-400">{formatNumber(dashboardData?.todayConsumptionKwh ?? 0, 2)} kWh</div>
								<div className="text-xs text-gray-500 mt-1">Tariff {dashboardData?.tariffPlan}</div>
							</div>

							<div className="rounded-xl border border-white/10 bg-white/5 p-5">
								<div className="text-sm text-gray-400 mb-2">Month-to-date</div>
							<div className="text-3xl font-extrabold text-blue-400">{formatNumber(dashboardData?.monthToDateConsumptionKwh ?? 0, 1)} kWh</div>
								<div className="text-xs text-gray-500 mt-1">Cycle ends {formatDate(dashboardData?.bill.dueDateIso)}</div>
							</div>

							<div className="rounded-xl border border-white/10 bg-white/5 p-5">
								<div className="text-sm text-gray-400 mb-2">Bill Status</div>
								<div className="text-3xl font-extrabold text-yellow-300">₹{formatCurrency(dashboardData?.bill.amountDueInInr ?? 0)}</div>
								<div className="text-xs text-gray-500 mt-1">{dashboardData?.bill.status} • Due {formatDate(dashboardData?.bill.dueDateIso)}</div>
							</div>
						</div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
							{/* Usage Chart */}
							<div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-6">
								<div className="flex items-center justify-between mb-4">
									<h3 className="text-lg font-bold">Last 7 days usage</h3>
									<div className="text-sm text-gray-400">kWh per day (avg ~13.3)</div>
								</div>
								{renderUsageChart(dashboardData?.last7DaysUsage ?? [])}
							</div>

                            {/* Instantaneous Electrical Parameters */}
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
								<h3 className="text-lg font-bold mb-4">Instantaneous parameters</h3>
								<div className="grid grid-cols-2 gap-4 text-sm">
									<div className="rounded-lg bg-gray-900/40 p-4 border border-white/10">
										<div className="text-gray-400 mb-1">Voltage (R/Y/B)</div>
										<div className="font-semibold">{dashboardData?.phases.R.voltageV}V / {dashboardData?.phases.Y.voltageV}V / {dashboardData?.phases.B.voltageV}V</div>
									</div>
									<div className="rounded-lg bg-gray-900/40 p-4 border border-white/10">
										<div className="text-gray-400 mb-1">Current (R/Y/B)</div>
										<div className="font-semibold">{dashboardData?.phases.R.currentA}A / {dashboardData?.phases.Y.currentA}A / {dashboardData?.phases.B.currentA}A</div>
									</div>
									<div className="rounded-lg bg-gray-900/40 p-4 border border-white/10">
										<div className="text-gray-400 mb-1">Power factor</div>
										<div className="font-semibold">{dashboardData?.power.pf.toFixed(2)}</div>
									</div>
									<div className="rounded-lg bg-gray-900/40 p-4 border border-white/10">
										<div className="text-gray-400 mb-1">Active/Reactive/Apparent</div>
										<div className="font-semibold">{dashboardData?.power.activeKw} kW • {dashboardData?.power.reactiveKvar} kVAR • {dashboardData?.power.apparentKva} kVA</div>
									</div>
									<div className="rounded-lg bg-gray-900/40 p-4 border border-white/10">
										<div className="text-gray-400 mb-1">Frequency</div>
										<div className="font-semibold">{dashboardData?.power.frequencyHz.toFixed(2)} Hz</div>
									</div>
								</div>
							</div>

                            {/* Notifications & Grievances Panel */}
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 lg:col-span-2">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold">Inbox</h3>
                                    <div className="inline-flex rounded-lg border border-white/10 bg-gray-900/40 p-1">
                                        <button onClick={() => setActivePanelTab("notifications")} className={`px-3 py-1.5 text-sm rounded-md ${activePanelTab === "notifications" ? "bg-white/10" : "hover:bg-white/5"}`}>Notifications</button>
                                        <button onClick={() => setActivePanelTab("grievances")} className={`px-3 py-1.5 text-sm rounded-md ${activePanelTab === "grievances" ? "bg-white/10" : "hover:bg-white/5"}`}>Grievances</button>
                                    </div>
                                </div>

                                {activePanelTab === "notifications" ? (
                                    <div className="space-y-3">
                                        {(notifications ?? []).map((n) => (
                                            <div key={n.id} className={`rounded-xl border px-4 py-3 flex items-start justify-between ${n.read ? "border-white/10 bg-gray-900/30" : "border-emerald-500/30 bg-emerald-500/5"}`}>
                                                <div>
                                                    <div className="text-sm font-semibold">
                                                        {n.title}
                                                        <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-gray-300 align-middle">{n.type}</span>
                                                    </div>
                                                    <div className="text-sm text-gray-300">{n.message}</div>
                                                    <div className="text-xs text-gray-500 mt-1">{relativeTime(n.dateIso)}</div>
                                                </div>
                                                {!n.read && (
                                                    <button onClick={() => {
                                                        const next = (notifications ?? []).map((x) => x.id === n.id ? { ...x, read: true } : x);
                                                        setNotifications(next);
                                                        try { localStorage.setItem("userDemoNotifications", JSON.stringify(next)); } catch {}
                                                    }} className="text-xs text-emerald-300 hover:underline">Mark read</button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <form onSubmit={(e) => {
                                            e.preventDefault();
                                            if (!newGrievanceMessage.trim()) return;
                                            const item: GrievanceItem = {
                                                id: `g-${Date.now()}`,
                                                category: newGrievanceCategory,
                                                message: newGrievanceMessage.trim(),
                                                status: "Open",
                                                dateIso: new Date().toISOString(),
                                            };
                                            const next = [item, ...(grievances ?? [])];
                                            setGrievances(next);
                                            setNewGrievanceMessage("");
                                            try { localStorage.setItem("userDemoGrievances", JSON.stringify(next)); } catch {}
                                        }} className="rounded-xl border border-white/10 bg-gray-900/40 p-4">
                                            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                                                <div className="md:col-span-1">
                                                    <label className="text-xs text-gray-400 mb-1 block">Category</label>
                                                    <select value={newGrievanceCategory} onChange={(e) => setNewGrievanceCategory(e.target.value as GrievanceItem["category"])} className="w-full rounded-md bg-gray-900/70 border border-white/10 px-3 py-2 text-sm">
                                                        <option>Billing</option>
                                                        <option>Supply</option>
                                                        <option>Meter</option>
                                                        <option>Other</option>
                                                    </select>
                                                </div>
                                                <div className="md:col-span-3">
                                                    <label className="text-xs text-gray-400 mb-1 block">Your message</label>
                                                    <textarea value={newGrievanceMessage} onChange={(e) => setNewGrievanceMessage(e.target.value)} rows={3} placeholder="Describe your issue..." className="w-full rounded-md bg-gray-900/70 border border-white/10 px-3 py-2 text-sm" />
                                                </div>
                                            </div>
                                            <div className="mt-3 flex justify-end">
                                                <button type="submit" className="px-4 py-2 rounded-md text-gray-900 bg-gradient-to-r from-emerald-400 to-cyan-400">Submit</button>
                                            </div>
                                        </form>

                                        <div className="space-y-3">
                                            {(grievances ?? []).map((g) => (
                                                <div key={g.id} className="rounded-xl border border-white/10 bg-gray-900/40 p-4">
                                                    <div className="flex items-center justify-between">
                                                        <div className="text-sm font-semibold">{g.category}</div>
                                                        <div className={`text-xs px-2 py-1 rounded ${g.status === "Resolved" ? "bg-emerald-500/20 text-emerald-300" : g.status === "Acknowledged" ? "bg-yellow-500/20 text-yellow-300" : "bg-white/10 text-gray-300"}`}>{g.status}</div>
                                                    </div>
                                                    <div className="text-sm text-gray-300 mt-1">{g.message}</div>
                                                    <div className="text-xs text-gray-500 mt-1">{formatDate(g.dateIso)}</div>
                                                    {g.reply && <div className="mt-2 text-xs text-emerald-300">Reply: {g.reply}</div>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Recent Payments */}
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                <h3 className="text-lg font-bold mb-3">Recent payments</h3>
								<div className="space-y-3">
									{(dashboardData?.recentPayments ?? []).map((p) => (
										<div key={p.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-gray-900/40 px-4 py-3">
											<div>
												<div className="font-semibold">₹{formatCurrency(p.amountInInr)}</div>
												<div className="text-xs text-gray-400">{formatDate(p.dateIso)} • {p.mode}</div>
											</div>
											<div className="text-emerald-400 text-sm font-medium">Paid</div>
										</div>
									))}
								</div>
								<div className="mt-4 flex gap-3">
								<button className="px-4 py-2 rounded-lg font-medium text-gray-900 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:opacity-95">Pay bill</button>
									<button className="px-4 py-2 rounded-lg font-medium border border-white/15 hover:bg-white/10">View bills</button>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		</main>
	);
}

function maskPhoneNumber(value: string): string {
	if (!/^\d{10}$/.test(value)) return value;
	return `${value.slice(0, 3)}-${value.slice(3, 6)}-${value.slice(6)}`;
}

function formatNumber(value: number, fractionDigits = 0): string {
    return value.toLocaleString(undefined, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits });
}

function formatCurrency(value: number): string {
	return value.toLocaleString("en-IN");
}

function formatDate(iso?: string): string {
	if (!iso) return "-";
	const date = new Date(iso);
	return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

function relativeTime(iso?: string): string {
	if (!iso) return "-";
	const deltaMs = Date.now() - new Date(iso).getTime();
	const minutes = Math.floor(deltaMs / 60000);
	if (minutes < 1) return "just now";
	if (minutes < 60) return `${minutes}m ago`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `${hours}h ago`;
	const days = Math.floor(hours / 24);
	return `${days}d ago`;
}

function formatDateTime(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleString(undefined, { month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}
function renderTamper(label: string, active?: boolean) {
    return (
        <div className={`rounded-md border px-3 py-2 ${active ? "border-red-500/40 bg-red-500/10 text-red-200" : "border-white/10 bg-gray-900/40 text-gray-300"}`}>
            {label}
        </div>
    );
}

function renderUsageChart(entries: DailyUsage[]) {
    if (!entries || entries.length === 0) {
        return <div className="text-gray-400">No data</div>;
    }
    const max = Math.max(1, ...entries.map((e) => e.kwh));
    return (
        <div className="relative h-56">
            <div className="absolute inset-0 flex items-end gap-4 px-1">
                {entries.map((e) => {
                    const heightPercent = Math.max(6, Math.round((e.kwh / max) * 100));
                    const dayLabel = new Date(e.dateIso).toLocaleDateString(undefined, { weekday: "short" });
                    return (
                        <div key={e.dateIso} className="flex-1 h-full flex flex-col justify-end items-center">
                            <div className="relative w-full rounded-md bg-gradient-to-t from-emerald-500 to-cyan-400" style={{ height: `${heightPercent}%` }} aria-label={`${e.kwh} kilowatt hours`}>
                                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-gray-300 select-none">{e.kwh} kWh</span>
                            </div>
                            <div className="mt-2 text-xs text-gray-400 select-none">{dayLabel}</div>
                        </div>
                    );
                })}
            </div>
            {/* Gridlines */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-6">
                <div className="w-full border-t border-white/10" />
                <div className="w-full border-t border-white/10" />
                <div className="w-full border-t border-white/10" />
                <div className="w-full border-t border-white/20" />
            </div>
        </div>
    );
}

function needsUpgrade(data: any): boolean {
    // If any of the newer sections are missing, the saved data is from an older schema
    if (!data) return true;
    const schemaOk = data.phases && data.power && data.status && data.billingDetails && data.communications;
    const tooLargeReading = typeof data.currentReadingKwh === "number" && data.currentReadingKwh > 10000; // migrate to ~7k scale
    return !(schemaOk) || tooLargeReading;
}

function markNotificationRead(id: string) {
    try {
        const raw = localStorage.getItem("userDemoNotifications");
        const list: NotificationItem[] = raw ? JSON.parse(raw) : [];
        const updated = list.map((n) => (n.id === id ? { ...n, read: true } : n));
        localStorage.setItem("userDemoNotifications", JSON.stringify(updated));
    } catch {}
}

function isRushActive(window: RushHourWindow): boolean {
    const now = Date.now();
    return now >= new Date(window.startIso).getTime() && now <= new Date(window.endIso).getTime();
}

function computeBaselineKwhPerHour(): number {
    // Legacy function kept for compatibility (unused in new method)
    return 1.0;
}

function computeAvgKwhLast3HoursBefore(startIso: string): number {
    try {
        const rawU = localStorage.getItem("userDemoUsagePoints");
        const points: UsagePoint[] = rawU ? JSON.parse(rawU) : [];
        const startMs = new Date(startIso).getTime();
        const fromMs = startMs - 3 * 3600000;
        const windowPoints = points.filter(p => {
            const t = new Date(p.tIso).getTime();
            return t >= fromMs && t <= startMs;
        });
        if (windowPoints.length < 2) {
            // Fallback if insufficient data: approximate from last7Days avg/24*3
            const raw = localStorage.getItem("userDemoData");
            const data = raw ? (JSON.parse(raw) as UserDashboardData) : null;
            const last7 = data?.last7DaysUsage || [];
            const avgPerDay = last7.length ? last7.reduce((s, d) => s + d.kwh, 0) / last7.length : 12;
            return Number(((avgPerDay / 24) * 3).toFixed(2));
        }
        // Compute delta todayKwh over the range
        const sorted = windowPoints.sort((a,b) => new Date(a.tIso).getTime() - new Date(b.tIso).getTime());
        const delta = Math.max(0, sorted[sorted.length - 1].todayKwh - sorted[0].todayKwh);
        return Number(delta.toFixed(2));
    } catch {
        return 3.0; // fallback ~3 kWh
    }
}

function renderRushOptions(selected: string[], setSelected: (next: string[]) => void) {
    const options = [
        { id: "ac", label: "Raise AC setpoint to 26–27°C (living room)", credit: 4 },
        { id: "geyser", label: "Turn off water heater for 1 hour", credit: 6 },
        { id: "laundry", label: "Delay washing machine/dryer", credit: 3 },
        { id: "lighting", label: "Switch off non-essential lights", credit: 2 },
        { id: "solar", label: "Shift to solar/battery for 30–60 mins", credit: 8 },
    ];
    return (
        <div className="space-y-2">
            {options.map((opt) => {
                const active = selected.includes(opt.id);
                return (
                    <button key={opt.id} onClick={() => {
                        const next = active ? selected.filter((x) => x !== opt.id) : [...selected, opt.id];
                        setSelected(next);
                    }} className={`w-full flex items-center justify-between px-4 py-2 rounded-lg border ${active ? "border-emerald-400 bg-emerald-500/10" : "border-white/10 bg-gray-900/40"}`}>
                        <span className="text-sm text-gray-200">{opt.label}</span>
                        <span className="text-sm font-semibold text-emerald-400">₹{opt.credit}</span>
                    </button>
                );
            })}
        </div>
    );
}

function estimateCredits(selected: string[]): number {
    const creditsMap: Record<string, number> = {
        ac: 4,
        geyser: 6,
        laundry: 3,
        lighting: 2,
        solar: 8,
    };
    return selected.reduce((sum, id) => sum + (creditsMap[id] || 0), 0);
}

function groupCreditsByMonth(items: RushSummary[]): { monthKey: string; monthLabel: string; totalInr: number; items: RushSummary[] }[] {
    const map: Record<string, { monthKey: string; monthLabel: string; totalInr: number; items: RushSummary[] }> = {};
    for (const it of items) {
        const d = new Date(it.dateIso || it.endIso);
        const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const monthLabel = d.toLocaleDateString(undefined, { year: "numeric", month: "long" });
        if (!map[monthKey]) map[monthKey] = { monthKey, monthLabel, totalInr: 0, items: [] };
        map[monthKey].totalInr += it.awardInr;
        map[monthKey].items.push(it);
    }
    return Object.values(map).sort((a, b) => (a.monthKey < b.monthKey ? 1 : -1));
}

function generateDemoData(accountNumber: string): UserDashboardData {
	const now = new Date();
    // Target ~400 kWh/month => ~13.3 kWh/day; model last 7 days around that average with some variance
    const last7Days: DailyUsage[] = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date(now);
        d.setDate(now.getDate() - (6 - i));
        const base = 13.3;
        const variance = (Math.random() - 0.5) * 6; // ±3 kWh
        const kwh = Math.max(4, Math.round((base + variance) * 10) / 10);
        return { dateIso: d.toISOString(), kwh };
    });
    const todayKwh = last7Days[6].kwh;
    // Month-to-date: scale around 13.3 kWh/day * current day of month
    const dayOfMonth = now.getDate();
    const avgPerDay = 13.3;
    const monthKwh = Math.round(avgPerDay * dayOfMonth + Math.random() * 15);
	const dueInDays = 10 + Math.floor(Math.random() * 10);
	const dueDate = new Date(now);
	dueDate.setDate(now.getDate() + dueInDays);
	return {
		meterId: `SM-${accountNumber.slice(-4)}-${Math.floor(1000 + Math.random() * 9000)}`,
        currentReadingKwh: 7100 + Math.round(Math.random() * 250) + monthKwh,
		lastUpdatedIso: now.toISOString(),
		todayConsumptionKwh: todayKwh,
		monthToDateConsumptionKwh: monthKwh,
		tariffPlan: "LT Domestic",
		bill: {
			amountDueInInr: 850 + Math.round(Math.random() * 650),
			dueDateIso: dueDate.toISOString(),
			status: "Due",
		},
		recentPayments: [
			{ id: "pmt-1", amountInInr: 1240, dateIso: new Date(now.getTime() - 36 * 86400000).toISOString(), mode: "UPI" },
			{ id: "pmt-2", amountInInr: 980, dateIso: new Date(now.getTime() - 67 * 86400000).toISOString(), mode: "Card" },
			{ id: "pmt-3", amountInInr: 1120, dateIso: new Date(now.getTime() - 98 * 86400000).toISOString(), mode: "NetBanking" },
		],
		last7DaysUsage: last7Days,
        phases: {
            R: { voltageV: 231 + Math.round(Math.random() * 6), currentA: Math.round(3 + Math.random() * 4) },
            Y: { voltageV: 229 + Math.round(Math.random() * 8), currentA: Math.round(2 + Math.random() * 5) },
            B: { voltageV: 232 + Math.round(Math.random() * 5), currentA: Math.round(2 + Math.random() * 5) },
        },
        power: {
            pf: Number((0.92 + Math.random() * 0.06).toFixed(2)),
            activeKw: Number((0.8 + Math.random() * 1.6).toFixed(2)),
            reactiveKvar: Number((0.1 + Math.random() * 0.4).toFixed(2)),
            apparentKva: Number((1.0 + Math.random() * 2.0).toFixed(2)),
            frequencyHz: Number((49.8 + Math.random() * 0.6).toFixed(2)),
        },
        status: {
            supplyOn: true,
            lastOutageIso: new Date(now.getTime() - 5 * 86400000).toISOString(),
            lastRestoreIso: new Date(now.getTime() - 5 * 86400000 + 2 * 3600000).toISOString(),
            tamper: {
                coverOpen: false,
                reverseCurrent: false,
                magnetic: false,
                neutralDisturbance: false,
                lowVoltage: false,
                overVoltage: false,
                phaseFailure: false,
                imbalance: false,
            },
        },
        billingDetails: {
            presentPeriodKwh: Math.round(avgPerDay * dayOfMonth + Math.random() * 10),
            previousPeriodKwh: Math.round(avgPerDay * 30 + Math.random() * 20),
            tod: {
                offPeakKwh: Math.round(0.35 * monthKwh),
                normalKwh: Math.round(0.4 * monthKwh),
                peakKwh: Math.round(0.2 * monthKwh),
                superPeakKwh: Math.round(0.05 * monthKwh),
            },
            demandKw: Number((1.5 + Math.random() * 1.0).toFixed(2)),
            demandKva: Number((1.8 + Math.random() * 1.2).toFixed(2)),
            prepaidBalanceInInr: undefined,
        },
        communications: {
            signalStrength: 60 + Math.round(Math.random() * 35),
            lastTransmissionIso: now.toISOString(),
            hesConnected: true,
        },
	};
}

