import Header from '../../components/Header/Header';
import BalanceDisplay from '../../components/BalanceDisplay/BalanceDisplay';
import TimerDisplay from '../../components/TimerDisplay/TimerDisplay';
import Controls from '../../components/Controls/Controls';
import ServiceGrid from '../../components/ServiceGrid/ServiceGrid';
import PaymentSection from '../../components/PaymentSection/PaymentSection';
import PaymentModal from '../../components/PaymentModal/PaymentModal';
import './style.scss';

export default function Home({
    services,
    balance,
    activeService,
    remainingSeconds,
    isRunning,
    isPaused,
    hasNfc,
    onSelectService,
    onStop,
    onTogglePause,
    isPaymentModalOpen,
    setIsPaymentModalOpen,
    selectedPaymentType,
    setSelectedPaymentType,
}) {
    const handleSelectPayment = (type) => {
        setSelectedPaymentType(type);
        setIsPaymentModalOpen(true);
    };
    return (
        <div className="home">
            <Header balance={balance} />
            <BalanceDisplay
                balance={balance}
            />
            <div className="home__divider" />
            <TimerDisplay
                activeService={activeService}
                remainingSeconds={remainingSeconds}
                isPaused={isPaused}
            />
            <div className="home__divider" />
            <Controls
                isRunning={isRunning}
                isPaused={isPaused}
                hasNfc={hasNfc}
                balance={balance}
                onStop={onStop}
                onPause={onTogglePause}
            />
            <div className="home__divider" />
            <ServiceGrid
                services={services}
                balance={balance}
                activeService={activeService}
                isRunning={isRunning}
                onSelect={onSelectService}
            />
            <div className="home__divider" />
            <PaymentSection onSelectPayment={handleSelectPayment} />
            
            <footer className="home__footer">
                <span className="home__footer-copy">© 2026 NRwash</span>
                <span className="home__footer-text">Avtomoyka kiosk tizimi</span>
                <span className="home__footer-divider">—</span>
                <span className="home__footer-phone">+998 91 405 22 26</span>
            </footer>

            <PaymentModal 
                isOpen={isPaymentModalOpen} 
                onClose={() => setIsPaymentModalOpen(false)} 
                type={selectedPaymentType} 
            />
        </div>
    );
}
