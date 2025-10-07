<template>
  <div class="users-page-container">
    <header class="header-bar">
      <h2 class="header-title">User Management</h2>
      <button class="logout-btn" @click="logout">Logout</button>
    </header>

    <div class="actions">
      <button class="add-user-btn" @click="openModal">+ Add User</button>
    </div>

    <div class="table-wrapper">
      <table class="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Verified</th>
            <th>Email</th>
            <th>Name</th>
            <th>Avatar</th>
            <th>Created At</th>
            <th>Updated At</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user._id">
            <td>{{ user._id }}</td>
            <td>
              <span
                :class="
                  user.isVerified ? 'status verified' : 'status unverified'
                "
              >
                {{ user.isVerified ? "✔ Yes" : "✖ No" }}
              </span>
            </td>
            <td>{{ user.email }}</td>
            <td>{{ user.name }}</td>
            <td>
              <img :src="user.img_url" alt="avatar" class="avatar-img" />
            </td>
            <td>{{ formatDate(user.createdAt) }}</td>
            <td>{{ formatDate(user.updatedAt) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <h3 class="modal-title">Add User</h3>
        <form @submit.prevent="addUser">
          <div class="form-group">
            <label>Name</label>
            <input
              v-model="newUser.name"
              type="text"
              required
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input
              v-model="newUser.email"
              type="email"
              required
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input
              v-model="newUser.password"
              type="password"
              required
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label>Image URL</label>
            <input v-model="newUser.img_url" type="text" class="form-input" />
          </div>

          <div class="modal-actions">
            <button type="submit" class="save-btn">Save</button>
            <button type="button" class="cancel-btn" @click="closeModal">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

const store = useStore();
const users = ref([]);

const showModal = ref(false);
const newUser = ref({
  name: "",
  email: "",
  password: "",
  img_url: "",
});

// 🟢 Get All Users on page load
const fetchUsers = async () => {
  try {
    const res = await store.dispatch("user/GetAllUsers");
    users.value = res?.data || []; // API ka response.data aata hai
  } catch (error) {
    console.error("Fetch Users Error:", error);
  }
};

onMounted(() => {
  fetchUsers();
});

const openModal = () => {
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  newUser.value = { name: "", email: "", password: "", img_url: "" };
};

const addUser = async () => {
  try {
    const response = await store.dispatch("user/CreateUser", newUser.value);
    if (response?._id) {
      closeModal();
      fetchUsers(); // 🟢 user add hone ke baad list refresh
    } else {
      alert("Failed to create user");
    }
  } catch (error) {
    console.error("Add User Error:", error);
    alert("Something went wrong!");
  }
};

const formatDate = (iso) => {
  const d = new Date(iso);
  return d.toLocaleString();
};

const router = useRouter();
const logout = () => {
  localStorage.removeItem("token");
  router.push({ name: "Login" });
};
</script>

<style scoped>
.users-page-container {
  padding: 20px;
  background-color: #0b1120;
  min-height: 100vh;
  color: #fff;
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1a2233;
  padding: 15px 20px;
  border-radius: 6px;
  margin-bottom: 20px;
}
.header-title {
  font-size: 1.5em;
  color: #1e90ff;
}
.logout-btn {
  background: #e3342f;
  padding: 8px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: #fff;
}
.logout-btn:hover {
  background: #cc1f1a;
}

.actions {
  margin-bottom: 15px;
  text-align: right;
}
.add-user-btn {
  background: #1e90ff;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  color: #fff;
  cursor: pointer;
}
.add-user-btn:hover {
  background: #007bff;
}

.table-wrapper {
  overflow-x: auto;
}
.user-table {
  width: 100%;
  border-collapse: collapse;
  background: #1a2233;
  border-radius: 6px;
  overflow: hidden;
}
.user-table th,
.user-table td {
  padding: 12px 15px;
  border-bottom: 1px solid #2c3a4f;
  text-align: left;
}
.user-table th {
  background: #242f40;
  color: #1e90ff;
}
.avatar-img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: bold;
}
.verified {
  background: #28a745;
  color: white;
}
.unverified {
  background: #e3342f;
  color: white;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal {
  background: #1a2233;
  padding: 20px;
  border-radius: 8px;
  width: 400px;
}
.modal-title {
  margin-bottom: 15px;
  color: #1e90ff;
}
.form-group {
  margin-bottom: 12px;
}
label {
  display: block;
  margin-bottom: 5px;
  color: #b0b0b0;
}
.form-input {
  width: 100%;
  padding: 8px;
  border: 1px solid #3d4a5c;
  border-radius: 4px;
  background: #242f40;
  color: #fff;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 15px;
}
.save-btn {
  background: #1e90ff;
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
}
.cancel-btn {
  background: #3d4a5c;
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
}
.save-btn:hover {
  background: #007bff;
}
.cancel-btn:hover {
  background: #556070;
}
</style>
