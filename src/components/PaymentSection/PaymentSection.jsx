import paymeLogo from "../../assets/payme.png";
import clickLogo from "../../assets/click.png";
import "./style.scss";

export default function PaymentSection({ onSelectPayment }) {
  return (
    <section className="payment-section">
      <div className="payment-section__title">To'lov usullaridan birini tanlang</div>
      <div className="payment-section__buttons">
        <button
          className="payment-btn payment-btn--payme"
          onClick={() => onSelectPayment("payme")}
        >
          <img src={paymeLogo} alt="Payme" className="payment-btn__logo" />
        </button>
        <button
          className="payment-btn payment-btn--click"
          onClick={() => onSelectPayment("click")}
        >
          <img src={clickLogo} alt="Click" className="payment-btn__logo" />
        </button>
      </div>
    </section>
  );
}
