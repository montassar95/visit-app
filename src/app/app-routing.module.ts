import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AppComponent } from "./app.component";
import { PrisonerVisitorComponent } from "./prisoner-visitor/prisoner-visitor.component";
import { ListPrisonersComponent } from "./list-prisoners/list-prisoners.component";
import { CalendarComponent } from "./calendar/calendar.component";
import { SmsTimingComponent } from "./sms-timing/sms-timing.component";
import { LoginComponent } from "./auth/components/login/login.component";
import { AppLayoutComponent } from "./app-layout/app-layout.component";
import { ListConfirmationComponent } from "./list-confirmation/list-confirmation.component";
import { UserManagementComponent } from "./user-management/user-management.component";
import { LocationStrategy, HashLocationStrategy } from "@angular/common";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { PrisonnierSanctionComponent } from "./prisonnier-sanction/prisonnier-sanction.component";
import { ListPrisonersAudienceComponent } from "./list-prisoners-audience/list-prisoners-audience.component";
import { ListPrisonersHospitalisationComponent } from "./list-prisoners-hospitalisation/list-prisoners-hospitalisation.component";
import { ListPrisonersDepotComponent } from "./list-prisoners-depot/list-prisoners-depot.component";
import { ListPrisonersManagementRoomComponent } from "./list-prisoners-management-room/list-prisoners-management-room.component";
import { ListPrisonersReceptionComponent } from "./list-prisoners-reception/list-prisoners-reception.component";
import { ListPrisonersWorkComponent } from "./list-prisoners-work/list-prisoners-work.component";
import { PrisonerChambreComponent } from "./prisoner-chambre/prisoner-chambre.component";
import { SecurityZoneComponent } from "./security-zone/security-zone.component";
import { PrisonerDashboardComponent } from "./prisoner-dashboard/prisoner-dashboard.component";
import { TunisiaMapComponent } from "./tunisia-map/tunisia-map.component";

const routes: Routes = [
  {
    path: "",
    component: AppLayoutComponent,
    children: [
      { path: "", redirectTo: "/login", pathMatch: "full" },

      {
        path: "tunisia",
        component: TunisiaMapComponent,
      },
      {
        path: "visitors-assign/:idPrisoner/:type",
        component: PrisonerVisitorComponent,
      },
      { path: "visitors-assign/:search", component: PrisonerVisitorComponent },
      { path: "prisoners-list/:type", component: ListPrisonersComponent },
      { path: "sms-timing", component: SmsTimingComponent },
      { path: "confirmation-list/:type", component: ListConfirmationComponent },
      { path: "charts", component: DashboardComponent },
      { path: "user-management", component: UserManagementComponent },
      { path: "calendar", component: CalendarComponent },
      { path: "prisonnier-sanction", component: PrisonnierSanctionComponent },
      {
        path: "prisonnier-audience",
        component: ListPrisonersAudienceComponent,
      },
      {
        path: "prisonnier-hospitalisation",
        component: ListPrisonersHospitalisationComponent,
      },
      {
        path: "prisonnier-depot/:type",
        component: ListPrisonersDepotComponent,
      },
      {
        path: "prisonnier-management-room",
        component: ListPrisonersManagementRoomComponent,
      },
      {
        path: "prisonnier-reception",
        component: ListPrisonersReceptionComponent,
      },
      {
        path: "prisonnier-work",
        component: ListPrisonersWorkComponent,
      },

      {
        path: "gestion-chambre",
        component: PrisonerChambreComponent,
      },
      {
        path: "gestion-security-zone",
        component: SecurityZoneComponent,
      },

      {
        path: "prisoner-dashboard",
        component: PrisonerDashboardComponent,
      },
    ],
  },
  { path: "login", component: LoginComponent, pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [{ provide: LocationStrategy, useClass: HashLocationStrategy }],
})
export class AppRoutingModule {}
