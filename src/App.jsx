import { useState, useEffect, useRef, useCallback } from 'react';
import Home from './pages/Home/Home';
import { services as fallbackServices } from './data/services';
import { useKioskSocket } from './hooks/useKioskSocket';
import { PAUSE_FRAME, STOP_FRAME, buildControllerFrame } from './utils/controllerUtils';
import './style.scss';

export default function App() {
  const [services, setServices] = useState(fallbackServices);
  const [balance, setBalance] = useState(0);
  const [activeService, setActiveService] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasNfc, setHasNfc] = useState(false);
  const [rfidUid, setRfidUid] = useState(null);
  const [costConsumed, setCostConsumed] = useState(0);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPaymentType, setSelectedPaymentType] = useState(null);
  const timerRef = useRef(null);
  const activeServiceRef = useRef(null);
  const balanceRef = useRef(balance);
  const costConsumedRef = useRef(costConsumed);

  useEffect(() => {
    activeServiceRef.current = activeService;
  }, [activeService]);

  useEffect(() => {
    balanceRef.current = balance;
  }, [balance]);

  useEffect(() => {
    costConsumedRef.current = costConsumed;
  }, [costConsumed]);

  const SERVICES_LS_KEY = 'kiosk_services_cache';

  const handleAddMoney = useCallback((amount, data) => {
    setBalance((prev) => prev + amount);
    if (data?.uid) {
      setHasNfc(true);
      setRfidUid(data.uid);
    }
    if (data?.type === 'online_payment') {
      setIsPaymentModalOpen(false);
    }
  }, []);

  const { sendMessage } = useKioskSocket(handleAddMoney);

  const fetchServices = useCallback(async () => {
    console.log('Fetching services...');
    const authHeader = "Basic " + btoa("desktop_client:carwash_desktop_2024!");
    try {
      const apiUrl = import.meta.env.VITE_CONTROLLER_API;
      // Added timestamp to bypass cache
      const response = await fetch(`${apiUrl}/desktop/services/?t=${Date.now()}`, {
        method: "GET",
        headers: { 
          Authorization: authHeader, 
          "Cache-Control": "no-cache" 
        },
      });

      const data = await response.json();
      console.log('Services fetched:', data);
      if (response.ok && Array.isArray(data)) {
        const serviceStyles = {
          "WATER_ON": { color: "#3B82F6", gradient: "linear-gradient(135deg, #3B82F6, #2563EB)" },
          "TURBO_WATER_ON": { color: "#06B6D4", gradient: "linear-gradient(135deg, #06B6D4, #0891B2)" },
          "CHEMISTRY_ON": { color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
          "SHAMPOO_ON": { color: "#EC4899", gradient: "linear-gradient(135deg, #EC4899, #DB2777)" },
          "WAX_ON": { color: "#F59E0B", gradient: "linear-gradient(135deg, #F59E0B, #D97706)" },
          "OSMOSIS_ON": { color: "#10B981", gradient: "linear-gradient(135deg, #10B981, #059669)" },
          "THRESHOLD_WASH_ON": { color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #4F46E5)" },
          "SERVICE_MODE": { color: "#F43F5E", gradient: "linear-gradient(135deg, #F43F5E, #E11D48)" },
          "WARM_WATER_ON": { color: "#FB923C", gradient: "linear-gradient(135deg, #FB923C, #EA580C)" },
        };

        const mappedData = data.map(service => {
          const displayName = (service.name_uz || service.name_ru || service.name || '').trim();
          const style = serviceStyles[service.command_str] || serviceStyles[displayName] || { color: "#94A3B8", gradient: "" };
          return {
            ...service,
            name: displayName,
            nameUz: service.name_uz || service.nameUz,
            nameRu: displayName,
            pricePerMinute: service.price_per_minute || service.pricePerMinute,
            color: service.color || style.color,
            gradient: service.gradient || style.gradient
          };
        });

        setServices(mappedData);
        
        try {
          localStorage.setItem(SERVICES_LS_KEY, JSON.stringify(mappedData));
        } catch (e) {
          console.error(e);
        }
      }
    } catch (error) {
      console.error('Fetch error:', error);
      const cached = localStorage.getItem(SERVICES_LS_KEY);
      if (cached) {
        try {
          setServices(JSON.parse(cached));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const effectiveBalance = isRunning
    ? Math.max(0, Math.floor(balance - costConsumed))
    : balance;

  const syncRfidBalance = useCallback(async (remainingBalance) => {
    if (!rfidUid) return;
    
    const apiUrl = import.meta.env.VITE_CONTROLLER_API;
    try {
      await fetch(`${apiUrl}/controller/rfid/update-balance`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": "super_secret_controller_key"
        },
        body: JSON.stringify({ uid: rfidUid, balance: remainingBalance }),
      });
    } catch (err) {
      console.error('Failed to sync RFID balance:', err);
    } finally {
      setRfidUid(null);
    }
  }, [rfidUid]);

  const stopSession = useCallback(() => {
    console.log('Stopping session and refetching services...');
    clearInterval(timerRef.current);
    sendMessage(STOP_FRAME);
    setIsRunning(false);
    setActiveService(null);
    setRemainingSeconds(0);
    setCostConsumed(0);
    setBalance(0);
    setHasNfc(false);
    setRfidUid(null);
    fetchServices();
  }, [sendMessage, fetchServices]);

  const stopSessionRef = useRef(stopSession);
  useEffect(() => { stopSessionRef.current = stopSession; }, [stopSession]);

  useEffect(() => {
    if (isRunning && !isPaused) {
      timerRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            stopSessionRef.current();
            return 0;
          }
          return prev - 1;
        });

        if (activeServiceRef.current) {
          const costPerSecond = activeServiceRef.current.pricePerMinute / 60;
          setCostConsumed((prev) => prev + costPerSecond);

          // Auto-stop when balance depleted
          const currentEffective = Math.max(0, Math.floor(balanceRef.current - costConsumedRef.current));
          if (currentEffective <= 0) {
            stopSessionRef.current();
          }
        }
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, isPaused]);

  const handleSelectService = useCallback(
    (service) => {
      if (balance <= 0) return;

      const frame = buildControllerFrame(service);
      sendMessage(frame);

      const currentEffectiveBalance = isRunning 
        ? Math.max(0, Math.floor(balance - costConsumed)) 
        : balance;
      
      const totalSeconds = Math.floor((currentEffectiveBalance / service.pricePerMinute) * 60);

      if (isRunning) {
        setBalance(currentEffectiveBalance);
      }
      
      setActiveService(service);
      setRemainingSeconds(totalSeconds);
      setCostConsumed(0);
      setIsPaused(false);
      
      if (!isRunning) {
        setIsRunning(true);
      }
    },
    [balance, isRunning, costConsumed, sendMessage]
  );

  const handleTogglePause = useCallback(() => {
    if (!isRunning) return;
    
    if (isPaused) {
      // Resume
      if (activeService) {
        const frame = buildControllerFrame(activeService);
        sendMessage(frame);
      }
      setIsPaused(false);
    } else {
      // Pause
      sendMessage(PAUSE_FRAME);
      setIsPaused(true);
    }
  }, [isRunning, isPaused, activeService, sendMessage]);

  const handleStop = useCallback(() => {
    sendMessage(STOP_FRAME);
    if (timerRef.current) clearInterval(timerRef.current);

    const consumed = costConsumed;
    const remaining = Math.max(0, Math.floor(balance - consumed));
    
    syncRfidBalance(remaining);

    setActiveService(null);
    setRemainingSeconds(0);
    setIsRunning(false);
    setIsPaused(false);
    setCostConsumed(0);
    setBalance(0);
    setHasNfc(false);
    fetchServices();
  }, [balance, costConsumed, sendMessage, syncRfidBalance, fetchServices]);

  return (
    <div className="app">
      <Home
        services={services}
        balance={effectiveBalance}
        activeService={activeService}
        remainingSeconds={remainingSeconds}
        isRunning={isRunning}
        isPaused={isPaused}
        hasNfc={hasNfc}
        onSelectService={handleSelectService}
        onStop={handleStop}
        onTogglePause={handleTogglePause}
        isPaymentModalOpen={isPaymentModalOpen}
        setIsPaymentModalOpen={setIsPaymentModalOpen}
        selectedPaymentType={selectedPaymentType}
        setSelectedPaymentType={setSelectedPaymentType}
      />
    </div>  
  );
}
