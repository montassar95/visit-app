import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Overlay } from "@angular/cdk/overlay";
import { PrisonerVisitorService } from "../service/prisoner-visitor.service";
import { Prison } from "../model/prison.model";
import { SanctionDto } from "../model/sanctionDto.model";
import { Participant } from "../model/participant.model";
import { Rapporteur } from "../model/rapporteur.model";

import { Chambre } from "../model/chambre.model";
import { TypeSanction } from "../model/typeSanction.model";
import { RaisonSanction } from "../model/raisonSanction.model";
import { SanctionTypeDuree } from "../model/sanctionTypeDuree.model";

@Component({
  selector: "app-prisoner-sanction",
  templateUrl: "./prisoner-sanction.component.html",
  styleUrls: ["./prisoner-sanction.component.scss"],
})
export class PrisonerSanctionComponent implements OnInit {
  idPrisoner: string;
  type: number;
  prisonerForm: FormGroup;
  sanctionForm: FormGroup;
  prison: Prison = { codeGouvernorat: null, codePrison: null, name: null };
  photo: string;
  isLoading = false;
  hasError = false;

  // Listes dynamiques depuis le backend
  typeSanctionList: TypeSanction[] = [];
  raisonSanctionList: RaisonSanction[] = [];
  chambreIsolementList: Chambre[] = [];
  chambreTransfertList: Chambre[] = [];

