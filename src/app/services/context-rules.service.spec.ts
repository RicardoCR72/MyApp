import { TestBed } from '@angular/core/testing';
import { ContextRulesService } from './context-rules.service';

describe('ContextRulesService (Motor de Reglas v3.0)', () => {
  let service: ContextRulesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContextRulesService);
  });

  afterEach(() => {
    service.ngOnDestroy();
  });

  it('Escenario 1: activa Regla 1 (Fan Zone VIP) cuando está en estadio y online', () => {
    service.applyScenario('escenario_1');
    const state = service.currentState;
    expect(state.variables.insideZone).toBe(true);
    expect(state.variables.isOnline).toBe(true);
    expect(state.vipUnlocked).toBe(true);
    expect(state.offlineModeActive).toBe(false);
    expect(state.ecoModeActive).toBe(false);
  });

  it('Escenario 2: activa Regla 2 (Resiliencia Offline) cuando se pierde conexión', () => {
    service.applyScenario('escenario_2');
    const state = service.currentState;
    expect(state.variables.isOnline).toBe(false);
    expect(state.offlineModeActive).toBe(true);
    expect(state.vipUnlocked).toBe(false);
  });

  it('Escenario 3: activa Regla 3 (Eco-Ahorro) con batería <= 20% y sin cargador', () => {
    service.applyScenario('escenario_3');
    const state = service.currentState;
    expect(state.variables.batteryLevel).toBeLessThanOrEqual(20);
    expect(state.variables.isCharging).toBe(false);
    expect(state.ecoModeActive).toBe(true);
  });
});
