import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-it02-3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './it02-3.html',
  styleUrls: ['./it02-3.css']
})
export class It023Component implements OnInit {
  loggedInUser: string | null = '';
  loginTime: Date = new Date();

  constructor(private router: Router) {}

  ngOnInit(): void {
    // 1. ดึง Token และข้อมูลผู้ใช้จาก LocalStorage
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    // 2. ตรวจสอบเงื่อนไข (Validate Token แบบเบื้องต้นฝั่ง Client)
    if (!token || !username) {
      // ถ้าไม่มี Token ให้เตือนและเด้งกลับไปหน้า IT 02-1
      alert('เซสชั่นหมดอายุหรือยังไม่ได้เข้าสู่ระบบ กรุณาเข้าสู่ระบบอีกครั้ง');
      this.router.navigate(['/it02-1']);
      return;
    }

    // 3. ตรวจสอบโครงสร้าง JWT (เบื้องต้น)
    if (this.isTokenExpired(token)) {
      alert('Token หมดอายุการใช้งาน');
      this.onLogout();
      return;
    }

    // ถ้าผ่านเงื่อนไข ให้แสดงชื่อผู้ใช้งาน
    this.loggedInUser = username;
  }

  // ฟังก์ชันตรวจสอบ Token หมดอายุ (แบบ Simple)
  private isTokenExpired(token: string): boolean {
    try {
      const expiry = (JSON.parse(atob(token.split('.')[1]))).exp;
      return (Math.floor((new Date).getTime() / 1000)) >= expiry;
    } catch (e) {
      return true; // ถ้าถอดรหัสไม่ได้ให้ตีว่าหมดอายุ
    }
  }

  // 4. ฟังก์ชันออกจากระบบ
  onLogout() {
    // ล้างข้อมูลทั้งหมดใน LocalStorage
    localStorage.clear();
    // กลับไปยังหน้า IT 02-1
    this.router.navigate(['/it02-1']);
  }
}