  // Sélections
  selectedRaison: any = null;
  selectedTypeSanction: any = null;
  // Fonction pour comparer les objets par id
  compareById(o1: any, o2: any) {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  raisonsSanction: any[] = [];

  participants: Participant[] = [];
  newParticipant: Participant = { codeResidence: "", nom: "", prenom: "" };

  rapporteurs: Rapporteur[] = [];
  newRapporteur: Rapporteur = { numeroAdministartif: "", nom: "", prenom: "" };

  sanctions: SanctionDto[] = [];

  dureeTypeSanction: number = null;

  showForm: boolean = false; // false = caché par défaut
  editingId: number | null = null; // garde l'ID de la sanction si en mode édition
  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.sanctionForm.reset();
      this.editingId = null;
    }
  }
  onSubmit() {
    if (this.sanctionForm.invalid) return;

    if (this.editingId) {
      this.updateSanction();
    } else {
      this.addSanction();
    }
  }
  constructor(
    private fb: FormBuilder,
    private prisonerVisitorService: PrisonerVisitorService,
    private overlay: Overlay,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.loadDialogData();
    if (this.idPrisoner) this.loadPrisoner();
    this.loadSanctions();
    this.loadListsFromBackend();
  }

  initForms() {
    this.prisonerForm = this.fb.group({
      idPrisoner: [null, Validators.required],
      firstName: [null],
      fatherName: [null],
      grandFatherName: [null],
      lastName: [null],
      codeGouvernorat: [null],
      codePrison: [null],
      namePrison: [null],
      codeResidance: [null],
      anneeResidance: [null],
      statutResidance: [null],
      numDetention: [null],
      eventDate: [null],
      etat: [null],
      codeNationalite: [null],
      affaires: [null],
      room: [null],
    });

    this.sanctionForm = this.fb.group({
      dateConseil: [null, Validators.required],
      numeroReference: [null],
      jourIncident: [null],
      sanctionText: [null],
      infractionText: [null],
      chambreIsolement: [null],
      chambreTransfert: [null],
      raisonsSanction: this.fb.array([]),
      typesSanction: this.fb.array([]),
      participants: this.fb.array([]),
      rapporteurs: this.fb.array([]),
    });
  }

  get raisonsSanctionFA() {
    return this.sanctionForm.get("raisonsSanction") as FormArray;
  }
  get typesSanctionFA() {
    return this.sanctionForm.get("typesSanction") as FormArray;
  }
  get participantsFA() {
    return this.sanctionForm.get("participants") as FormArray;
  }
  get rapporteursFA() {
    return this.sanctionForm.get("rapporteurs") as FormArray;
  }

  loadDialogData() {
    const dialogData = this.data as { idPrisoner: string; type: number };
    this.idPrisoner = dialogData.idPrisoner;
    this.type = dialogData.type;
  }

  // -------------------- BACKEND CALLS --------------------
  loadListsFromBackend() {
    // Types de sanction
    this.prisonerVisitorService.getTypeSanctions().subscribe({
      next: (data) => (this.typeSanctionList = data),
      error: (err) => console.error("Erreur getTypeSanctions", err),
    });

    // Raisons de sanction
    this.prisonerVisitorService.getRaisonSanctions().subscribe({
      next: (data) => (this.raisonSanctionList = data),
      error: (err) => console.error("Erreur getRaisonSanctions", err),
    });

    // Chambres Isolement
    this.prisonerVisitorService
      .getChambres(
        "ISOLEMENT",
        this.prison.codeGouvernorat,
        this.prison.codePrison
      )
      .subscribe({
        next: (data) => (this.chambreIsolementList = data),
        error: (err) => console.error("Erreur getChambres isolement", err),
      });

    // Chambres Transfert
    this.prisonerVisitorService
      .getChambres(
        "TRANSFERT",
        this.prison.codeGouvernorat,
        this.prison.codePrison
      )
      .subscribe({
        next: (data) => (this.chambreTransfertList = data),
        error: (err) => console.error("Erreur getChambres transfert", err),
      });
  }

  loadPrisoner() {
    this.isLoading = true;
    this.prisonerVisitorService
      .getPrisonerFromPenal(this.idPrisoner)
      .subscribe({
        next: (data) => {
          this.isLoading = false;
          if (data) {
            this.populatePrisonerForm(data);
            const codeImage =   this.prisonerVisitorService.buildCodeImage (
              data.codeGouvernorat,
              data.codePrison,
              data.eventDate,
              data.codeResidance
            );
            this.getPhoto(codeImage);
            // Recharger chambres avec les bons codes
            this.loadListsFromBackend();
          }
        },
        error: () => {
          this.isLoading = false;
          this.hasError = true;
        },
      });
  }

  populatePrisonerForm(data: any) {
    this.prisonerForm.patchValue(data, { emitEvent: false });
    if (data.codeGouvernorat && data.codePrison && data.namePrison) {
      this.prison = {
        codeGouvernorat: data.codeGouvernorat,
        codePrison: data.codePrison,
        name: data.namePrison,
      };
    }
  }

  getPhoto(codeImage: string) {
    this.prisonerVisitorService.trouverAmenPhoto(codeImage).subscribe({
      next: (photoData) => {
        if (photoData && photoData.result && photoData.result.image) {
          this.photo = "data:image/jpeg;base64," + photoData.result.image;
        } else {
          this.photo = "assets/cameraa.png";
        }
      },
      error: () => (this.photo = "assets/cameraa.png"),
    });
  }

 

  // -------------------- LISTES --------------------
  addRaison() {
    if (this.selectedRaison) {
      this.raisonsSanctionFA.push(this.fb.control(this.selectedRaison));
      this.selectedRaison = null;
    }
  }

  removeRaison(index: number) {
    this.raisonsSanctionFA.removeAt(index);
  }

  addTypeSanction() {
    if (this.selectedTypeSanction) {
      this.typesSanctionFA.push(
        this.fb.group({
          type: this.selectedTypeSanction,
          duree: this.dureeTypeSanction,
        })
      );
      this.selectedTypeSanction = null;
      this.dureeTypeSanction = null;
    }
  }
  removeTypeSanction(index: number) {
    this.typesSanctionFA.removeAt(index);
  }

  addParticipant() {
    if (
      this.newParticipant.codeResidence.trim() &&
      this.newParticipant.nom.trim() &&
      this.newParticipant.prenom.trim()
    ) {
      this.participantsFA.push(this.fb.group({ ...this.newParticipant }));
      this.newParticipant = { codeResidence: "", nom: "", prenom: "" };
    }
  }
  removeParticipant(index: number) {
    this.participantsFA.removeAt(index);
  }

  addRapporteur() {
    if (
      this.newRapporteur.numeroAdministartif.trim() &&
      this.newRapporteur.nom.trim() &&
      this.newRapporteur.prenom.trim()
    ) {
      this.rapporteursFA.push(this.fb.group({ ...this.newRapporteur }));
      this.newRapporteur = { numeroAdministartif: "", nom: "", prenom: "" };
    }
  }
  removeRapporteur(index: number) {
    this.rapporteursFA.removeAt(index);
  }

  // -------------------- SANCTIONS --------------------

  isSaving: boolean = false; // spinner actif pendant la requête
  saveMessage: string = ""; // message de succès ou d'erreur
  showSaveMessage: boolean = false;

  addSanction() {
    if (this.sanctionForm.valid) {
      const prisoner = this.prisonerForm.value;
      const form = this.sanctionForm.value;

      const sanction: SanctionDto = {
        prisonerId: prisoner.idPrisoner,
        firstName: prisoner.firstName,
        fatherName: prisoner.fatherName,
        grandFatherName: prisoner.grandFatherName,
        lastName: prisoner.lastName,
        codeNationalite: prisoner.codeNationalite,
        codeGouvernorat: prisoner.codeGouvernorat,
        codePrison: prisoner.codePrison,
        namePrison: prisoner.namePrison,
        codeResidance: prisoner.codeResidance,
        anneeResidance: prisoner.anneeResidance,
        dateDebutResidance: prisoner.eventDate,
        dateConseil: form.dateConseil,
        numeroReference: form.numeroReference,
        jourIncident: form.jourIncident,
        sanctionText: form.sanctionText,
        infractionText: form.infractionText,
        chambreIsolement: form.chambreIsolement,
        chambreTransfert: form.chambreTransfert,
        sanctionParticipants: this.participantsFA.value.map((p) => ({
          codeResidance: p.codeResidence,
          nom: p.nom,
          prenom: p.prenom,
        })),
        sanctionRapporteurs: this.rapporteursFA.value.map((r) => ({
          numeroAdministratif: r.numeroAdministartif,
          nom: r.nom,
          prenom: r.prenom,
        })),
        sanctionTypeSanctionDuree: this.typesSanctionFA.value.map((t) => ({
          typeSanction: t.type,
          duree: t.duree,
        })),
        sanctionRaisonsSanction: this.raisonsSanctionFA.value.map((r) => ({
          id: r.id,
          label: r.label,
        })),
      };

      // Activer le spinner et message
      this.isSaving = true;
      this.showSaveMessage = true;
      this.saveMessage = "جاري حفظ العقوبة... ⏳";

      this.prisonerVisitorService.saveSanction(sanction).subscribe({
        next: () => {
          this.isSaving = false;
          this.saveMessage = "✅ تم حفظ العقوبة بنجاح";
          this.loadSanctions();
          this.sanctionForm.reset();
          this.raisonsSanction = [];
          this.participants = [];
          this.rapporteurs = [];
          this.showForm = false;

          setTimeout(() => (this.showSaveMessage = false), 2000); // masquer après 2s
        },
        error: (err) => {
          this.isSaving = false;
          this.saveMessage = "❌ حدث خطأ أثناء الحفظ";
          console.error("Erreur lors de la sauvegarde de la sanction", err);
          setTimeout(() => (this.showSaveMessage = false), 2000);
        },
      });
    }
  }

  loadSanctions() {
    if (!this.idPrisoner) return;

    this.prisonerVisitorService
      .getSanctionsByPrisoner(this.idPrisoner)
      .subscribe({
        next: (data: SanctionDto[]) => {
          this.sanctions = data;
          console.log("Sanctions récupérées :", this.sanctions);
        },
        error: (err) => {
          console.error("Erreur lors de la récupération des sanctions", err);
        },
      });
  }

  // editSanction(sanction: SanctionDto) {
  //   // Patch les valeurs principales
  //   this.sanctionForm.patchValue({
  //     dateConseil: sanction.dateConseil,
  //     numeroReference: sanction.numeroReference,
  //     jourIncident: sanction.jourIncident,
  //     sanctionText: sanction.sanctionText,
  //     infractionText: sanction.infractionText,
  //     chambreIsolement: this.chambreIsolementList.find(
  //       (c) => c.id === sanction.chambreIsolement.id
  //     ),
  //     chambreTransfert: this.chambreTransfertList.find(
  //       (c) => c.id === sanction.chambreTransfert.id
  //     ),
  //   });

  //   // Réinitialiser les FormArray
  //   this.raisonsSanctionFA.clear();
  //   this.typesSanctionFA.clear();
  //   this.participantsFA.clear();
  //   this.rapporteursFA.clear();

  //   // Remplir Raisons
  //   sanction.sanctionRaisonsSanction.forEach((r) => {
  //     this.raisonsSanctionFA.push(this.fb.control(r));
  //   });

  //   // Remplir Types + Durée
  //   sanction.sanctionTypeSanctionDuree.forEach((t) => {
  //     const typeObj = this.typeSanctionList.find(
  //       (ts) => ts.id === t.typeSanctionId
  //     );
  //     if (typeObj) {
  //       this.typesSanctionFA.push(
  //         this.fb.group({
  //           type: typeObj,
  //           duree: t.duree,
  //         })
  //       );
  //     }
  //   });

  //   // Participants
  //   sanction.sanctionParticipants.forEach((p) => {
  //     this.participantsFA.push(this.fb.group(p));
  //   });

  //   // Rapporteurs
  //   sanction.sanctionRapporteurs.forEach((r) => {
  //     this.rapporteursFA.push(
  //       this.fb.group({
  //         numeroAdministratif: r.numeroAdministartif,
  //         nom: r.nom,
  //         prenom: r.prenom,
  //       })
  //     );
  //   });

  //   // ✅ Stocker l’ID pour l’update
  //   this.editingId = sanction.id;
  // }
  editSanction(sanction: SanctionDto) {
    // Patch les valeurs principales
    this.sanctionForm.patchValue({
      dateConseil: sanction.dateConseil,
      numeroReference: sanction.numeroReference,
      jourIncident: sanction.jourIncident,
      sanctionText: sanction.sanctionText,
      infractionText: sanction.infractionText,
      chambreIsolement: sanction.chambreIsolement,
      chambreTransfert: sanction.chambreTransfert,
    });
    this.sanctionForm.patchValue({
      chambreIsolement: this.chambreIsolementList.find(
        (c) => c.id === sanction.chambreIsolement.id
      ),
      chambreTransfert: this.chambreTransfertList.find(
        (c) => c.id === sanction.chambreTransfert.id
      ),
    });

    // Réinitialiser les FormArray
    this.raisonsSanctionFA.clear();
    this.typesSanctionFA.clear();
    this.participantsFA.clear();
    this.rapporteursFA.clear();

    // Remplir Raisons
    sanction.sanctionRaisonsSanction.forEach((r) => {
      this.raisonsSanctionFA.push(this.fb.control(r));
    });

    // Remplir Types + Durée

    console.log("sanctionTypeSanctionDuree ");
    console.log(sanction.sanctionTypeSanctionDuree);

    console.log("typeSanctionList ");
    console.log(this.typeSanctionList);

    // Remplir Types + Durée
    sanction.sanctionTypeSanctionDuree.forEach((t) => {
      const typeObj = this.typeSanctionList.find(
        (ts) => ts.id === t.typeSanction.id
      );
      if (typeObj) {
        this.typesSanctionFA.push(
          this.fb.group({
            type: typeObj,
            duree: t.duree,
          })
        );
      }
    });

    // Participants
    sanction.sanctionParticipants.forEach((p) => {
      this.participantsFA.push(this.fb.group(p));
    });

    // Rapporteurs
    sanction.sanctionRapporteurs.forEach((r) => {
      this.rapporteursFA.push(
        this.fb.group({
          numeroAdministratif: r.numeroAdministartif,
          nom: r.nom,
          prenom: r.prenom,
        })
      );
    });

    // Stocker l'id sanction (si besoin update côté backend)
    // (this.sanctionForm as any).editingId = sanction.id;
    // ✅ Stocker l’ID pour l’update
    this.editingId = sanction.id;
    this.showForm = true; // afficher le formulaire
  }
  updateSanction() {
    if (this.sanctionForm.valid) {
      const prisoner = this.prisonerForm.value;
      const form = this.sanctionForm.value;

      const sanctionId = (this.sanctionForm as any).editingId;

      if (!sanctionId) {
        console.error("Aucune sanction sélectionnée pour la mise à jour !");
        return;
      }

      const sanction: SanctionDto = {
        id: sanctionId, // ✅ important pour update
        prisonerId: prisoner.idPrisoner,
        firstName: prisoner.firstName,
        fatherName: prisoner.fatherName,
        grandFatherName: prisoner.grandFatherName,
        lastName: prisoner.lastName,
        codeNationalite: prisoner.codeNationalite,
        codeGouvernorat: prisoner.codeGouvernorat,
        codePrison: prisoner.codePrison,
        namePrison: prisoner.namePrison,
        codeResidance: prisoner.codeResidance,
        anneeResidance: prisoner.anneeResidance,
        dateDebutResidance: prisoner.eventDate,
        dateConseil: form.dateConseil,
        numeroReference: form.numeroReference,
        jourIncident: form.jourIncident,
        sanctionText: form.sanctionText,
        infractionText: form.infractionText,
        chambreIsolement: form.chambreIsolement,
        chambreTransfert: form.chambreTransfert,
        sanctionParticipants: this.participantsFA.value.map((p) => ({
          codeResidance: p.codeResidence,
          nom: p.nom,
          prenom: p.prenom,
        })),
        sanctionRapporteurs: this.rapporteursFA.value.map((r) => ({
          numeroAdministratif: r.numeroAdministartif,
          nom: r.nom,
          prenom: r.prenom,
        })),
        sanctionTypeSanctionDuree: this.typesSanctionFA.value.map((t) => ({
          typeSanctionId: t.type.id,
          label: t.type.label,
          duree: t.duree,
        })),
        sanctionRaisonsSanction: this.raisonsSanctionFA.value.map((r) => ({
          id: r.id,
          label: r.label,
        })),
      };

      console.log("Sanction à mettre à jour : ", sanction);

      // this.prisonerVisitorService.updateSanction(sanction).subscribe({
      //   next: () => {
      //     this.loadSanctions(); // recharge la liste
      //     this.sanctionForm.reset();
      //     this.raisonsSanctionFA.clear();
      //     this.typesSanctionFA.clear();
      //     this.participantsFA.clear();
      //     this.rapporteursFA.clear();
      //     delete (this.sanctionForm as any).editingId; // supprime l'id d'édition
      //   },
      //   error: (err) =>
      //     console.error("Erreur lors de la mise à jour de la sanction", err),
      // });
    }
  }

  showTypeSanctionDialog = false;

  // Ouvrir le popup
  openTypeSanctionDialog() {
    this.showTypeSanctionDialog = true;
  }

  // Fermer le popup
  closeTypeSanctionDialog() {
    this.showTypeSanctionDialog = false;
  }

  // Confirmer et ajouter la sanction
  confirmTypeSanction() {
    if (this.selectedTypeSanction && this.dureeTypeSanction) {
      this.addTypeSanction(); // ta fonction existante
      this.closeTypeSanctionDialog();
    } else {
      alert("Veuillez remplir tous les champs");
    }
  }

  showRaisonDialog = false;

  // Ouvrir le popup
  openRaisonDialog() {
    this.showRaisonDialog = true;
  }

  // Fermer le popup
  closeRaisonDialog() {
    this.showRaisonDialog = false;
  }

  // Confirmer et ajouter la raison
  confirmRaison() {
    if (this.selectedRaison) {
      this.addRaison(); // ta fonction existante
      this.closeRaisonDialog();
    } else {
      alert("Veuillez choisir une raison");
    }
  }

  showRapporteurDialog = false;

  openRapporteurDialog() {
    this.showRapporteurDialog = true;
  }

  closeRapporteurDialog() {
    this.showRapporteurDialog = false;
  }

  confirmRapporteur() {
    if (
      this.newRapporteur.numeroAdministartif &&
      this.newRapporteur.nom &&
      this.newRapporteur.prenom
    ) {
      this.addRapporteur(); // ta fonction existante
      this.closeRapporteurDialog();
    } else {
      alert("Veuillez remplir tous les champs");
    }
  }

  showParticipantDialog = false;

  openParticipantDialog() {
    this.showParticipantDialog = true;
  }

  closeParticipantDialog() {
    this.showParticipantDialog = false;
  }

  confirmParticipant() {
    if (
      this.newParticipant.codeResidence &&
      this.newParticipant.nom &&
      this.newParticipant.prenom
    ) {
      this.addParticipant(); // ta fonction existante
      this.closeParticipantDialog();
    } else {
      alert("Veuillez remplir tous les champs");
    }
  }
}
