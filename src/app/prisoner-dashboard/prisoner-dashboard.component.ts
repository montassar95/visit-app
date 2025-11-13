import { Component, Input, OnInit, SimpleChanges } from "@angular/core";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { trigger, transition, style, animate } from "@angular/animations";

interface StatItem {
  id: number;
  name: string;
  level: "prison" | "centre" | "complexe" | "pavillon" | "chambre";
  totalFromApi?: number;

  compteHier?: number; // حساب الأمس
  nombreEntrants?: number; // الدخلون
  nombreSortants?: number; // الخارجون
  compteAujourdhui?: number; // حساب اليوم
  type: string;
}

@Component({
  selector: "app-prisoner-dashboard",
  templateUrl: "./prisoner-dashboard.component.html",
  styleUrls: ["./prisoner-dashboard.component.scss"],
  animations: [
    trigger("fadeSlide", [
      transition(":enter", [
        style({ opacity: 0, transform: "translateY(20px) scale(0.95)" }),
        animate(
          "400ms ease-out",
          style({ opacity: 1, transform: "translateY(0) scale(1)" })
        ),
      ]),
      transition(":leave", [
        animate(
          "300ms ease-in",
          style({ opacity: 0, transform: "translateY(-20px) scale(0.9)" })
        ),
      ]),
    ]),
  ],
})
export class PrisonerDashboardComponent implements OnInit {
  @Input() selectedRegionData: { name: string | null; id: string | null } = {
    name: null,
    id: null,
  };
  items: StatItem[] = [];
  levelStack: StatItem[] = [];
  title = "الهيئة العامة للسجون والإصلاح";
  levelLabels = {
    prison: "  سجن",
    centre: "  مركز",
    complexe: "  مجمع",
    pavillon: "  جناح",
    chambre: "  غرفة",
  };

  selectedDate: string;

  constructor(private service: PrisonerVisitorService) {}

  ngOnInit(): void {
    //this.loadPrisons();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes["selectedRegionData"] && this.selectedRegionData.id) {
      this.loadPrisons(this.selectedRegionData.id);
    }
  }

  onDateChange() {
    console.log("Date sélectionnée :", this.selectedDate);
    // tu peux rafraîchir les données selon la date ici
  }
  /** Charger les prisons, optionnellement filtrées par gouvernorat */
  loadPrisons(gouvId?: string) {
    console.log(gouvId);

    this.levelStack = [];
    this.service
      .getAllPrisonsLocalWithTotal(this.selectedDate)
      .subscribe((res: any[]) => {
        let prisons = res;
        if (gouvId) {
          prisons = res.filter((p) => p.codeGou === gouvId);
        }
        this.items = prisons.map((p) => ({
          id: p.id,
          name: p.name,
          level: "prison",
          codeGou: p.codeGou,
          totalFromApi: p.compteAujourdhui,
          type: p.type,
        }));
        console.log(this.items);
        // this.updateTitle();
        this.animateTotal(this.items);
      });
  }

  /** Entrer dans un niveau */
  enterLevel(item: StatItem) {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // 🔹 Vérifier s’il existe déjà un niveau identique (même level)
    const sameLevelIndex = this.levelStack.findIndex(
      (lvl) => lvl.level === item.level
    );

    if (sameLevelIndex !== -1) {
      // ➤ Remplacer l’élément existant du même niveau
      this.levelStack[sameLevelIndex] = item;
      // ➤ Supprimer tout ce qui est après ce niveau
      this.levelStack = this.levelStack.slice(0, sameLevelIndex + 1);
    } else {
      // ➤ Ajouter un nouveau niveau s’il n’existe pas encore
      this.levelStack.push(item);
    }

    const loadNext = (level: string, id: number) => {
      switch (level) {
        case "prison":
          this.service
            .getCentresByPrisonWithTotal(this.selectedDate,id)
            .subscribe((data) => {
              if (!data || data.length === 0) return;
              if (data.length === 1) {
                loadNext("centre", data[0].id);
                return;
              }
              this.items = data.map((c) => ({
                id: c.id,
                name: c.name,
                level: "centre",
                totalFromApi: c.compteAujourdhui,
                type: "",
              }));
              // this.updateTitle();
              this.animateTotal(this.items);
            });
          break;

        case "centre":
          this.service
            .getComplexesByCentreWithTotal(this.selectedDate,id)
            .subscribe((data) => {
              if (!data || data.length === 0) return;
              if (data.length === 1) {
                loadNext("complexe", data[0].id);
                return;
              }
              this.items = data.map((c) => ({
                id: c.id,
                name: c.name,
                level: "complexe",
                totalFromApi: c.compteAujourdhui,
                type: "",
              }));
              // this.updateTitle();
              this.animateTotal(this.items);
            });
          break;

        case "complexe":
          this.service
            .getPavillonsByComplexeWithTotal(this.selectedDate,id)
            .subscribe((data) => {
              if (!data || data.length === 0) return;
              if (data.length === 1) {
                loadNext("pavillon", data[0].id);
                return;
              }
              this.items = data.map((p) => ({
                id: p.id,
                name: p.name,
                level: "pavillon",
                totalFromApi: p.compteAujourdhui,
                type: "",
              }));
              // this.updateTitle();
              this.animateTotal(this.items);
            });
          break;

        case "pavillon":
          this.service
            .getChambresByPavillonWithTotal(this.selectedDate,id)
            .subscribe((data) => {
              if (!data || data.length === 0) return;
              this.items = data.map((c) => ({
                id: c.id,
                name: c.name,
                level: "chambre",
                totalFromApi: c.compteAujourdhui,
                type: "",
              }));
              // this.updateTitle();
              this.animateTotal(this.items);
            });
          break;
      }
    };

    loadNext(item.level, item.id);
  }

  /** Bouton retour */

  /** Mettre à jour le titre avec le chemin complet */
  /** Mettre à jour le titre avec le chemin complet et les préfixes */
  // updateTitle() {
  //   if (this.levelStack.length === 0) {
  //     this.title = this.selectedGouvernoratId
  //       ? `السجون في ${this.selectedGouvernoratId}`
  //       : "الهيئة العامة للسجون والإصلاح";
  //   } else {
  //     const levelPrefix: { [key: string]: string } = {
  //       prison: "🏢 سجن",
  //       centre: "🏛️ مركز",
  //       complexe: "🏗️ مجمع",
  //       pavillon: "🏠 جناح",
  //       chambre: "🚪 غرفة",
  //     };

  //     this.title = this.levelStack
  //       .map((i) => `${levelPrefix[i.level]}: ${i.name}`)
  //       .join(" ⬅   "); // icône flèche pour la séparation
  //   }
  // }

  /** Animation du total */
  animateTotal(items: StatItem[]) {
    items.forEach((item) => {
      item.compteAujourdhui = 0;
      const final = item.totalFromApi || 0;
      let current = 0;
      const interval = setInterval(() => {
        current += Math.ceil(final / 20);
        if (current >= final) {
          current = final;
          clearInterval(interval);
        }
        item.compteAujourdhui = current;
      }, 50);
    });
  }
}
