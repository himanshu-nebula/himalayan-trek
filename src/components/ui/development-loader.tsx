"use client";

import { useEffect, useState } from "react";
import { Loader2, Code2, Palette, Database, Shield } from "lucide-react";

const loadingSteps = [
  { icon: Code2, text: "Setting up components..." },
  { icon: Database, text: "Configuring database..." },
  { icon: Shield, text: "Initializing authentication..." },
  { icon: Palette, text: "Applying styles..." },
];

export function DevelopmentLoader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % loadingSteps.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = loadingSteps[currentStep].icon;

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="space-y-6 p-8 text-center">
        {/* Animated Icon */}
        <div className="relative mx-auto size-24">
          <div className="absolute inset-0 flex items-center justify-center">
            <CurrentIcon className="size-12 animate-pulse text-primary" />
          </div>
          <Loader2 className="size-24 animate-spin text-primary/20" />
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
            Setting Up Your Project
          </h2>
          <p className="animate-pulse text-lg font-medium text-primary">
            {loadingSteps[currentStep].text}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mx-auto w-64">
          <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${((currentStep + 1) / loadingSteps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Helpful Tips */}
        <div className="pt-4">
          <p className="mx-auto max-w-md text-sm text-gray-500 dark:text-gray-400">
            💡 Tip: The page will automatically refresh when ready. 
            This usually takes just a few moments.
          </p>
        </div>
      </div>
    </div>
  );
}