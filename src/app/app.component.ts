import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  demoGrid = [
    [
      { subject: 'Maths', teacher: 'Mrs. Ritu', type: 'math' },
      { subject: 'Science', teacher: 'Mr. Ravi', type: 'sci' },
      { subject: 'English', teacher: 'Ms. Pooja', type: 'eng' },
      { subject: 'Hindi', teacher: 'Mrs. Sapna', type: 'hin' },
      { subject: 'Maths', teacher: 'Mrs. Ritu', type: 'math' },
    ],
    [
      { subject: 'Science', teacher: 'Mr. Ravi', type: 'sci' },
      { subject: 'Maths', teacher: 'Mrs. Ritu', type: 'math' },
      { subject: 'S.St', teacher: 'Ms. Geeta', type: 'sst' },
      { subject: 'Science', teacher: 'Mr. Ravi', type: 'sci' },
      { subject: 'English', teacher: 'Ms. Pooja', type: 'eng' },
    ],
    [
      { subject: '🍽 LUNCH', teacher: '', type: 'break' },
      { subject: '🍽 LUNCH', teacher: '', type: 'break' },
      { subject: '🍽 LUNCH', teacher: '', type: 'break' },
      { subject: '🍽 LUNCH', teacher: '', type: 'break' },
      { subject: '🍽 LUNCH', teacher: '', type: 'break' },
    ],
    [
      { subject: 'English', teacher: 'Ms. Pooja', type: 'eng' },
      { subject: 'S.St', teacher: 'Ms. Geeta', type: 'sst' },
      { subject: 'Maths', teacher: 'Mrs. Ritu', type: 'math' },
      { subject: 'English', teacher: 'Ms. Pooja', type: 'eng' },
      { subject: 'Science', teacher: 'Mr. Ravi', type: 'sci' },
    ],
    [
      { subject: 'Hindi', teacher: 'Mrs. Sapna', type: 'hin' },
      { subject: 'English', teacher: 'Ms. Pooja', type: 'eng' },
      { subject: 'Science', teacher: 'Mr. Ravi', type: 'sci' },
      { subject: 'Maths', teacher: 'Mrs. Ritu', type: 'math' },
      { subject: 'S.St', teacher: 'Ms. Geeta', type: 'sst' },
    ],
  ];

  features = [
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      title: 'Teacher Management',
      desc: 'Add teachers, set their subjects, availability and manage workload across classes effortlessly.',
      bg: 'linear-gradient(135deg, #e8f4fd, #bde0f7)'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
      title: 'Smart Scheduling',
      desc: 'Auto-generates timetable using a constraint-based engine — no teacher appears in two places at once.',
      bg: 'linear-gradient(135deg, #fef9e7, #fdeaa8)'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
      title: 'Conflict Detection',
      desc: 'Real-time clash alerts for teacher double-booking, room conflicts, and period overloads.',
      bg: 'linear-gradient(135deg, #fce8e8, #f5b7b1)'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
      title: 'PDF Export',
      desc: 'Export class-wise, teacher-wise or master timetable as print-ready PDFs in one click.',
      bg: 'linear-gradient(135deg, #e8f8f0, #a9dfbf)'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
      title: 'Multiple Views',
      desc: 'Class view, Teacher view and Principal master view — all with different levels of access control.',
      bg: 'linear-gradient(135deg, #ede8fe, #c8b4f7)'
    },
    {
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>`,
      title: 'Cloud Ready',
      desc: 'Deploy on any cloud. Access from anywhere — school office, home or mobile device.',
      bg: 'linear-gradient(135deg, #e8f4fd, #85c1e9)'
    },
  ];

  steps = [
    {
      icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`,
      title: 'Add Teachers & Classes',
      desc: 'Enter your teachers, their subjects, and define all classes with sections.',
    },
    {
      icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      title: 'Set Periods & Breaks',
      desc: 'Configure daily time slots, break periods, number of periods per subject per week.',
    },
    {
      icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
      title: 'Assign Subjects',
      desc: 'Map each teacher to the subjects and classes they will teach for the academic year.',
    },
    {
      icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
      title: 'Generate & Export',
      desc: 'Hit Generate — get a fully conflict-free timetable. Export as PDF or view on screen.',
    },
  ];

  views = [
    {
      icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`,
      title: 'Teacher View',
      desc: 'Each teacher sees exactly which class, subject and period they are scheduled for, day by day.',
      tag: 'For Teachers'
    },
    {
      icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
      title: 'Class View',
      desc: 'Students and parents can see the complete weekly timetable for their specific class & section.',
      tag: 'For Students'
    },
    {
      icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
      title: 'Principal\'s Master View',
      desc: 'Full school-wide timetable matrix showing every teacher, class and period simultaneously.',
      tag: 'For Principal / Admin'
    },
  ];
}