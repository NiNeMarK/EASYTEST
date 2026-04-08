import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-it02-1',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './it02-1.html',
  styleUrls: ['./it02-1.css']
})
export class It021Component {
  // 1. เตรียม Object สำหรับรับข้อมูลจาก Form
  loginData = {
    username: '',
    password: ''
  };

  errorMessage: string = '';

  constructor(private router: Router, private http: HttpClient) {}

  // 2. ฟังก์ชันสำหรับการ Login
  onLogin() {
    this.errorMessage = '';
    
    // เรียกใช้ API (เปลี่ยน URL ตาม Port ของ Backend คุณ)
    const apiUrl = 'https://localhost:44395/api/auth/login'; 

    this.http.post<any>(apiUrl, this.loginData).subscribe({
      next: (response) => {
        // เก็บ Token และ Username ลงใน LocalStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', response.username);

        // เมื่อ Login สำเร็จ ให้กระโดดไปยังหน้า IT 02-3
        this.router.navigate(['/it02-3']);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง';
      }
    });
  }

  // 3. ฟังก์ชันสำหรับเปลี่ยนหน้าไปยังสมัครสมาชิก
  goToRegister() {
    this.router.navigate(['/it02-2']);
  }
}