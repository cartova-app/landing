"use client";

import Marquee from "react-fast-marquee";
import Image from "next/image";

const PaymentsSection = () => {
    const payments = [
        "/Stripe.png",
        "/CashApp.png",
        "/Paypal.png",
        "/Square.png",
    ]
    return (
        <div className="bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
            <Marquee
                pauseOnHover
                className="container mx-auto py-6 flex items-center"
            >
                {
                    payments.map((payment, idx) => (
                        <Image
                            key={idx}
                            src={payment}
                            alt="Stripe"
                            width={160}
                            height={50}
                            className="h-12 w-auto mx-6 object-contain dark:brightness-0 dark:invert dark:opacity-70"
                        />
                    ))
                }
            </Marquee>
        </div>
    );
};

export default PaymentsSection;
