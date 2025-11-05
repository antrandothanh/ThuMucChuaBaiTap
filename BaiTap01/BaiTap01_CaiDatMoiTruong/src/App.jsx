import React from 'react';
import styles from "./styles/App.module.css";

export default function App() {
  return (
    <div>
      <div className={styles.pageTitle}>
        Thông tin sinh viên
      </div>
      <div>
        <table>
          <tr>
            <td className={styles.label}>Họ và tên:</td>
            <td>Trần Đỗ Thanh An</td>
          </tr>
          <tr>
            <td className={styles.label}>Mã số sinh viên:</td>
            <td>21110119</td>
          </tr>
        </table>
      </div>
    </div>
  )
}

