import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-it02-2',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './it02-2.html',
  styleUrls: ['./it02-2.css']
})
export class It022Component {
  // 1. เตรียม Object สำหรับรับข้อมูลการสมัครสมาชิก
  regData = {
    username: '',
    password: '',
    confirmPassword: ''
  };

  errorMessage: string = '';

  constructor(private router: Router, private http: HttpClient) {}

  // 2. ฟังก์ชันการสมัครสมาชิก
  onRegister() {
    this.errorMessage = '';

    // ตรวจสอบความถูกต้องเบื้องต้น (Client-side validation)
    if (this.regData.password !== this.regData.confirmPassword) {
      this.errorMessage = 'รหัสผ่านไม่ตรงกัน';
      return;
    }

    // เรียกใช้ API สำหรับการสมัครสมาชิก
    // หมายเหตุ: URL ควรตรงกับที่ตั้งไว้ใน C# Web API
    const apiUrl = 'https://localhost:44395/api/auth/register'; 

    this.http.post<any>(apiUrl, this.regData).subscribe({
      next: (response) => {
        alert('สมัครสมาชิกสำเร็จ!');
        // 3. เมื่อสมัครสำเร็จ ให้กลับไปยังหน้า IT 02-1 ตามโจทย์
        this.router.navigate(['/it02-1']);
      },
      error: (err) => {
        console.error(err);
        // แสดงข้อความผิดพลาดจาก Backend เช่น "User นี้มีอยู่ในระบบแล้ว"
        this.errorMessage = err.error?.message || 'เกิดข้อผิดพลาดในการสมัครสมาชิก';
      }
    });
  }

  // 4. ฟังก์ชันสำหรับกดย้อนกลับ
  goBack() {
    this.router.navigate(['/it02-1']);
  }
}