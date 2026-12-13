import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./UserProfile.module.css";

function UserProfile() {
  const [user, setUser] = useState(null);
  const fetchUser = async () => {
    try {
      const response = await axios.get("https://randomuser.me/api");
      const userData = response.data.results[0];
      setUser(userData);
    } catch (error) {
      console.error("Ошибка при загрузке пользователя:", error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (!user) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.card}>
      <img
        src={user.picture.large}
        alt="Фото пользователя"
        className={styles.avatar}
      />

      <h2 className={styles.name}>
        {user.name.first} {user.name.last}
      </h2>

      <p className={styles.info}>
        <strong>Email:</strong> {user.email}
      </p>

      <p className={styles.info}>
        <strong>Phone:</strong> {user.phone}
      </p>

      <button className={styles.button} onClick={fetchUser}>
        Load New User
      </button>
    </div>
  );
}

export default UserProfile;
