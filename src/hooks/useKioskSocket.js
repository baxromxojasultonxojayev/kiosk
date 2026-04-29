import {
  useEffect,
  useRef,
  useCallback
} from 'react';

export const useKioskSocket = (onMoneyReceived) => {
  const socketRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const pendingQueue = useRef([]);

  const sendMessage = useCallback((message) => {
    const data = typeof message === "string" ? message : JSON.stringify(message);
    const ws = socketRef.current;

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(data);
    } else {
      pendingQueue.current.push(data);
    }
  }, []);

  useEffect(() => {
    const wsUrl =
      import.meta.env.VITE_CONTROLLER_WS;
    const apiUrl =
      import.meta.env.VITE_CONTROLLER_API;
    const basicAuth = "Basic " + btoa("desktop_client:carwash_desktop_2024!");

    if (!wsUrl) return;

    const connect = () => {
      socketRef.current = new WebSocket(wsUrl);

      socketRef.current.onopen = () => {
        while (pendingQueue.current.length > 0) {
          const msg = pendingQueue.current.shift();
          socketRef.current.send(msg);
        }
      };

      socketRef.current.onmessage = async (event) => {
        try {
          let raw = '';
          if (typeof event.data === 'string') {
            raw = event.data;
          } else if (event.data && typeof event.data.text === 'function') {
            raw = await event.data.text();
          }

          if (!raw) return;

          const data = JSON.parse(raw);
          const {
            total,
            uid,
            type,
            payment_type
          } = data;

          if (total && typeof total === 'number') {
            onMoneyReceived(total, data);

            if (type === "cash") {
              try {
                await fetch(`${apiUrl}/desktop/cash-received`, {
                  method: "POST",
                  headers: {
                    Authorization: basicAuth,
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    post_id: 4,
                    amount: total,
                    type,
                    bill_denomination: total,
                  }),
                });
              } catch (e) {
                console.error(e);
              }
            } else if (uid) {
              try {
                await fetch(`${apiUrl}/controller/rfid/update-balance`, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    "X-Api-Key": "super_secret_controller_key"
                  },
                  body: JSON.stringify({
                    uid,
                    balance: 0
                  }),
                });
              } catch (err) {
                console.error(err);
              }
            } else if (type === "online_payment") {
              try {
                await fetch(`${apiUrl}/desktop/online-payment-received`, {
                  method: "POST",
                  headers: {
                    Authorization: basicAuth,
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    post_id: 4,
                    amount: total,
                    type,
                    bill_denomination: total,
                    payment_type,
                  }),
                });
              } catch (e) {
                console.error(e);
              }
            }
          }
        } catch (error) {
          console.error(error);
        }
      };

      socketRef.current.onclose = () => {
        reconnectTimeoutRef.current = setTimeout(connect, 3000);
      };

      socketRef.current.onerror = () => {
        socketRef.current.close();
      };
    };

    connect();

    return () => {
      if (socketRef.current) {
        socketRef.current.onclose = null;
        socketRef.current.close();
      }
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
    };
  }, [onMoneyReceived]);

  return {
    sendMessage
  };
};