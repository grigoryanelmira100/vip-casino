import { paymentData } from "~/constants/paymentData";
import { BACKGROUND_URLS } from "~/constants/backgroundUrls";
import { useLazyBackground } from "~/hooks/useLazyBackground";

const Payments = () => {
  const { ref, style } = useLazyBackground(BACKGROUND_URLS.payment);
  return (
    <>
      <div
        ref={ref}
        style={style}
        className="flex flex-col items-center gap-6 bg-cover bg-center px-5 py-12 md:px-20 md:py-12"
      >
        <h2 className="text-2xl md:text-4xl font-bold w-full bg-gradient-white-gold bg-clip-text text-center  text-transparent uppercase">
          Fast. Secure. Seamless Payments.
        </h2>
        <p className="text-base md:text-lg text-center text-white">
          Deposit and withdraw with confidence using our fast, reliable cashier
          system designed for speed, security, and simplicity.
        </p>

        <div className="w-full grid grid-cols1 md:grid-cols-2 gap-6">
          {paymentData.map(({ id, icon, title, description }) => (
            <div
              key={id}
              className="flex flex-col items-start gap-2 rounded-xl border border-gold-500 bg-gradient-grey py-8 px-6 backdrop-blur-[18.5px]"
            >
              <div className="flex flex-row items-center gap-6">
                <img
                  src={icon}
                  alt={title}
                  width={50}
                  height={50}
                  loading="lazy"
                  decoding="async"
                  className="h-[50px] w-[50px] object-contain"
                />
                <h3 className="text-base md:text-lg font-bold text-white uppercase">
                  {title}
                </h3>
              </div>
              <p className="text-base md:text-lg  text-lightblue">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full h-[1px] bg-gold"></div>
    </>
  );
};

export default Payments;
