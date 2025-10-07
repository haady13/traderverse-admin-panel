<template>
  <div class="login-container">
    <div class="login-card">
      <h2>Account Login</h2>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email Address</label>
          <input
            id="email"
            type="email"
            v-model="email"
            required
            placeholder="Enter your email"
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            type="password"
            v-model="password"
            required
            placeholder="Enter your password"
          />
        </div>
        
        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? 'Logging In...' : 'Login' }}
        </button>
      </form>

      <div class="links">
        <a href="#">Forgot Password?</a>
        <a href="#">Create an Account</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

const router = useRouter();
const store = useStore();

const email = ref("");
const password = ref("");
const isLoading = ref(false);
const errorMessage = ref("");

const handleLogin = async () => {
  errorMessage.value = "";
  if (email.value.trim() === "" || password.value.trim() === "") {
    errorMessage.value = "Please enter both email and password.";
    return;
  }
  isLoading.value = true;
  try {
    const response = await store.dispatch("user/LogIn", {
      email: email.value,
      password: password.value,
    });
    if (response.token) {
      router.push({ name: "User" }); 
    } else {
      errorMessage.value = response.message || "Invalid email or password.";
    }
  } catch (error: any) {
    console.error("Login failed:", error);
    errorMessage.value =
      error?.response?.data?.message ||
      "An unexpected error occurred. Please try again.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
:root {
  --primary-color: #6a5acd; /* Royal Purple */
  --background-color: #1e1e2f;
  --card-background: #2b2b40;
  --text-color: #f0f0f5;
  --input-background: #3c3c5a;
  --error-color: #ff5757;
}

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #101433;
}

.login-card {
  width: 100%;
  max-width: 400px;
  background-color:#071020;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease;
}

.login-card:hover {
    transform: translateY(-5px);
}

h2 {
  color: #cdcfd2;
  text-align: center;
  margin-bottom: 30px;
  font-weight: 600;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  color: #cdcfd2;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 12px 15px;
  background-color: white;
  border: 1px solid black;
  border-radius: 6px;
  font-weight: 600;
  color: black;
  font-size: 16px;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(106, 90, 205, 0.5);
}

button {
  width: 100%;
  padding: 12px;
  background-color: #33a6df;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s, opacity 0.3s;
  margin-top: 10px;
}

button:hover {
  background-color: #5544aa; /* Darker shade */
}

button:disabled {
  background-color: #5544aa;
  opacity: 0.7;
  cursor: not-allowed;
}

.error-message {
    color: var(--error-color);
    text-align: center;
    margin-bottom: 15px;
    font-size: 14px;
}

.links {
  text-align: center;
  margin-top: 25px;
  padding-top: 15px;
  border-top: 1px solid #3c3c5a;
}

.links a {
  color: #0d36dc;
  text-decoration: none;
  font-size: 14px;
  margin: 0 10px;
  transition: color 0.3s;
}

.links a:hover {
  color: #7d6ed6; /* Lighter shade */
  text-decoration: underline;
}
</style>