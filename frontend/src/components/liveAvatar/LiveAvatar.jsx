import { useEffect, useRef, useState } from "react";
import { LiveAvatarSession } from "@heygen/liveavatar-web-sdk";

const LiveAvatar = ({
  avatarId,
  title = "CareerSakha AI Coach",
  onSessionReady,
}) => {
  const mediaRef = useRef(null);
  const sessionRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  const startSession = async () => {
    try {
      setLoading(true);
      setError("");

      if (!avatarId) {
        throw new Error("LiveAvatar avatar ID is missing");
      }

      const response = await fetch(
        "http://localhost:5000/api/v1/liveavatar/session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            avatarId,
            isSandbox: true,
          }),
        }
      );

      const result = await response.json();

      console.log("LiveAvatar backend response:", result);

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to create LiveAvatar session"
        );
      }

      const sessionToken = result.data?.sessionToken;

      if (!sessionToken) {
        throw new Error(
          "LiveAvatar session token was not received"
        );
      }

      // Create SDK session
      const session = new LiveAvatarSession(sessionToken);

      sessionRef.current = session;

      // Start LiveAvatar session
      await session.start();

      // Attach avatar video/audio to our media element
      if (mediaRef.current) {
        session.attach(mediaRef.current);
      }

      setConnected(true);

      if (onSessionReady) {
        onSessionReady(session);
      }
    } catch (err) {
      console.error("LiveAvatar error:", err);

      setError(
        err?.message || "Failed to start AI Avatar"
      );

      setConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const stopSession = async () => {
    try {
      if (sessionRef.current) {
        await sessionRef.current.stop();
        sessionRef.current = null;
      }

      setConnected(false);
    } catch (err) {
      console.error(
        "Error stopping LiveAvatar:",
        err
      );
    }
  };

  useEffect(() => {
    return () => {
      if (sessionRef.current) {
        sessionRef.current.stop().catch(() => {});
        sessionRef.current = null;
      }
    };
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-2xl border bg-slate-950 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
        <div>
          <h2 className="text-lg font-semibold">
            {title}
          </h2>

          <p className="text-sm text-slate-400">
            {connected
              ? "AI Avatar is connected"
              : "AI Avatar is ready"}
          </p>
        </div>

        <div
          className={`h-3 w-3 rounded-full ${
            connected
              ? "bg-green-500"
              : "bg-slate-500"
          }`}
        />
      </div>

      {/* Avatar */}
      <div className="relative aspect-video bg-black">
        <video
          ref={mediaRef}
          autoPlay
          playsInline
          muted={false}
          className="h-full w-full object-cover"
        />

        {/* Start button */}
        {!connected && !loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={startSession}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700"
            >
              Start AI Avatar
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <div className="text-center text-white">
              <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-white/30 border-t-white" />

              <p className="font-medium">
                Starting AI Avatar...
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-red-600/95 p-4 text-sm text-white">
            <p className="font-semibold">
              Avatar Error
            </p>

            <p className="mt-1 break-words">
              {error}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      {connected && (
        <div className="flex justify-center bg-slate-900 p-4">
          <button
            type="button"
            onClick={stopSession}
            className="rounded-lg bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-700"
          >
            End Session
          </button>
        </div>
      )}
    </div>
  );
};

export default LiveAvatar;