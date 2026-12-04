import React from "react";
import SafetySiren from "./SafetySiren";
import SirenTorchBanner from "./SirenTorchBanner";

export default function SirenTourch() {

    return (
        <main className="flex flex-col w-full relative">
            <SirenTorchBanner />
            <SafetySiren />
        </main>
    );
}
