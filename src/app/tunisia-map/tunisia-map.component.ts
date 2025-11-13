import { Component, OnInit } from "@angular/core";
import { regionsPaths } from "../model/regions-paths";

interface Prison {
  id: string;
  name: string;
  x: number;
  y: number;
  region: string;
}

@Component({
  selector: "app-tunisia-map",
  templateUrl: "./tunisia-map.component.html",
  styleUrls: ["./tunisia-map.component.scss"],
})
export class TunisiaMapComponent implements OnInit {
  selectedRegion: string | null = null;
  selectedRegionId: string | null = null;

  regionsPaths = regionsPaths;
  regionKeys = Object.keys(regionsPaths);

  prisons: Prison[] = [];

  tooltipText: string | null = null;
  tooltipX = 0;
  tooltipY = 0;
  tooltipPrison : string | null = null;

  ngOnInit(): void {
    this.loadPrisons();
  }

  /** Charger toutes les prisons à partir des régions */
  loadPrisons(): void {
    this.prisons = [];
    for (const regionKey of this.regionKeys) {
      const region = this.regionsPaths[regionKey];
      if (region.prisons) {
        region.prisons.forEach((prison) => {
          this.prisons.push({
            ...prison,
            region: regionKey,
          });
        });
      }
    }
  }

  /** Récupérer les paths d'une région */
  getRegionPaths(region: string) {
    return this.regionsPaths[region].paths;
  }

  /** Nom et ID région */
  getRegionName(region: string) {
    return this.regionsPaths[region].name;
  }

  getRegionId(region: string) {
    return this.regionsPaths[region].id;
  }

  /** Clic sur région */
  selectedRegionData: { name: string | null; id: string | null } = {
    name: null,
    id: null,
  };

  onRegionClick(region: string): void {
    // if (this.selectedRegionData.name === region) {
    //   // Si on reclique sur la même région → on la désélectionne
    //   this.selectedRegionData = { name: null, id: null };
    // } else {
    // Sinon → on met à jour l’objet
    this.selectedRegionData = {
      name: region,
      id: this.getRegionId(region),
    };
    // }
  }

  /** Tooltip : région ou prison */
  showTooltip(
    regionName: string,
    prisonName?: string,
    type?: string,
    event?: MouseEvent
  ) {
    if (prisonName) {
      this.tooltipText = prisonName;
       
      this.tooltipPrison = type;
    } else {
      this.tooltipText = regionName;
      this.tooltipPrison = null;
    }

    if (event) {
      this.tooltipX = event.clientX + 12;
      this.tooltipY = event.clientY + 12;
    }
  }

  hideTooltip() {
    this.tooltipText = null;
    this.tooltipPrison = null;
  }

  onMouseMove(event: MouseEvent) {
    if (this.tooltipText) {
      this.tooltipX = event.clientX + 12;
      this.tooltipY = event.clientY + 12;
    }
  }

  getPrisonsByRegion(regionName: string) {
    const regionEntry = Object.entries(this.regionsPaths).find(
      ([, value]) => value.name === regionName
    );
    return regionEntry ? regionEntry[1].prisons || [] : [];
  }
}
