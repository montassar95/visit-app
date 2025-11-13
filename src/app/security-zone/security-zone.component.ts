import { Component, OnInit } from '@angular/core';
import { SecurityCenter } from '../model/securityCenter.model';
import { SecurityZone } from '../model/securityZone.model';
import { PrisonerVisitorService } from '../service/prisoner-visitor.service';

@Component({
  selector: "app-security-zone",
  templateUrl: "./security-zone.component.html",
  styleUrls: ["./security-zone.component.scss"],
})
export class SecurityZoneComponent implements OnInit {
  zones: SecurityZone[] = [];
  centers: SecurityCenter[] = [];

  selectedZoneId: number | null = null;

  newZone: string = "";
  newCenter: string = "";

  constructor(private service: PrisonerVisitorService) {}

  ngOnInit(): void {
    this.loadZones();
  }

  loadZones() {
    this.service.getAllZones().subscribe((data) => (this.zones = data));
  }

  loadCenters() {
    if (this.selectedZoneId) {
      this.service
        .getCentersByZone(this.selectedZoneId)
        .subscribe((data) => (this.centers = data));
    } else {
      this.centers = [];
    }
  }

  addZone() {
    if (this.newZone.trim()) {
      this.service.addZone({ name: this.newZone }).subscribe(() => {
        this.newZone = "";
        this.loadZones();
      });
    }
  }

  deleteZone(id: number) {
    this.service.deleteZone(id).subscribe(() => this.loadZones());
  }

  addCenter() {
    if (this.newCenter.trim() && this.selectedZoneId) {
      const center: SecurityCenter = {
        name: this.newCenter,
        zone: { id: this.selectedZoneId, name: "" },
      };
      this.service.addCenter(center).subscribe(() => {
        this.newCenter = "";
        this.loadCenters();
      });
    }
  }

  deleteCenter(id: number) {
    this.service.deleteCenter(id).subscribe(() => this.loadCenters());
  }
}
