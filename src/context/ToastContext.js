// src/context/ToastContext.js
import React, { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [list, setList] = useState([]);

  const showToast = useCallback((msg, icon = "✅") => {
    const id = Date.now();
    setList((p) => [...p, { id, msg, icon }]);
    setTimeout(() => setList((p) => p.filter((t) => t.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:8 }}>
        {list.map((t) => (
          <div key={t.id} className="toast show" style={{ position:"static", transform:"none" }}>
            <span style={{ fontSize:16 }}>{t.icon}</span>
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);