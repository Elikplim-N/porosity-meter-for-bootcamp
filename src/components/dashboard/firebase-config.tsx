"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface FirebaseConfigProps {
  initialProjectId: string;
  isConnected: boolean;
  isConnecting: boolean;
  onConnect: (projectId: string) => void;
}

export default function FirebaseConfig({
  initialProjectId,
  isConnected,
  isConnecting,
  onConnect,
}: FirebaseConfigProps) {
  const [projectId, setProjectId] = useState(initialProjectId);

  const getStatusIcon = () => {
    if (isConnecting) {
      return <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />;
    }
    if (isConnected) {
      return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    }
    return <XCircle className="h-4 w-4 text-destructive" />;
  };

  return (
    <div className="flex w-full sm:w-auto items-center gap-2">
      <div className="relative flex-grow">
        <Input
          type="text"
          placeholder="Firebase Project ID"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className="pr-8"
          disabled={isConnecting || isConnected}
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-2">
          {getStatusIcon()}
        </div>
      </div>
      <Button
        onClick={() => onConnect(projectId)}
        disabled={isConnecting || isConnected}
      >
        {isConnecting ? "Connecting..." : "Connect"}
      </Button>
    </div>
  );
}
