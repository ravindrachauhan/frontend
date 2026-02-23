import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SetupRoutingModule } from './setup-routing.module';
import { TeachersComponent } from './teachers/teachers.component';
import { ClassesComponent } from './classes/classes.component';
import { SubjectsComponent } from './subjects/subjects.component';
import { TimeslotsComponent } from './timeslots/timeslots.component';
import { AssignmentsComponent } from './assignments/assignments.component';


@NgModule({
  declarations: [
    TeachersComponent,
    ClassesComponent,
    SubjectsComponent,
    TimeslotsComponent,
    AssignmentsComponent
  ],
  imports: [
    CommonModule,
    SetupRoutingModule
  ]
})
export class SetupModule { }
