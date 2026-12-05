# MiApp · GeoSport Radar v3.0 (Ionic + Angular + Capacitor)

**Versión:** `3.0.0`  
**Stack:** Ionic 9 · Angular 22 (NgModules) · TypeScript 6 · Capacitor 8 · PHP 8 / MySQL · Python (`leafmap`)  
**Repositorio:** `https://github.com/RicardoCR72/MyApp.git`

Aplicación móvil híbrida multiplataforma evolucionada desde la versión 1.0 hasta la **versión 3.0**, integrando arquitectura Cliente-Servidor REST, persistencia local resiliente, operación offline con recuperación de conexión, multimedia interactivo, geolocalización satelital con **Leaflet + Leafmap (Python)**, laboratorio de **sensores físicos MEMS** y un **motor reactivo de comportamiento dependiente del contexto**.

---

## 📋 Matriz de Cumplimiento de Requisitos — Versión 3.0 (22/22)

| # | Requisito v3.0 | Estado | Implementación y Evidencia en el Repositorio |
| :-: | :--- | :-: | :--- |
| **1** | **Ionic + Angular + TypeScript** | ✅ | Ionic 9 + Angular 22 con arquitectura modular (`NgModules`) y TypeScript estricto en [`src/app/`](src/app/). |
| **2** | **Navegación** | ✅ | Rutas protegidas con `AuthGuard` (`/login`) y navegación por 5 pestañas en [`tabs.page.html`](src/app/tabs/tabs.page.html) (`Sesión`, `Usuarios`, `Oráculo`, `Mapa`, `Contexto`). |
| **3** | **Persistencia local** | ✅ | `@capacitor/preferences` mediante [`CacheService`](src/app/services/cache.service.ts), [`AuthService`](src/app/services/auth.service.ts) y [`ConnectionService`](src/app/services/connection.service.ts). |
| **4** | **CRUD** | ✅ | Operaciones Create (`POST`), Read (`GET`), Update (`PUT`/`PATCH`) y Delete (`DELETE`) en [`UserService`](src/app/services/user.service.ts) y [`Tab2Page`](src/app/tab2/tab2.page.ts). |
| **5** | **Arquitectura Cliente-Servidor** | ✅ | Cliente móvil Capacitor en [`src/`](src/) conectado a servidor web REST PHP/Apache/MySQL en [`backend/php-api/`](backend/php-api/) y generador Python en [`backend/`](backend/). |
| **6** | **API REST** | ✅ | Endpoints JSON con autenticación Bearer Token (`login.php`, `users.php`, `predictions.php`). Documentados en [`docs/documentacion-endpoints.md`](docs/documentacion-endpoints.md). |
| **7** | **Base de datos remota** | ✅ | Esquema relacional MySQL/MariaDB con sentencias preparadas PDO en [`backend/php-api/database.sql`](backend/php-api/database.sql) (`users`, `auth_tokens`, predicciones). |
| **8** | **Trabajo offline** | ✅ | Service Worker PWA ([`ngsw-config.json`](ngsw-config.json)), caché local en Preferences, datasets embebidos en `src/assets/data/` y Regla 2 de resiliencia offline. |
| **9** | **Recuperación de conexión** | ✅ | [`SyncService`](src/app/services/sync.service.ts) + [`NetworkService`](src/app/services/network.service.ts) + `@capacitor/network` con listeners `online`/`offline` y re-sincronización automática. |
| **10** | **Multimedia** | ✅ | Narrador de voz/audio IA (`Web Speech API` + `Web Audio API` con ecualizador animado) y gráficas interactivas en [`Tab3Page`](src/app/tab3/tab3.page.html); selector de avatar/foto persistente en [`Tab1Page`](src/app/tab1/tab1.page.html). |
| **11** | **Geolocalización** | ✅ | [`GeoService`](src/app/services/geo.service.ts) con GPS real (`enableHighAccuracy`), fórmula de Haversine y mapa dual **Leaflet + Leafmap (Python)** en [`Tab4Page`](src/app/tab4/tab4.page.ts) y [`backend/generate_leafmap.py`](backend/generate_leafmap.py). |
| **12** | **Al menos un sensor** | ✅ | 4 capacidades físicas en [`SensorService`](src/app/services/sensor.service.ts): Acelerómetro 3 ejes (60 Hz), Giroscopio con nivel de burbuja 3D, Motor Háptico con detector de sacudida (*shake*) y Sensor de Batería. |
| **13** | **Comportamiento dependiente del contexto** | ✅ | [`ContextRulesService`](src/app/services/context-rules.service.ts) con 4 variables de contexto, 3 reglas de decisión (*Fan Zone VIP*, *Resiliencia Offline*, *Eco-Ahorro OLED*) y probador interactivo en [`Tab5Page`](src/app/tab5/tab5.page.html). |
| **14** | **Manejo de permisos** | ✅ | Permisos `ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION` en `AndroidManifest.xml`, solicitud proactiva y estados reactivos (`idle` → `requesting` → `granted` / `denied`). |
| **15** | **Manejo de errores** | ✅ | [`ApiDiagnosticService`](src/app/services/api-diagnostic.service.ts), [`ApiErrorModalService`](src/app/services/api-error-modal.service.ts), captura de códigos `GeolocationPositionError` (1, 2, 3) y fallbacks transparentes a Web APIs/caché. |
| **16** | **Repositorio Git con historial** | ✅ | Historial evolutivo completo desde v1.0 hasta `v3.0.0` en GitHub (`RicardoCR72/MyApp`). |
| **17** | **APK instalable** | ✅ | Binario Android compilado con Gradle/Capacitor 8 en [`apk/app-debug.apk`](apk/app-debug.apk) (`MiApp-GeoSport.apk`). |
| **18** | **Video demostrativo** | ✅ | Guion de demostración integral v3.0 en [`docs/evidencias-entrega.md`](docs/evidencias-entrega.md). |
| **19** | **README técnico** | ✅ | Este documento (arquitectura, instalación, endpoints, sensores, reglas y verificación). |
| **20** | **Diagrama de arquitectura** | ✅ | Diagrama integral v3.0 incluido abajo y detallado en [`docs/arquitectura-v3.md`](docs/arquitectura-v3.md). |
| **21** | **Evidencias de pruebas** | ✅ | Suite unitaria Vitest, pruebas funcionales de escenarios y tabla de errores/correcciones en [`docs/evidencias-entrega.md`](docs/evidencias-entrega.md) y [`Reporte_Final_Proyecto_Integrado.pdf`](Reporte_Final_Proyecto_Integrado.pdf). |
| **22** | **Bitácora de desarrollo impulsado por IA** | ✅ | Registro cronológico completo (Fases 1 a 9, prompts, validación y ejemplo de código incorrecto corregido) en [`BITACORA_IA.md`](BITACORA_IA.md). |

