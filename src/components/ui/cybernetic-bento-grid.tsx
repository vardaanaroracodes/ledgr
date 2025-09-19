"use client"
import React, { useEffect, useRef } from 'react';

// Reusable BentoItem component
type BentoItemProps = {
    className?: string;
    children: React.ReactNode;
};

const BentoItem: React.FC<BentoItemProps> = ({ className = '', children }) => {
    const itemRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const item = itemRef.current;
        if (!item) return;

        const handleMouseMove = (e: { clientX: number; clientY: number; }) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            item.style.setProperty('--mouse-x', `${x}px`);
            item.style.setProperty('--mouse-y', `${y}px`);
        };

        item.addEventListener('mousemove', handleMouseMove);

        return () => {
            item.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div 
            ref={itemRef} 
            className={`relative p-6 bg-neutral-900/50 border border-neutral-700 rounded-xl backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-neutral-800/50 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] group ${className}`}
            style={{
                background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 40%)`
            }}
        >
            <div 
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                    background: `radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1), transparent 60%)`
                }}
            />
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

// Main Component
export const CyberneticBentoGrid = () => {
    return (
        <div className="min-h-screen w-full bg-black flex items-center justify-center py-20 px-4">
            <div className="w-full max-w-6xl z-10">
                <h1 className="text-4xl sm:text-5xl font-bold text-white text-center mb-8">Why Choose Ledgr?</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[minmax(200px,auto)]">
                    <BentoItem className="md:col-span-2 md:row-span-2 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-white">Immutable Vote Recording</h2>
                            <p className="mt-2 text-gray-400">Every vote is permanently recorded on the blockchain, creating an unalterable audit trail that ensures complete transparency and prevents any form of vote manipulation.</p>
                        </div>
                        <div className="mt-4 h-48 bg-neutral-800 rounded-lg flex items-center justify-center text-gray-500">
                            🔒 Blockchain Network
                        </div>
                    </BentoItem>
                    <BentoItem>
                        <h2 className="text-xl font-bold text-white">Zero-Knowledge Privacy</h2>
                        <p className="mt-2 text-gray-400 text-sm">Vote privately while maintaining verifiability through advanced cryptographic proofs.</p>
                    </BentoItem>
                    <BentoItem>
                        <h2 className="text-xl font-bold text-white">Real-time Results</h2>
                        <p className="mt-2 text-gray-400 text-sm">Instant vote counting and result tabulation with complete transparency.</p>
                    </BentoItem>
                    <BentoItem className="md:row-span-2">
                        <h2 className="text-xl font-bold text-white">Multi-layer Security</h2>
                        <p className="mt-2 text-gray-400 text-sm">Biometric authentication, smart contract validation, and distributed consensus ensure maximum security.</p>
                    </BentoItem>
                    <BentoItem className="md:col-span-2">
                        <h2 className="text-xl font-bold text-white">Public Verification Portal</h2>
                        <p className="mt-2 text-gray-400 text-sm">Citizens can independently verify their votes and audit election results through our transparent blockchain explorer.</p>
                    </BentoItem>
                    <BentoItem>
                        <h2 className="text-xl font-bold text-white">Aadhar Connected Voting</h2>
                        <p className="mt-2 text-gray-400 text-sm">Seamless integration with Aadhar for secure voter authentication and eligibility verification.</p>
                    </BentoItem>
                </div>
            </div>
        </div>
    );
};
