import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TimetableRoutingModule } from './timetable-routing.module';
import { ClassViewComponent } from './class-view/class-view.component';
import { TeacherViewComponent } from './teacher-view/teacher-view.component';
import { PrincipalViewComponent } from './principal-view/principal-view.component';
import { GeneratorComponent } from './generator/generator.component';


@NgModule({
  declarations: [
    ClassViewComponent,
    TeacherViewComponent,
    PrincipalViewComponent,
    GeneratorComponent
  ],
  imports: [
    CommonModule,
    TimetableRoutingModule
  ]
})
export class TimetableModule { }
