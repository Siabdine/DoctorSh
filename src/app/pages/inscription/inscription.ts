// inscription.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-linear-to-br from-emerald-600 to-emerald-800 py-8 px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto">
        <div class="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12 animate-fadeIn">
          
          <!-- En-tête -->
          <div class="text-center mb-8 lg:mb-12">
            <h1 class="text-3xl lg:text-4xl font-bold text-emerald-700 mb-2">Créer un compte</h1>
            <p class="text-gray-600">Complétez les informations pour vous inscrire</p>
          </div>

          <!-- Barre de progression -->
          <div class="flex items-center justify-between mb-8 lg:mb-12 px-4">
            <!-- Étape 1 -->
            <div class="flex flex-col items-center relative z-10">
              <div [class]="'w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg transition-all duration-300 ' + 
                          (currentStep >= 1 ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' : 'bg-gray-200 text-gray-400')">
                1
              </div>
              <span class="hidden sm:block mt-2 text-sm font-medium" 
                    [class]="currentStep >= 1 ? 'text-emerald-600' : 'text-gray-400'">
                Informations
              </span>
            </div>

            <!-- Ligne 1 -->
            <div class="flex-1 h-1 mx-4 transition-all duration-300"
                 [class]="currentStep > 1 ? 'bg-emerald-600' : 'bg-gray-200'"></div>

            <!-- Étape 2 -->
            <div class="flex flex-col items-center relative z-10">
              <div [class]="'w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg transition-all duration-300 ' + 
                          (currentStep >= 2 ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' : 'bg-gray-200 text-gray-400')">
                2
              </div>
              <span class="hidden sm:block mt-2 text-sm font-medium" 
                    [class]="currentStep >= 2 ? 'text-emerald-600' : 'text-gray-400'">
                Compte
              </span>
            </div>

            <!-- Ligne 2 -->
            <div class="flex-1 h-1 mx-4 transition-all duration-300"
                 [class]="currentStep > 2 ? 'bg-emerald-600' : 'bg-gray-200'"></div>

            <!-- Étape 3 -->
            <div class="flex flex-col items-center relative z-10">
              <div [class]="'w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg transition-all duration-300 ' + 
                          (currentStep >= 3 ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' : 'bg-gray-200 text-gray-400')">
                3
              </div>
              <span class="hidden sm:block mt-2 text-sm font-medium" 
                    [class]="currentStep >= 3 ? 'text-emerald-600' : 'text-gray-400'">
                Rôle
              </span>
            </div>
          </div>

          <!-- Formulaire -->
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            
            <!-- Étape 1: Informations personnelles -->
            <div *ngIf="currentStep === 1" class="animate-slideIn">
              <h2 class="text-2xl font-semibold text-gray-800 mb-6">Informations personnelles</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                  <input type="text" 
                         formControlName="nom" 
                         placeholder="Votre nom"
                         class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
                  <span *ngIf="form.get('nom')?.touched && form.get('nom')?.invalid" 
                        class="text-red-500 text-sm mt-1 block">
                    {{ getFieldError('nom') }}
                  </span>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                  <input type="text" 
                         formControlName="prenom" 
                         placeholder="Votre prénom"
                         class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
                  <span *ngIf="form.get('prenom')?.touched && form.get('prenom')?.invalid" 
                        class="text-red-500 text-sm mt-1 block">
                    {{ getFieldError('prenom') }}
                  </span>
                </div>
              </div>

              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone *</label>
                <input type="tel" 
                       formControlName="telephone" 
                       placeholder="Ex: 0612345678"
                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
                <span *ngIf="form.get('telephone')?.touched && form.get('telephone')?.invalid" 
                      class="text-red-500 text-sm mt-1 block">
                  {{ getFieldError('telephone') }}
                </span>
              </div>

              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
                <input type="date" 
                       formControlName="date_naissance"
                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
              </div>
            </div>

            <!-- Étape 2: Compte -->
            <div *ngIf="currentStep === 2" class="animate-slideIn">
              <h2 class="text-2xl font-semibold text-gray-800 mb-6">Informations de compte</h2>
              
              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input type="email" 
                       formControlName="email" 
                       placeholder="votre@email.com"
                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
                <span *ngIf="form.get('email')?.touched && form.get('email')?.invalid" 
                      class="text-red-500 text-sm mt-1 block">
                  {{ getFieldError('email') }}
                </span>
              </div>

              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe *</label>
                <input type="password" 
                       formControlName="mot_de_passe" 
                       placeholder="••••••••"
                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
                <span *ngIf="form.get('mot_de_passe')?.touched && form.get('mot_de_passe')?.invalid" 
                      class="text-red-500 text-sm mt-1 block">
                  {{ getFieldError('mot_de_passe') }}
                </span>
              </div>

              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe *</label>
                <input type="password" 
                       formControlName="confirm_password" 
                       placeholder="••••••••"
                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
                <span *ngIf="form.get('confirm_password')?.touched && !passwordsMatch" 
                      class="text-red-500 text-sm mt-1 block">
                  Les mots de passe ne correspondent pas
                </span>
              </div>
            </div>

            <!-- Étape 3: Rôle -->
            <div *ngIf="currentStep === 3" class="animate-slideIn">
              <h2 class="text-2xl font-semibold text-gray-800 mb-6">Type de compte</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div (click)="onRoleChange('Patient')"
                     [class]="'p-6 border-2 rounded-xl cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ' +
                             (form.get('role')?.value === 'Patient' ? 'border-emerald-600 bg-emerald-50 shadow-lg' : 'border-gray-200 hover:border-emerald-600')">
                  <div class="text-4xl mb-3 text-center">👤</div>
                  <h3 [class]="'text-lg font-semibold text-center mb-2 ' + (form.get('role')?.value === 'Patient' ? 'text-emerald-600' : 'text-gray-800')">
                    Patient
                  </h3>
                  <p class="text-sm text-gray-600 text-center leading-relaxed">
                    Prendre rendez-vous et consulter mes informations
                  </p>
                </div>

                <div (click)="onRoleChange('Medecin')"
                     [class]="'p-6 border-2 rounded-xl cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ' +
                             (form.get('role')?.value === 'Medecin' ? 'border-emerald-600 bg-emerald-50 shadow-lg' : 'border-gray-200 hover:border-emerald-600')">
                  <div class="text-4xl mb-3 text-center">⚕️</div>
                  <h3 [class]="'text-lg font-semibold text-center mb-2 ' + (form.get('role')?.value === 'Medecin' ? 'text-emerald-600' : 'text-gray-800')">
                    Médecin
                  </h3>
                  <p class="text-sm text-gray-600 text-center leading-relaxed">
                    Gérer mes consultations et mes patients
                  </p>
                </div>

                <div (click)="onRoleChange('Admin')"
                     [class]="'p-6 border-2 rounded-xl cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ' +
                             (form.get('role')?.value === 'Admin' ? 'border-emerald-600 bg-emerald-50 shadow-lg' : 'border-gray-200 hover:border-emerald-600')">
                  <div class="text-4xl mb-3 text-center">⚙️</div>
                  <h3 [class]="'text-lg font-semibold text-center mb-2 ' + (form.get('role')?.value === 'Admin' ? 'text-emerald-600' : 'text-gray-800')">
                    Admin
                  </h3>
                  <p class="text-sm text-gray-600 text-center leading-relaxed">
                    Gérer la plateforme et les utilisateurs
                  </p>
                </div>
              </div>

              <div *ngIf="form.get('role')?.value === 'Medecin'" class="mb-6">
                <label class="block text-sm font-medium text-gray-700 mb-2">Spécialité *</label>
                <select formControlName="specialite_id"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all">
                  <option [value]="null">Sélectionnez une spécialité</option>
                  <option *ngFor="let spec of specialites" [value]="spec.id">
                    {{ spec.nom }}
                  </option>
                </select>
                <span *ngIf="form.get('role')?.value === 'Medecin' && !form.get('specialite_id')?.value" 
                      class="text-red-500 text-sm mt-1 block">
                  Veuillez sélectionner une spécialité
                </span>
              </div>
            </div>

            <!-- Boutons de navigation -->
            <div class="flex flex-col sm:flex-row gap-4 mt-10">
              <button *ngIf="currentStep > 1"
                      type="button"
                      (click)="prevStep()"
                      class="flex-1 px-6 py-3 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all">
                Précédent
              </button>
              
              <button *ngIf="currentStep < 3"
                      type="button"
                      (click)="nextStep()"
                      [disabled]="!isStepValid()"
                      class="flex-1 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-600/30 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none">
                Suivant
              </button>
              
              <button *ngIf="currentStep === 3"
                      type="submit"
                      [disabled]="!isStepValid()"
                      class="flex-1 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-600/30 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none">
                S'inscrire
              </button>
            </div>
          </form>

          <div class="text-center mt-8 pt-8 border-t border-gray-200">
            <p class="text-gray-600">
              Vous avez déjà un compte ? 
              <a href="/login" class="text-emerald-600 font-semibold hover:underline ml-1">Se connecter</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .animate-fadeIn {
      animation: fadeIn 0.4s ease-out;
    }

    .animate-slideIn {
      animation: slideIn 0.3s ease-in;
    }
  `]
})
export class Inscription {
  currentStep = 1;
  form: FormGroup;
  specialites = [
    { id: 1, nom: 'Cardiologie' },
    { id: 2, nom: 'Dermatologie' },
    { id: 3, nom: 'Pédiatrie' },
    { id: 4, nom: 'Neurologie' },
    { id: 5, nom: 'Orthopédie' }
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8,15}$/)]],
      date_naissance: [''],
      email: ['', [Validators.required, Validators.email]],
      mot_de_passe: ['', [Validators.required, Validators.minLength(6)]],
      confirm_password: ['', Validators.required],
      role: ['Patient', Validators.required],
      specialite_id: [null]
    });
  }

  nextStep() {
    if (this.isStepValid()) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  isStepValid(): boolean {
    const step1Fields = ['nom', 'prenom', 'telephone'];
    const step2Fields = ['email', 'mot_de_passe', 'confirm_password'];
    
    if (this.currentStep === 1) {
      return step1Fields.every(field => this.form.get(field)?.valid);
    } else if (this.currentStep === 2) {
      const passwordsMatch = this.form.get('mot_de_passe')?.value === 
                            this.form.get('confirm_password')?.value;
      return step2Fields.every(field => this.form.get(field)?.valid) && passwordsMatch;
    } else if (this.currentStep === 3) {
      const role = this.form.get('role')?.value;
      if (role === 'Medecin') {
        return this.form.get('specialite_id')?.value !== null;
      }
      return true;
    }
    return false;
  }

  onRoleChange(role: string) {
    this.form.patchValue({ role });
    if (role === 'Patient' || role === 'Admin') {
      this.form.patchValue({ 
        specialite_id: null,
        date_naissance: role === 'Admin' ? null : this.form.get('date_naissance')?.value
      });
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const formData = { ...this.form.value };
      delete formData.confirm_password;
      
      if (formData.role !== 'Medecin') {
        formData.specialite_id = null;
      }
      if (formData.role === 'Medecin' || formData.role === 'Admin') {
        formData.date_naissance = null;
      }
      
      console.log('Données du formulaire:', formData);
      // Ici, envoyez les données à votre backend
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.hasError('required')) return 'Ce champ est requis';
    if (field?.hasError('email')) return 'Email invalide';
    if (field?.hasError('minlength')) return 'Trop court';
    if (field?.hasError('pattern')) return 'Format invalide';
    return '';
  }

  get passwordsMatch(): boolean {
    return this.form.get('mot_de_passe')?.value === 
           this.form.get('confirm_password')?.value;
  }
}