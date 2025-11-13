// prisoner-info.component.ts
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-prisoner-info",
  templateUrl: "./prisoner-info.component.html",
  styleUrls: ["./prisoner-info.component.scss"],
})
export class PrisonerInfoComponent {
  @Input() prisonerForm!: FormGroup;
  @Input() photo!: string;
  @Input() isLoading: boolean = false;
  @Input() hasError: boolean = false;

  // Méthode pour formater le solde avec séparateur de milliers
  formatSolde(): string {
    if (
      !this.prisonerForm ||
      !this.prisonerForm.value ||
      !this.prisonerForm.value.soldeExistant
    ) {
      return "0 د.ت";
    }
    const solde = Number(this.prisonerForm.value.soldeExistant);
    if (isNaN(solde)) {
      return "0 د.ت";
    }
    // transforme 75100 -> "75,100 د.ت"
    return solde.toLocaleString("en-US") + " د.ت";
  }
}
