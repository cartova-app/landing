"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const PaymentsSection = () => {
    const payments = [
        "/Stripe.png",
        "/CashApp.png",
        "/Paypal.png",
        "/Square.png",
        "/Payoneer.png",
        "/Payoneer.png",
        "/Payoneer.png",
        "/Payoneer.png",
    ]
    return (
        <div className="bg-white px-4 sm:px-6 lg:px-8">
            <Marquee
                pauseOnHover
                speed={100}
                className="container mx-auto py-6 flex items-center"
            >
                {
                    payments.map((payment, idx) => (
                        <Image
                            key={idx}
                            src={payment}
                            alt="Stripe"
                            width={160}
                            height={64}
                            className="mx-6 object-contain"
                        />
                    ))
                }
            </Marquee>
        </div>
    );
};

export default PaymentsSection;
