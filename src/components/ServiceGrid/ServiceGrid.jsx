import ServiceButton from '../ServiceButton/ServiceButton';
import './style.scss';

export default function ServiceGrid({
    services,
    balance,
    activeService,
    isRunning,
    onSelect,
}) {
    const availableServices = services
        ? services.filter(s => s.price_per_minute > 0).slice(0, 8)
        : [];

    // if (balance <= 0) {
    //     return (
    //         <section className="service-grid">
    //             <div className="service-grid__empty">
    //                 Пожалуйста, внесите оплату для начала
    //             </div>
    //         </section>
    //     );
    // }

    
    return (
        <section className="service-grid">
            <div className="service-grid__container">
                {availableServices.map((service, index) => (
                    <ServiceButton
                        key={service.id}
                        service={service}
                        index={index}
                        balance={balance}
                        isActive={activeService?.id === service.id}
                        isRunning={isRunning}
                        onSelect={onSelect}
                    />
                ))}
            </div>
        </section>
    );
}
