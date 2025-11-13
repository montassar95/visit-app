import { BrowserModule } from "@angular/platform-browser";
import { LOCALE_ID, NgModule } from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { CommonModule, DatePipe } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { PrisonerVisitorComponent } from "./prisoner-visitor/prisoner-visitor.component";
import { ListPrisonersComponent } from "./list-prisoners/list-prisoners.component";
import { DateSelectComponent } from "./date-select/date-select.component";
import { CalendarComponent } from "./calendar/calendar.component";
import { MatDialogModule } from "@angular/material/dialog";
import { DateVisitSelectComponent } from "./date-visit-select/date-visit-select.component";
import { MatTableModule } from "@angular/material/table";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatPaginatorModule } from "@angular/material/paginator";
import { DayCardsComponent } from "./day-cards/day-cards.component";
import { MatCardModule } from "@angular/material/card";
import { TimeSlotsPopupComponent } from "./time-slots-popup/time-slots-popup.component";
import { MatSelectModule } from "@angular/material/select";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { SmsTimingComponent } from "./sms-timing/sms-timing.component";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { MatCheckboxModule, MatIconModule, MatTabsModule } from "@angular/material";
import { ListVerifiedComponent } from "./list-verified/list-verified.component";
import { LoginComponent } from "./auth/components/login/login.component";
import { AuthGuard } from "./auth/auth.guard";
import { AuthInterceptor } from "./auth/auth-interceptor";
import { UserService } from "./auth/services/user.service";
import { AppLayoutComponent } from "./app-layout/app-layout.component";
import { ListConfirmationComponent } from "./list-confirmation/list-confirmation.component";
import { MenuPrisonListComponent } from "./menu-prison-list/menu-prison-list.component";
import { UserManagementComponent } from "./user-management/user-management.component";
import { PrisonerVisitor } from "./model/prisoner-visitor.model";
import { DashboardComponent } from "./dashboard/dashboard.component";
import {
  CategoryService,
  ChartModule,
  ColumnSeriesService,
  LineSeriesService,
} from "@syncfusion/ej2-angular-charts";
import { HighchartsChartModule } from "highcharts-angular";
import { PrisonnierSanctionComponent } from "./prisonnier-sanction/prisonnier-sanction.component";
import { SanctionSelectComponent } from "./sanction-select/sanction-select.component";
import { PrisonerSanctionComponent } from "./prisoner-sanction/prisoner-sanction.component";
import { ListPrisonersAudienceComponent } from "./list-prisoners-audience/list-prisoners-audience.component";
import { AudienceSelectComponent } from "./audience-select/audience-select.component";
import { PrisonerAudienceComponent } from "./prisoner-audience/prisoner-audience.component";
import { ListPrisonersHospitalisationComponent } from "./list-prisoners-hospitalisation/list-prisoners-hospitalisation.component";
import { HospitalisationSelectComponent } from "./hospitalisation-select/hospitalisation-select.component";
import { PrisonerHospitalisationComponent } from "./prisoner-hospitalisation/prisoner-hospitalisation.component";
import { ListPrisonersDepotComponent } from "./list-prisoners-depot/list-prisoners-depot.component";
import { DepotSelectComponent } from "./depot-select/depot-select.component";
import { PrisonerDepotComponent } from "./prisoner-depot/prisoner-depot.component";
import { PrisonerInfoComponent } from "./prisoner-info/prisoner-info.component";
import { ListPrisonersManagementRoomComponent } from "./list-prisoners-management-room/list-prisoners-management-room.component";
import { PrisonerManagementRoomSelectComponent } from "./prisoner-management-room-select/prisoner-management-room-select.component";
import { PrisonerManagementRoomComponent } from "./prisoner-management-room/prisoner-management-room.component";
import { ListPrisonersReceptionComponent } from "./list-prisoners-reception/list-prisoners-reception.component";
import { PrisonerReceptionComponent } from "./prisoner-reception/prisoner-reception.component";
import { ListPrisonersWorkComponent } from "./list-prisoners-work/list-prisoners-work.component";
import { PrisonerWorkComponent } from "./prisoner-work/prisoner-work.component";
import { PrisonerChambreComponent } from './prisoner-chambre/prisoner-chambre.component';
import { SecurityZoneComponent } from './security-zone/security-zone.component';
import { SecurityNotificationPrintComponent } from './security-notification-print/security-notification-print.component';
import { PrisonerDepotLettreComponent } from './prisoner-depot-lettre/prisoner-depot-lettre.component';
import { PrisonerSmsHistoryComponent } from './prisoner-sms-history/prisoner-sms-history.component';
import { PrisonerDashboardComponent } from './prisoner-dashboard/prisoner-dashboard.component';
import { TunisiaMapComponent } from './tunisia-map/tunisia-map.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    LoginComponent,
    PrisonerVisitorComponent,
    ListPrisonersComponent,
    DateSelectComponent,
    DateVisitSelectComponent,
    CalendarComponent,
    DayCardsComponent,
    TimeSlotsPopupComponent,
    SmsTimingComponent,
    ListVerifiedComponent,
    AppLayoutComponent,
    ListConfirmationComponent,
    MenuPrisonListComponent,
    UserManagementComponent,
    DashboardComponent,
    PrisonnierSanctionComponent,
    SanctionSelectComponent,
    PrisonerSanctionComponent,
    ListPrisonersAudienceComponent,
    AudienceSelectComponent,
    PrisonerAudienceComponent,
    ListPrisonersHospitalisationComponent,
    HospitalisationSelectComponent,
    PrisonerHospitalisationComponent,
    ListPrisonersDepotComponent,
    DepotSelectComponent,
    PrisonerDepotComponent,
    PrisonerInfoComponent,
    ListPrisonersManagementRoomComponent,
    PrisonerManagementRoomSelectComponent,
    PrisonerManagementRoomComponent,
    ListPrisonersReceptionComponent,
    PrisonerReceptionComponent,
    ListPrisonersWorkComponent,
    PrisonerWorkComponent,
    PrisonerChambreComponent,
    SecurityZoneComponent,
    SecurityNotificationPrintComponent,
    PrisonerDepotLettreComponent,
    PrisonerSmsHistoryComponent,
    PrisonerDashboardComponent,
    TunisiaMapComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,

    ChartModule,
    HighchartsChartModule,

    MatDialogModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatCardModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatSlideToggleModule,
    MatCheckboxModule,
    MatTabsModule, // <-- ajoute le module ici
    MatIconModule,
  ],
  entryComponents: [
    CalendarComponent,
    TimeSlotsPopupComponent,
    ListVerifiedComponent,
    PrisonerVisitorComponent,
    PrisonerSanctionComponent,
    PrisonerAudienceComponent,
    PrisonerHospitalisationComponent,
    PrisonerDepotComponent,
    PrisonerManagementRoomComponent,
    PrisonerReceptionComponent,
    PrisonerWorkComponent,
    PrisonerDepotLettreComponent,
  ], // Add CalendarPopupComponent to entryComponents
  providers: [
    /*{ provide: LOCALE_ID, useValue: 'fr-FR' },
    AuthGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },*/
    UserService,
    DatePipe,
    CategoryService,
    ColumnSeriesService,
    LineSeriesService,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
