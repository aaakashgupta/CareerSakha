const LIVEAVATAR_API_URL = "https://api.liveavatar.com";

const SANDBOX_AVATAR_ID =
  "dd73ea75-1218-4ef3-92ce-606d5f7fbc0a";

export const createLiveAvatarSession = async () => {
  const apiKey = process.env.LIVEAVATAR_API_KEY;

  if (!apiKey) {
    throw new Error("LIVEAVATAR_API_KEY is not configured");
  }

  try {
    const requestBody = {
      mode: "LITE",
      avatar_id: SANDBOX_AVATAR_ID,
      is_sandbox: true,
    };

    console.log("=================================");
    console.log("LiveAvatar request:");
    console.log("URL:", `${LIVEAVATAR_API_URL}/v1/sessions/token`);
    console.log("Avatar:", SANDBOX_AVATAR_ID);
    console.log("Sandbox:", true);
    console.log("Mode:", "LITE");
    console.log("=================================");

    const response = await fetch(
      `${LIVEAVATAR_API_URL}/v1/sessions/token`,
      {
        method: "POST",
        headers: {
          "X-API-KEY": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      }
    );

    const data = await response.json();

    console.log("LiveAvatar status:", response.status);
    console.log(
      "LiveAvatar response:",
      JSON.stringify(data, null, 2)
    );

    if (!response.ok) {
      throw new Error(
        data?.data?.[0]?.message ||
          data?.message ||
          JSON.stringify(data)
      );
    }

    const sessionToken = data?.data?.session_token;
    const sessionId = data?.data?.session_id;

    if (!sessionToken) {
      throw new Error(
        `No session token received: ${JSON.stringify(data)}`
      );
    }

    return {
      sessionToken,
      sessionId,
    };
  } catch (error) {
    console.error(
      "LiveAvatar service error:",
      error
    );

    throw error;
  }
};