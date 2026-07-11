const API_URL = "https://real-chat-production-cd75.up.railway.app";
// Login
export async function login(data) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Login failed");
  }

  return result;
}

// Register
export async function register(data) {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Registration failed");
  }

  return result;
}

// Get Chat History
export async function getMessages() {
  const response = await fetch(`${API_URL}/messages`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch messages");
  }

  return result;
}

// Get all users
export async function getUsers() {
  const response = await fetch(`${API_URL}/users`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return result;
}
