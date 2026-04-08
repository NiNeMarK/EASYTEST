import { Routes } from '@angular/router';
import { It021Component } from './components/it02-1/it02-1';
import { It022Component } from './components/it02-2/it02-2';
import { It023Component } from './components/it02-3/it02-3';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'it02-1', 
    pathMatch: 'full' 
  },
  { 
    path: 'it02-1', 
    component: It021Component,
    title: 'ลงชื่อเข้าใช้งาน - IT 02-1' 
  },
  { 
    path: 'it02-2', 
    component: It022Component,
    title: 'สมัครสมาชิก - IT 02-2' 
  },
  { 
    path: 'it02-3', 
    component: It023Component,
    title: 'ข้อมูลผู้ใช้งาน - IT 02-3'
    // ในอนาคตคุณสามารถเพิ่ม canActivate: [AuthGuard] ที่นี่เพื่อป้องกันการเข้าหน้าโดยไม่มี Token
  },
  { 
    path: '**', 
    redirectTo: 'it02-1' 
  } // กรณีพิมพ์ URL ผิดให้กลับไปหน้า Login
];