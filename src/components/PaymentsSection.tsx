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
    ]
    return (
        <div className="bg-white">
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
                            className="h-12 w-auto mx-6 object-contain"
                        />
                    ))
                }
            </Marquee>
        </div>
    );
};

export default PaymentsSection;
