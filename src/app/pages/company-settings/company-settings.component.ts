import { Component, OnInit } from '@angular/core';
import { CompanySettings } from 'src/app/core/models/company-settings';
import { StorageService } from 'src/app/core/services/storage.service.ts';

@Component({
  selector: 'app-company-settings',
  templateUrl: './company-settings.component.html',
  styleUrls: ['./company-settings.component.css']
})
export class CompanySettingsComponent implements OnInit {

  settings: CompanySettings = {
    companyName: '',
    address: '',
    phone: '',
    email: '',
    logo: '',
    signature: '',
    signerName: '',
    designation: ''
  };

  saved = false;

  constructor(
    private storageService: StorageService
  ) {}

  ngOnInit(): void {

    const savedSettings =
      this.storageService.getCompanySettings();

    if (savedSettings) {
      this.settings = savedSettings;
    }
  }

  saveSettings(): void {

    this.storageService.saveCompanySettings(
      this.settings
    );

    this.saved = true;

    setTimeout(() => {
      this.saved = false;
    }, 3000);
  }

  onLogoSelected(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    if (!input.files ||
        input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }

    this.readFileAsDataUrl(
      file,
      (result) => {
        this.settings.logo = result;
      }
    );
  }

  onSignatureSelected(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    if (!input.files ||
        input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }

    this.readFileAsDataUrl(
      file,
      (result) => {
        this.settings.signature = result;
      }
    );
  }

  private readFileAsDataUrl(
    file: File,
    callback: (result: string) => void
  ): void {

    const reader = new FileReader();

    reader.onload = () => {

      const result = reader.result;

      if (typeof result === 'string') {
        callback(result);
      }
    };

    reader.readAsDataURL(file);
  }

  removeLogo(): void {
    this.settings.logo = '';
  }

  removeSignature(): void {
    this.settings.signature = '';
  }
}