---

## 🏗️ Diagrama de Arquitectura — Versión 3.0

```mermaid
flowchart TB
    subgraph Device["📱 Dispositivo Móvil Android / PWA (Ionic 9 + Angular 22 + Capacitor 8)"]
        subgraph UI["Capa de Presentación (5 Tabs + Login)"]
            Login["LoginPage<br/>Auth + Modo Demo + IP Dinámica"]
            T1["Tab 1 · Sesión<br/>Perfil + Avatar Multimedia"]
            T2["Tab 2 · Usuarios<br/>CRUD Completo"]
            T3["Tab 3 · Oráculo<br/>Gráficas + Voz/Audio IA"]
            T4["Tab 4 · Mapa<br/>Leaflet + Leafmap Python"]
            T5["Tab 5 · Contexto<br/>Reglas + Sensores MEMS + Radar"]
        end

        subgraph Core["Capa de Servicios Reactivos (RxJS)"]
            AuthSvc["AuthService / AuthGuard"]
            ApiSvc["ApiClientService (Axios)<br/>+ ApiDiagnostic / ErrorModal"]
            UserSvc["UserService (CRUD)"]
            OracleSvc["OracleService"]
            SyncSvc["SyncService + NetworkService"]
            GeoSvc["GeoService (GNSS + Haversine)"]
            SensorSvc["SensorService (MEMS + Debounce)"]
            RulesSvc["ContextRulesService<br/>combineLatest() → R1, R2, R3"]
        end

        subgraph Local["Persistencia, PWA y Hardware Nativo"]
            Pref[("@capacitor/preferences<br/>CacheService + Token + IP")]
            SW["Angular Service Worker<br/>(ngsw-config.json)"]
            CapHW["Capacitor Plugins + Web Fallbacks<br/>Network · Motion · Haptics · Geolocation · Battery"]
        end
    end

    subgraph Backend["☁️ Servidor Backend & Geoinformática"]
        PHP["API REST PHP 8 (PDO + CORS)<br/>login.php · users.php · predictions.php"]
        DB[("Base de Datos MySQL/MariaDB<br/>users · auth_tokens · predictions")]
        PyLeaf["Python Geoinformática<br/>backend/generate_leafmap.py<br/>(leafmap + Esri ArcGIS Tiles)"]
    end

    UI --> Core
    AuthSvc & UserSvc & OracleSvc --> ApiSvc
    SyncSvc --> Pref
    ApiSvc -- "HTTP / JSON + Bearer Token" --> PHP
    PHP --> DB
    GeoSvc & SensorSvc & SyncSvc --> CapHW
    GeoSvc & SensorSvc --> RulesSvc
    T4 -. "iframe seguro" .-> PyLeaf
    UI --> SW
```

