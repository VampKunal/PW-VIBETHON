import { createServiceClient } from "./supabase.js";

export async function requireUser(c) {
  try {
    const auth = c.req.header("authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!token) {
      return { error: c.json({ error: "Missing bearer token" }, 401) };
    }

    const supabase = createServiceClient();

    // Developer mock token bypass
    if (token.startsWith("mock-jwt-token-for-")) {
      const mockUserId = token.replace("mock-jwt-token-for-", "");
      try {
        await supabase.auth.admin.createUser({
          id: mockUserId,
          email: "guest-coder@rpg.dev",
          email_confirm: true,
          user_metadata: { display_name: "Guest Coder" }
        });
      } catch (adminErr) {
        // Ignore errors (e.g. user already exists)
      }

      try {
        await supabase.from("users").upsert({
          id: mockUserId,
          email: "guest-coder@rpg.dev",
          display_name: "Guest Coder"
        });
      } catch (err) {
        console.error("Warning: Mock user upsert database check failed:", err);
      }

      return {
        user: {
          id: mockUserId,
          email: "guest-coder@rpg.dev"
        },
        token,
        supabase
      };
    }

    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      console.error("Supabase getUser error:", error);
      return { error: c.json({ error: "Invalid or expired token" }, 401) };
    }

    return {
      user: {
        id: data.user.id,
        email: data.user.email || null
      },
      token,
      supabase
    };
  } catch (err) {
    console.error("Error in requireUser auth helper:", err);
    return { error: c.json({ error: "Authentication check failed" }, 500) };
  }
}
