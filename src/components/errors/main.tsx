import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";

export const MainErrorFallback = () => {
  return (
    <div
      className="flex h-screen w-screen flex-col items-center justify-center"
      role="alert"
    >
      <div className="max-w-md space-y-4 p-8 text-center">
        {/* Loading indicator */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <Loader2 className="size-12 animate-spin text-primary" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-8 rounded-full bg-background" />
            </div>
          </div>
        </div>
        
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Building Your Application
        </h2>
        
        <p className="text-gray-600 dark:text-gray-400">
          The application is being set up. This may take a moment while components are being generated and configured.
        </p>
        
        <div className="space-y-3 pt-6">
          <Button
            onClick={() => window.location.reload()}
            variant="default"
            className="w-full"
          >
            <RefreshCw className="mr-2 size-4" />
            Check Progress
          </Button>
          
          <p className="text-sm text-gray-500 dark:text-gray-500">
            If this message persists, try refreshing the page or wait a few moments for the setup to complete.
          </p>
        </div>

        {/* Progress indicators */}
        <div className="pt-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="size-2 animate-pulse rounded-full bg-primary" />
            <div className="size-2 animate-pulse rounded-full bg-primary/70 delay-100" />
            <div className="size-2 animate-pulse rounded-full bg-primary/40 delay-200" />
          </div>
        </div>
      </div>
    </div>
  );
};