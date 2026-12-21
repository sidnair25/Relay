"use client";

// Remembers the driver's details on this phone (in the browser's storage) for Phase 1.
// Phase 2 swaps this for Supabase so data follows the user across devices.

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Vehicle } from "./data";

export type HelpType = "mechanic" | "tow";

export type Request = {
  vehicleId?: string;
  area?: string;
  problem?: string;
  notes?: string;
  fromDiagnostics?: boolean;
  help?: HelpType;
  workshopId?: string;
};

type State = {
  phone?: string;
  name?: string;
  vehicles: Vehicle[];
  request: Request;
};

const initial: State = { vehicles: [], request: {} };
const KEY = "relay-driver-v1";

type Store = State & {
  ready: boolean;
  setPhone: (phone: string) => void;
  addVehicle: (v: Omit<Vehicle, "id">) => void;
  removeVehicle: (id: string) => void;
  updateRequest: (r: Partial<Request>) => void;
  clearRequest: () => void;
  signOut: () => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setState({ ...initial, ...JSON.parse(saved) });
    } catch {
      /* storage unavailable: start fresh */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state, ready]);

  const setPhone = useCallback((phone: string) => setState((s) => ({ ...s, phone })), []);
  const addVehicle = useCallback(
    (v: Omit<Vehicle, "id">) => setState((s) => ({ ...s, vehicles: [...s.vehicles, { ...v, id: crypto.randomUUID() }] })),
    [],
  );
  const removeVehicle = useCallback((id: string) => setState((s) => ({ ...s, vehicles: s.vehicles.filter((v) => v.id !== id) })), []);
  const updateRequest = useCallback((r: Partial<Request>) => setState((s) => ({ ...s, request: { ...s.request, ...r } })), []);
  const clearRequest = useCallback(() => setState((s) => ({ ...s, request: {} })), []);
  const signOut = useCallback(() => setState(initial), []);

  return (
    <Ctx.Provider value={{ ...state, ready, setPhone, addVehicle, removeVehicle, updateRequest, clearRequest, signOut }}>
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}
