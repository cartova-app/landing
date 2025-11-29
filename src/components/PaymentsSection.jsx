"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const PaymentsSection = () => {
    return (
        <div className="bg-white">
            <Marquee
                pauseOnHover
                className="flex items-center gap-10 container mx-auto py-6"
            >
                <Image
                    src="/Stripe.png"
                    alt="Stripe"
                    width={160}
                    height={50}
                    className="h-12 w-auto mx-6 object-contain"
                />

                <Image
                    src="/CashApp.png"
                    alt="Cash App"
                    width={160}
                    height={50}
                    className="h-12 w-auto mx-6 object-contain"
                />

                <Image
                    src="/Paypal.png"
                    alt="PayPal"
                    width={160}
                    height={50}
                    className="h-12 w-auto mx-6 object-contain"
                />

                <Image
                    src="/Square.png"
                    alt="Square"
                    width={160}
                    height={50}
                    className="h-12 w-auto mx-6 object-contain"
                />
            </Marquee>
        </div>
    );
};

export default PaymentsSection;
