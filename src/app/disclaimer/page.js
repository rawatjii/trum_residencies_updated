


"use client"
import Header from "../_parts/header";
export default function Disclaimer({ logoRedirectVia }) {
    return (
        <>
            <div className="overflow-hidden py-[150px]">
                <Header logoRedirectVia={logoRedirectVia} />
                <div className="text-center max-w-[1140px] m-[auto]">
                    <h2 className="text-xl tracking-[normal] font-semibold mb-4">Disclaimer</h2>
                    <p className="text-[12px] my-2 leading-relaxed">
                        Trump Towers Noida is not owned, developed or sold by Donald J. Trump, the Trump Organization or any of their affiliates. Lavish Buildmart Private Limited is the developer and promoter of Trump Towers Noida and uses the “Trump” name and mark under license from DT Marks Noida 94 LLC, which license is subject to the terms of the agreement between the parties.</p>

                </div>
            </div>
        </>
    );
}
