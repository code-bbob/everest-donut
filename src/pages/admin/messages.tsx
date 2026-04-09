import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL } from "../../lib/api";

const ADMIN_TOKEN_KEY = "adminToken";

type ContactMessage = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

function AdminMessages() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem(ADMIN_TOKEN_KEY) || "");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [messageView, setMessageView] = useState<"all" | "unread" | "read">("all");
  const unreadMessages = messages.filter((item) => !item.isRead);
  const readMessages = messages.filter((item) => item.isRead);
  const loginHighlights = [
    "Secure access to customer messages",
    "Unread/read split with quick actions",
    "Search, filter, and manage replies faster",
  ];

  const filteredMessages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return messages.filter((item) => {
      const matchesView =
        messageView === "all" ||
        (messageView === "unread" && !item.isRead) ||
        (messageView === "read" && item.isRead);

      if (!matchesView) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableText = [
        item.firstName,
        item.lastName,
        item.email,
        item.phone,
        item.message,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [messages, messageView, searchQuery]);

  const filteredUnreadMessages = filteredMessages.filter((item) => !item.isRead);
  const filteredReadMessages = filteredMessages.filter((item) => item.isRead);

  const loadMessages = async (activeToken?: string) => {
    const authToken = activeToken || token;

    if (!authToken) {
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact-messages/admin`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      const responseJson = await response.json();

      if (!response.ok) {
        throw new Error(responseJson?.error || "Failed to load messages.");
      }

      setMessages(responseJson.data || []);
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : "Failed to load messages.";
      setError(message);

      if (message.toLowerCase().includes("token") || message.toLowerCase().includes("unauthorized")) {
        localStorage.removeItem(ADMIN_TOKEN_KEY);
        setToken("");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loginAdmin = async () => {
    if (!email || !password) {
      setError("Please enter admin email and password.");
      return;
    }

    setIsAuthLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const responseJson = await response.json();

      if (!response.ok) {
        throw new Error(responseJson?.error || "Login failed.");
      }

      const nextToken = responseJson?.data?.token;

      if (!nextToken) {
        throw new Error("Login succeeded but token was missing.");
      }

      localStorage.setItem(ADMIN_TOKEN_KEY, nextToken);
      setToken(nextToken);
      setPassword("");
      setError("");
      await loadMessages(nextToken);
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : "Login failed.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  const logoutAdmin = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setToken("");
    setMessages([]);
    setPassword("");
    setError("");
  };

  const updateReadStatus = async (id: string, isRead: boolean) => {
    if (!token) {
      setError("Please login as admin first.");
      return;
    }

    setActionLoadingId(id);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact-messages/admin/${id}/read`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isRead }),
      });

      const responseJson = await response.json();

      if (!response.ok) {
        throw new Error(responseJson?.error || "Failed to update message status.");
      }

      setMessages((prev) => prev.map((item) => (item._id === id ? responseJson.data : item)));
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Failed to update message status.");
    } finally {
      setActionLoadingId("");
    }
  };

  const deleteMessage = async (id: string) => {
    if (!token) {
      setError("Please login as admin first.");
      return;
    }

    setActionLoadingId(id);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact-messages/admin/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const responseJson = await response.json();

      if (!response.ok) {
        throw new Error(responseJson?.error || "Failed to delete message.");
      }

      setMessages((prev) => prev.filter((item) => item._id !== id));
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Failed to delete message.");
    } finally {
      setActionLoadingId("");
    }
  };

  useEffect(() => {
    if (!token) {
      return;
    }

    loadMessages(token);
  }, [token]);

  const renderMessageCard = (item: ContactMessage) => (
    <div key={item._id} className="border border-[#7d5048] rounded-xl p-5 bg-[#4b302a]/90 shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-1 mb-3">
        <p className="text-big font-semibold">
          {item.firstName} {item.lastName}
          <span className={`ml-2 text-xs px-2 py-1 rounded-full ${item.isRead ? "bg-green-900 text-green-200" : "bg-amber-900 text-amber-200"}`}>
            {item.isRead ? "Read" : "Unread"}
          </span>
        </p>
        <p className="text-sm text-title">{new Date(item.createdAt).toLocaleString()}</p>
      </div>
      <p className="text-title mb-1"><span className="font-semibold">Email:</span> {item.email}</p>
      <p className="text-title mb-3"><span className="font-semibold">Phone:</span> {item.phone}</p>
      <p className="text-[#f0c9c0] whitespace-pre-wrap">{item.message}</p>
      <div className="flex gap-3 mt-4">
        <button
          type="button"
          onClick={() => updateReadStatus(item._id, !item.isRead)}
          disabled={actionLoadingId === item._id}
          className="rounded-lg border border-[#c99289] text-[#f0c9c0] px-4 py-2 text-sm font-semibold hover:bg-[#6b4038] transition-colors disabled:opacity-70"
        >
          {actionLoadingId === item._id ? "Updating..." : item.isRead ? "Mark Unread" : "Mark Read"}
        </button>
        <button
          type="button"
          onClick={() => deleteMessage(item._id)}
          disabled={actionLoadingId === item._id}
          className="rounded-lg bg-red-700 text-white px-4 py-2 text-sm font-semibold hover:bg-red-600 transition-colors disabled:opacity-70"
        >
          {actionLoadingId === item._id ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );

  const MessageStat = ({ label, value, accentClass }: { label: string; value: number; accentClass: string }) => (
    <div className="rounded-2xl border border-[#7d5048] bg-[#4b302a]/80 p-4 shadow-[0_10px_30px_rgb(0,0,0,0.18)]">
      <p className="text-title text-sm mb-1">{label}</p>
      <p className={`text-3xl font-bold ${accentClass}`}>{value}</p>
    </div>
  );

  return (
    <div className="wrapper min-h-screen pt-36 p-5 sm:p-10 md:px-20 md:py-24 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.12),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(240,201,192,0.10),_transparent_28%),linear-gradient(180deg,_#3E2723_0%,_#301d1a_100%)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#7d5048] bg-[#4b302a]/80 text-xs uppercase tracking-[0.2em] text-[#f0c9c0] mb-4">
            Secure Admin Area
          </p>
          <h1 className="text-big text-4xl sm:text-5xl font-fustat uppercase mb-3">Admin Inbox</h1>
          <p className="text-title max-w-2xl mx-auto">Login to review, search, and manage every contact submission from one place.</p>
        </div>

        {!token ? (
          <div className="max-w-5xl mx-auto mb-10 grid lg:grid-cols-[1.1fr_0.9fr] rounded-[2rem] border border-[#7d5048] bg-[#4b302a]/80 overflow-hidden shadow-[0_24px_80px_rgb(0,0,0,0.35)] backdrop-blur-sm">
            <div className="p-7 sm:p-10 md:p-12 bg-gradient-to-br from-[#5a372f] via-[#4a2d28] to-[#35201d] border-b lg:border-b-0 lg:border-r border-[#7d5048] flex flex-col justify-between gap-10 relative">
              <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-[#f0c9c0]/10 blur-2xl" />
              <div>
                <p className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#c99289]/40 bg-[#3f2723]/90 text-[11px] uppercase tracking-[0.24em] text-[#f0c9c0] mb-5">
                  Mindrisers Admin
                </p>
                <h2 className="text-big text-3xl sm:text-4xl font-semibold leading-tight mb-4 max-w-md">Welcome back.</h2>
                <p className="text-title text-base sm:text-lg leading-7 max-w-md">
                  Sign in to the secure inbox and manage every customer message with speed and clarity.
                </p>
              </div>

              <div className="grid gap-3 text-sm text-[#f0c9c0]">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.8)]" />
                  Fast access to unread messages
                </div>
                {loginHighlights.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        index === 0
                          ? "bg-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.8)]"
                          : index === 1
                            ? "bg-green-300 shadow-[0_0_14px_rgba(134,239,172,0.8)]"
                            : "bg-[#f0c9c0] shadow-[0_0_14px_rgba(240,201,192,0.7)]"
                      }`}
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 md:p-10 flex items-center">
              <div className="w-full rounded-[1.5rem] border border-[#7d5048] bg-[#3f2723]/95 p-6 sm:p-8 shadow-[0_18px_50px_rgb(0,0,0,0.22)]">
                <div className="flex items-center justify-center mb-5">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-button1 to-button2 flex items-center justify-center text-black font-bold shadow-[0_12px_30px_rgba(251,172,210,0.28)]">
                    M
                  </div>
                </div>
                <p className="text-big text-xl sm:text-2xl font-semibold text-center mb-2">Admin Login</p>
                <p className="text-title text-center mb-6">Enter your credentials to open the dashboard.</p>
                <div className="grid gap-3">
                  <input
                    className="placeholder:text-[#c99289] text-[#f0c9c0] bg-[#4b302a] p-4 text-md border border-[#7d5048] rounded-2xl focus:ring-2 focus:ring-amber-500 focus:outline-none transition shadow-inner"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Admin Email"
                  />
                  <input
                    className="placeholder:text-[#c99289] text-[#f0c9c0] bg-[#4b302a] p-4 text-md border border-[#7d5048] rounded-2xl focus:ring-2 focus:ring-amber-500 focus:outline-none transition shadow-inner"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Admin Password"
                  />
                  <button
                    type="button"
                    onClick={loginAdmin}
                    disabled={isAuthLoading}
                    className="rounded-2xl bg-button2 text-white hover:scale-105 px-6 py-3.5 font-semibold hover:brightness-110 transition disabled:opacity-70 shadow-[0_16px_40px_rgba(251,172,210,0.22)]"
                  >
                    {isAuthLoading ? "Logging in..." : "Login to Dashboard"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8 rounded-2xl border border-[#7d5048] bg-[#4b302a]/80 p-4 sm:p-5">
            <p className="text-title self-center">Signed in as admin · Total messages: {messages.length}</p>
            <button
              type="button"
              onClick={logoutAdmin}
              className="rounded-xl border border-[#c99289] text-[#f0c9c0] px-6 py-3 font-semibold hover:bg-[#6b4038] transition-colors"
            >
              Logout
            </button>
          </div>
        )}

        {error && <p className="text-red-300 mb-6 text-center">{error}</p>}

        <div className="grid gap-8">
          {isLoading && <p className="text-title text-center">Loading messages...</p>}

          {messages.length === 0 && !error && !isLoading && (
            <p className="text-title text-center">No messages yet.</p>
          )}

          {!isLoading && token && messages.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MessageStat label="Total Messages" value={messages.length} accentClass="text-big" />
              <MessageStat label="Unread Messages" value={unreadMessages.length} accentClass="text-amber-300" />
              <MessageStat label="Read Messages" value={readMessages.length} accentClass="text-green-300" />
            </div>
          )}

          {!isLoading && token && messages.length > 0 && (
            <div className="rounded-2xl border border-[#7d5048] bg-[#4b302a]/75 p-4 sm:p-5 shadow-[0_10px_30px_rgb(0,0,0,0.18)]">
              <div className="flex flex-col gap-4">
                <input
                  className="placeholder:text-[#c99289] text-[#f0c9c0] bg-[#3f2723] p-4 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search messages by name, email, phone, or text..."
                />

                <div className="flex flex-wrap gap-3">
                  {[
                    { key: "all", label: "All Messages" },
                    { key: "unread", label: "Unread" },
                    { key: "read", label: "Read" },
                  ].map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setMessageView(option.key as "all" | "unread" | "read")}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors border ${
                        messageView === option.key
                          ? "bg-big text-black border-transparent"
                          : "bg-transparent text-[#f0c9c0] border-[#7d5048] hover:bg-[#6b4038]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {(searchQuery || messageView !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setMessageView("all");
                    }}
                    className="self-start text-sm text-title underline underline-offset-4 hover:text-big transition-colors"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          )}

          {!isLoading && token && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-big text-2xl font-semibold">Unread Messages</h2>
                <span className="text-xs px-3 py-1 rounded-full bg-amber-900 text-amber-200 font-semibold">{unreadMessages.length}</span>
              </div>
              <div className="grid gap-4">
                {filteredUnreadMessages.length === 0 ? (
                  <p className="text-title">No unread messages.</p>
                ) : (
                  filteredUnreadMessages.map((item) => renderMessageCard(item))
                )}
              </div>
            </div>
          )}

          {!isLoading && token && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-big text-2xl font-semibold">Read Messages</h2>
                <span className="text-xs px-3 py-1 rounded-full bg-green-900 text-green-200 font-semibold">{readMessages.length}</span>
              </div>
              <div className="grid gap-4">
                {filteredReadMessages.length === 0 ? (
                  <p className="text-title">No read messages yet.</p>
                ) : (
                  filteredReadMessages.map((item) => renderMessageCard(item))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminMessages;
