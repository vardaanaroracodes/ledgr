"use client";

import DatabaseWithRestApi from "@/components/ui/database-with-rest-api";

export const PowerVote = () => {
  return (
    <div className="min-h-screen w-full bg-black flex flex-col items-center justify-center">
      <div className="mb-12 text-center">
        <h2 className="text-6xl font-bold text-white mb-4">
          Transforming Tech
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Revolutionizing democracy through secure blockchain voting technology
        </p>
      </div>
      <DatabaseWithRestApi />
    </div>
  );
};