import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { ClubeLutaService } from '../services/clube-luta.service';

export const clubeLutaGuard: CanActivateFn = async () => {
  const service = inject(ClubeLutaService);
  return (await service.hasValidAccess()) ? true : inject(Router).createUrlTree(['/home'], { queryParams: { clube: 'login' } });
};
