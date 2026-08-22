// export interface StorageServiceTs {
// }



import { Injectable } from '@angular/core';
import { CompanySettings } from 'src/app/core/models/company-settings';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private readonly COMPANY_SETTINGS_KEY = 'bill_pad_company_settings';

  saveCompanySettings(settings: CompanySettings): void {
    localStorage.setItem(
      this.COMPANY_SETTINGS_KEY,
      JSON.stringify(settings)
    );
  }

  getCompanySettings(): CompanySettings | null {

    const data = localStorage.getItem(
      this.COMPANY_SETTINGS_KEY
    );

    if (!data) {
      return null;
    }

    try {
      return JSON.parse(data) as CompanySettings;
    } catch (error) {
      console.error(
        'Unable to read company settings:',
        error
      );

      return null;
    }
  }

  clearCompanySettings(): void {
    localStorage.removeItem(
      this.COMPANY_SETTINGS_KEY
    );
  }
}