---

## 🧠 Motor de Reglas de Comportamiento Dependiente del Contexto

El servicio [`ContextRulesService`](src/app/services/context-rules.service.ts) combina en tiempo real (`combineLatest`) **4 variables de contexto** (*Geocerca de estadio ≤ 5 km*, *Conectividad de Red*, *Nivel de Batería/Cargador* e *Inercia del Acelerómetro*) para disparar **3 reglas de decisión**:

1. **Regla 1 · Modo Fan Estadio (VIP):** `insideZone (<= 5 km) ∧ isOnline` → Desbloquea la *Fan Zone VIP*, estadísticas de aforo en vivo y botón de *Check-in Presencial* con confirmación háptica.
2. **Regla 2 · Resiliencia Offline:** `!isOnline` → Suspende tráfico HTTP externo, activa banner de operación fuera de línea y habilita brújula trigonométrica local con caché de sedes.
3. **Regla 3 · Modo Eco-Ahorro Inteligente:** `batteryLevel <= 20% ∧ !isCharging` → Activa tema Black OLED, suspende muestreo de 60 Hz de sensores MEMS y reduce el sondeo GPS a modo pasivo.

---

## 🚀 Instalación, Ejecución y Compilación

### 1. Frontend (Web / PWA)
```bash
npm install
npm start                # Servidor de desarrollo en http://0.0.0.0:8100
npm run lint             # Análisis estático ESLint
npm test -- --watch=false # Pruebas unitarias Vitest
npm run build:pwa        # Compilación de producción con Service Worker
```

### 2. Compilación Android (APK con Capacitor 8)
```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
# APK generado en: android/app/build/outputs/apk/debug/app-debug.apk
```

### 3. Backend REST (PHP / MySQL en XAMPP)
1. Copiar `backend/php-api/` en `C:\xampp\htdocs\miapp-api`.
2. Iniciar **Apache** y **MySQL** en XAMPP.
3. Importar `backend/php-api/database.sql` en phpMyAdmin.
4. Configurar la IP de tu servidor directamente desde la pantalla de Login (`ConnectionService`).

### 4. Generación de Mapa Satelital con Leafmap (Python)
```bash
pip install leafmap folium
python backend/generate_leafmap.py
```

---

## 📚 Documentación Técnica del Proyecto

- **Arquitectura integral v3.0:** [`docs/arquitectura-v3.md`](docs/arquitectura-v3.md) y [`docs/cliente-movil-servicio-web.md`](docs/cliente-movil-servicio-web.md)
- **Documentación de Endpoints REST:** [`docs/documentacion-endpoints.md`](docs/documentacion-endpoints.md)
- **Evidencias de Pruebas y Guion de Video:** [`docs/evidencias-entrega.md`](docs/evidencias-entrega.md)
- **Bitácora de Desarrollo Impulsado por IA:** [`BITACORA_IA.md`](BITACORA_IA.md)
- **Reportes PDF / DOCX consolidados:** [`Reporte_Final_Proyecto_Integrado.pdf`](Reporte_Final_Proyecto_Integrado.pdf), [`Documento_Reglas_Contexto_IA.pdf`](Documento_Reglas_Contexto_IA.pdf), [`Reporte_Geolocalizacion_GeoSport.pdf`](Reporte_Geolocalizacion_GeoSport.pdf)
